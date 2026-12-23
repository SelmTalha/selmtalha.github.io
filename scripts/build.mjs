// ─────────────────────────────────────────────────────────────
//  Site derleyici.  node scripts/build.mjs [--serve] [--drafts]
//  posts/*.md  ──▶  _site/blog/<dosya-adı>/index.html
//  src/pages/*.mjs ─▶ _site/<yol>/index.html
//  public/**   ──▶  _site/** (olduğu gibi kopyalanır)
// ─────────────────────────────────────────────────────────────
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import crypto from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { Marked } from 'marked';
import { markedHighlight } from 'marked-highlight';
import hljs from 'highlight.js';

import site from '../src/config.mjs';
import { layout, esc, abs } from '../src/layout.mjs';
import { renderPost } from '../src/post.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, '_site');
const args = new Set(process.argv.slice(2));
const t0 = Date.now();

// ── yardımcılar ────────────────────────────────────────────────
const TR = { ç: 'c', ğ: 'g', ı: 'i', İ: 'i', ö: 'o', ş: 's', ü: 'u', Ç: 'c', Ğ: 'g', Ö: 'o', Ş: 's', Ü: 'u', â: 'a', î: 'i', û: 'u' };
export const slugify = (s) =>
  String(s).replace(/[çğıİöşüÇĞÖŞÜâîû]/g, (c) => TR[c]).toLowerCase()
    .normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

const trDate = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const write = (rel, content) => {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
};
const copyDir = (from, to) => {
  if (!fs.existsSync(from)) return;
  for (const e of fs.readdirSync(from, { withFileTypes: true })) {
    const a = path.join(from, e.name), b = path.join(to, e.name);
    if (e.isDirectory()) { fs.mkdirSync(b, { recursive: true }); copyDir(a, b); }
    else fs.copyFileSync(a, b);
  }
};

/** Basit YAML ön bilgi okuyucu: `anahtar: değer`, "tırnaklı", [liste, şeklinde] */
export function frontmatter(src) {
  src = src.replace(/\r\n/g, '\n').replace(/^﻿/, '');
  const m = src.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { data: {}, body: src };
  const data = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([A-Za-z_][\w-]*)\s*:\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].trim().replace(/\s+#.*$/, '');
    if (v.startsWith('[') && v.endsWith(']')) v = v.slice(1, -1).split(',').map((x) => x.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
    else if (/^".*"$/.test(v)) v = JSON.parse(v);
    else if (/^'.*'$/.test(v)) v = v.slice(1, -1);
    else if (v === 'true' || v === 'false') v = v === 'true';
    data[kv[1]] = v;
  }
  return { data, body: src.slice(m[0].length) };
}

// ── Markdown ───────────────────────────────────────────────────
function makeMarked(toc) {
  const md = new Marked(
    markedHighlight({
      langPrefix: 'hljs language-',
      highlight(code, lang) {
        const l = hljs.getLanguage(lang) ? lang : 'plaintext';
        return hljs.highlight(code, { language: l }).value;
      },
    })
  );
  const used = new Set();
  md.use({
    gfm: true,
    renderer: {
      heading({ tokens, depth }) {
        const html = this.parser.parseInline(tokens);
        let id = slugify(html) || 'baslik';
        while (used.has(id)) id += '-';
        used.add(id);
        if (depth === 2 || depth === 3) toc.push({ id, depth, text: html.replace(/<[^>]+>/g, '') });
        const lvl = Math.max(2, depth);
        return `<h${lvl} id="${id}"><a class="anchor" href="#${id}" aria-label="Bu başlığa bağlantı">#</a>${html}</h${lvl}>\n`;
      },
      code({ text, lang, escaped }) {
        const l = (lang || '').split(/\s/)[0];
        const body = escaped ? text : esc(text);
        return `<figure class="code"><figcaption><span class="code-lang">${esc(l || 'kod')}</span><button class="copy" type="button" aria-label="Kodu kopyala">Kopyala</button></figcaption><pre><code class="hljs${l ? ' language-' + esc(l) : ''}">${body}</code></pre></figure>\n`;
      },
      image({ href, title, text }) {
        return `<figure class="img"><img src="${esc(href)}" alt="${esc(text)}" loading="lazy" decoding="async">${title ? `<figcaption>${esc(title)}</figcaption>` : ''}</figure>`;
      },
      link({ href, title, tokens }) {
        const inner = this.parser.parseInline(tokens);
        const ext = /^https?:\/\//.test(href) && !href.startsWith(site.url);
        return `<a href="${esc(href)}"${title ? ` title="${esc(title)}"` : ''}${ext ? ' target="_blank" rel="noopener"' : ''}>${inner}</a>`;
      },
      table(token) {
        // varsayılan çıktıyı kaydırılabilir kutuya al
        return `<div class="table-wrap">${Object.getPrototypeOf(this).table.call(this, token)}</div>`;
      },
    },
  });
  return md;
}

/** <iframe> gömmelerini oranı korunan, tembel yüklenen kutulara sar. */
function wrapEmbeds(html) {
  return html.replace(/<iframe([\s\S]*?)>\s*<\/iframe>/gi, (all, attrs) => {
    const w = parseInt((attrs.match(/width\s*=\s*['"]?(\d+)/i) || [])[1] || 16, 10);
    const h = parseInt((attrs.match(/height\s*=\s*['"]?(\d+)/i) || [])[1] || 9, 10);
    const clean = attrs.replace(/\s(width|height|style|frameborder)\s*=\s*(['"]).*?\2/gi, '').replace(/\s(width|height|frameborder)\s*=\s*\S+/gi, '');
    return `<div class="embed" style="aspect-ratio:${w}/${h}"><iframe${clean} loading="lazy" allowfullscreen></iframe></div>`;
  });
}

// ── GitHub'dan FIDM sürümü ─────────────────────────────────────
async function fetchFidm() {
  const f = { ...site.fidm, stars: null, live: false };
  const headers = { 'User-Agent': 'selmtalha-site-build', Accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = 'Bearer ' + process.env.GITHUB_TOKEN;
  try {
    const ctl = AbortSignal.timeout(8000);
    const [rel, repo] = await Promise.all([
      fetch(`https://api.github.com/repos/${f.repo}/releases/latest`, { headers, signal: ctl }).then((r) => (r.ok ? r.json() : null)),
      fetch(`https://api.github.com/repos/${f.repo}`, { headers, signal: ctl }).then((r) => (r.ok ? r.json() : null)),
    ]);
    if (rel?.tag_name) {
      f.version = rel.tag_name.replace(/^v/, '');
      f.label = /\bLTS\b/i.test(rel.name || '') ? 'LTS' : '';
      f.publishedAt = rel.published_at.slice(0, 10);
      const setup = rel.assets.find((a) => /^FIDM-Setup-.*\.exe$/i.test(a.name));
      const zip = rel.assets.find((a) => /Portable\.zip$/i.test(a.name));
      if (setup) { f.setupSize = setup.size; f.setupSha256 = (setup.digest || '').replace(/^sha256:/, '') || f.setupSha256; }
      if (zip) f.zipSize = zip.size;
      f.live = true;
    }
    if (repo) f.stars = repo.stargazers_count;
  } catch (e) {
    console.warn('  ! GitHub API okunamadı, config değerleri kullanılıyor:', e.message);
  }
  const base = `https://github.com/${f.repo}/releases`;
  f.tag = 'v' + f.version;
  f.display = f.tag + (f.label === 'LTS' ? ' LTS · Uzun Süreli Destek' : f.label ? ' ' + f.label : '');
  f.setupName = `FIDM-Setup-${f.version}.exe`;
  f.setupUrl = `${base}/download/${f.tag}/${f.setupName}`;
  f.zipUrl = `${base}/latest/download/FIDM-Portable.zip`;
  f.batUrl = `${base}/latest/download/Install-FIDM.bat`;
  f.sumsUrl = `${base}/latest/download/SHA256SUMS.txt`;
  f.releasesUrl = `${base}/latest`;
  f.repoUrl = `https://github.com/${f.repo}`;
  f.mb = (n) => (n / 1048576).toFixed(0) + ' MB';
  return f;
}

// ── GitHub'dan Photo AI sürümü ─────────────────────────────────
async function fetchPhotoai() {
  const f = { ...site.photoai, stars: null, live: false };
  const headers = { 'User-Agent': 'selmtalha-site-build', Accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = 'Bearer ' + process.env.GITHUB_TOKEN;
  try {
    const ctl = AbortSignal.timeout(8000);
    const [rel, repo] = await Promise.all([
      fetch(`https://api.github.com/repos/${f.repo}/releases/latest`, { headers, signal: ctl }).then((r) => (r.ok ? r.json() : null)),
      fetch(`https://api.github.com/repos/${f.repo}`, { headers, signal: ctl }).then((r) => (r.ok ? r.json() : null)),
    ]);
    if (rel?.tag_name) {
      f.version = rel.tag_name.replace(/^v/, '');
      f.publishedAt = rel.published_at.slice(0, 10);
      const setup = rel.assets.find((a) => /^PhotoAI-Setup-.*\.exe$/i.test(a.name));
      if (setup) { f.setupSize = setup.size; f.setupSha256 = (setup.digest || '').replace(/^sha256:/, '') || f.setupSha256; }
      f.live = true;
    }
    if (repo) f.stars = repo.stargazers_count;
  } catch (e) {
    console.warn('  ! GitHub API (Photo AI) okunamadı, config değerleri kullanılıyor:', e.message);
  }
  const base = `https://github.com/${f.repo}/releases`;
  f.tag = 'v' + f.version;
  f.setupName = `PhotoAI-Setup-${f.version}.exe`;
  f.setupUrl = `${base}/download/${f.tag}/${f.setupName}`;
  f.sumsUrl = `${base}/latest/download/SHA256SUMS.txt`;
  f.releasesUrl = `${base}/latest`;
  f.repoUrl = `https://github.com/${f.repo}`;
  f.mb = (n) => (n / 1048576).toFixed(1).replace('.', ',') + ' MB';
  return f;
}

// ── GitHub'dan CopyPaste sürümü ─────────────────────────────────
async function fetchCopypaste() {
  const f = { ...site.copypaste, stars: null, live: false };
  const headers = { 'User-Agent': 'selmtalha-site-build', Accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = 'Bearer ' + process.env.GITHUB_TOKEN;
  try {
    const ctl = AbortSignal.timeout(8000);
    const [rel, repo] = await Promise.all([
      fetch(`https://api.github.com/repos/${f.repo}/releases/latest`, { headers, signal: ctl }).then((r) => (r.ok ? r.json() : null)),
      fetch(`https://api.github.com/repos/${f.repo}`, { headers, signal: ctl }).then((r) => (r.ok ? r.json() : null)),
    ]);
    if (rel?.tag_name) {
      f.version = rel.tag_name.replace(/^v/, '');
      f.publishedAt = rel.published_at.slice(0, 10);
      const setup = rel.assets.find((a) => /^CopyPaste-Setup-.*\.exe$/i.test(a.name));
      if (setup) { f.setupSize = setup.size; f.setupSha256 = (setup.digest || '').replace(/^sha256:/, '') || f.setupSha256; }
      f.live = true;
    }
    if (repo) f.stars = repo.stargazers_count;
  } catch (e) {
    console.warn('  ! GitHub API (CopyPaste) okunamadı, config değerleri kullanılıyor:', e.message);
  }
  const base = `https://github.com/${f.repo}/releases`;
  f.tag = 'v' + f.version;
  f.label = f.tag + (/^1\.5\./.test(f.version) ? ' LTS' : ''); // uzun süre desteklenen seri
  f.setupName = `CopyPaste-Setup-${f.version}.exe`;
  f.extUrl = `${base}/download/${f.tag}/CopyPaste-Eklenti-${f.version}.zip`;
  f.setupUrl = `${base}/download/${f.tag}/${f.setupName}`;
  f.sumsUrl = `${base}/latest/download/SHA256SUMS.txt`;
  f.releasesUrl = `${base}/latest`;
  f.repoUrl = `https://github.com/${f.repo}`;
  f.mb = (n) => (n / 1048576).toFixed(0) + ' MB';
  return f;
}

// ── derleme ────────────────────────────────────────────────────
async function build() {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  copyDir(path.join(ROOT, 'public'), OUT);

  const hash = crypto.createHash('sha1')
    .update(fs.readFileSync(path.join(ROOT, 'public/assets/css/main.css')))
    .update(fs.readFileSync(path.join(ROOT, 'public/assets/js/main.js')))
    .digest('hex').slice(0, 8);
  const now = new Date();
  const ctx = {
    site, hash,
    buildTime: now.toISOString().slice(0, 16).replace('T', ' ') + ' UTC',
    fidm: await fetchFidm(),
    photoai: await fetchPhotoai(),
    copypaste: await fetchCopypaste(),
    projects: JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/projects.json'), 'utf8')),
  };

  // Yazılar
  const postsDir = path.join(ROOT, 'posts');
  const posts = [];
  for (const file of fs.readdirSync(postsDir).filter((f) => f.endsWith('.md') && !f.startsWith('_'))) {
    const { data, body } = frontmatter(fs.readFileSync(path.join(postsDir, file), 'utf8'));
    if (data.draft && !args.has('--drafts')) continue;
    if (!data.title || !data.date) { console.warn(`  ! ${file}: title ve date zorunlu, atlandı`); continue; }
    const slug = data.slug || file.replace(/\.md$/, '');
    const toc = [];
    const html = wrapEmbeds(makeMarked(toc).parse(body));
    const words = body.replace(/```[\s\S]*?```/g, ' ').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
    const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const date = String(data.date).slice(0, 10);
    posts.push({
      slug, toc, html, words,
      title: data.title,
      description: data.description || text.slice(0, 155).replace(/\s\S*$/, '') + '…',
      date, dateTr: trDate(date),
      updated: data.updated ? String(data.updated).slice(0, 10) : date,
      category: data.category || 'Genel',
      tags: Array.isArray(data.tags) ? data.tags : data.tags ? String(data.tags).split(',').map((s) => s.trim()) : [],
      cover: data.cover || '',
      minutes: Math.max(1, Math.round(words / 200)),
      url: `/blog/${slug}/`,
    });
  }
  posts.sort((a, b) => b.date.localeCompare(a.date));
  ctx.posts = posts;
  ctx.categories = [...posts.reduce((m, p) => m.set(p.category, (m.get(p.category) || 0) + 1), new Map())];

  posts.forEach((p, i) => {
    const { body, ...meta } = renderPost(p, { prev: posts[i + 1], next: posts[i - 1], related: posts.filter((q) => q !== p && q.category === p.category).slice(0, 2) }, ctx);
    write(`blog/${p.slug}/index.html`, layout({ ...meta, body }, ctx));
  });

  // Sayfalar
  const pagesDir = path.join(ROOT, 'src/pages');
  const pages = [];
  for (const file of fs.readdirSync(pagesDir).filter((f) => f.endsWith('.mjs'))) {
    const mod = await import(pathToFileURL(path.join(pagesDir, file)).href + '?t=' + Date.now());
    const page = await mod.default(ctx);
    const out = page.out || (page.path === '/' ? 'index.html' : page.path.replace(/^\//, '') + 'index.html');
    write(out, layout(page, ctx));
    if (!page.noindex) pages.push(page);
  }

  // Eski adreslerden yönlendirmeler (Google'daki eski linkler kırılmasın)
  const redirects = {
    'about.html': '/#hakkimda', 'contact.html': '/#iletisim', 'projects.html': '/projeler/',
    'yazilim-blog.html': '/blog/', 'chess-blog.html': '/blog/', 'photograph-gallery.html': '/', 'fittracker.html': '/',
  };
  const stub = (to, script = '') => `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>Yönlendiriliyor…</title><meta name="robots" content="noindex"><link rel="canonical" href="${abs(to)}"><meta http-equiv="refresh" content="0; url=${to}">${script}</head><body><a href="${to}">${esc(site.name)}</a></body></html>`;
  for (const [from, to] of Object.entries(redirects)) write(from, stub(to));
  write('blog-post.html', stub('/blog/', `<script>var s=new URLSearchParams(location.search).get('slug');location.replace(s?'/blog/'+encodeURIComponent(s)+'/':'/blog/')</script>`));

  // Arama dizini (Ctrl+K)
  write('search.json', JSON.stringify([
    ...site.nav.filter((n) => !n.href.includes('#')).map((n) => ({ k: 'Sayfa', t: n.label, u: n.href })),
    { k: 'Bölüm', t: 'Hakkımda', u: '/#hakkimda' }, { k: 'Bölüm', t: 'İletişim', u: '/#iletisim' },
    { k: 'İndir', t: `FIDM ${ctx.fidm.version} — Setup (.exe)`, u: ctx.fidm.setupUrl },
    { k: 'İndir', t: `Photo AI ${ctx.photoai.version} — Setup (.exe)`, u: ctx.photoai.setupUrl },
    { k: 'İndir', t: `CopyPaste ${ctx.copypaste.version} — Setup (.exe)`, u: ctx.copypaste.setupUrl },
    ...posts.map((p) => ({ k: p.category, t: p.title, u: p.url, d: p.description, g: p.tags.join(' ') })),
  ]));

  // sitemap.xml
  const urls = [
    ...pages.map((p) => ({ loc: abs(p.path), lastmod: p.lastmod || now.toISOString().slice(0, 10), pr: p.priority || '0.8' })),
    ...posts.map((p) => ({ loc: abs(p.url), lastmod: p.updated, pr: '0.7' })),
  ];
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod><priority>${u.pr}</priority></url>`).join('\n')}\n</urlset>\n`);
  write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);

  // RSS
  const rssDate = (d) => new Date(d + 'T09:00:00Z').toUTCString();
  write('feed.xml', `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
<channel>
<title>${esc(site.name)} — Blog</title>
<link>${site.url}/blog/</link>
<atom:link href="${site.url}/feed.xml" rel="self" type="application/rss+xml"/>
<description>${esc(site.name)}: yazılım, Linux ve satranç üzerine yazılar.</description>
<language>tr</language>
<lastBuildDate>${now.toUTCString()}</lastBuildDate>
${posts.map((p) => `<item>
  <title>${esc(p.title)}</title>
  <link>${abs(p.url)}</link>
  <guid isPermaLink="true">${abs(p.url)}</guid>
  <pubDate>${rssDate(p.date)}</pubDate>
  <category>${esc(p.category)}</category>
  <description>${esc(p.description)}</description>
  <content:encoded><![CDATA[${p.html.replace(/]]>/g, ']]&gt;')}]]></content:encoded>
</item>`).join('\n')}
</channel>
</rss>
`);

  write('site.webmanifest', JSON.stringify({
    name: site.name, short_name: site.shortName, start_url: '/', display: 'standalone',
    background_color: site.themeColor, theme_color: site.themeColor,
    icons: [{ src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }, { src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' }],
  }, null, 2));

  console.log(`✓ ${posts.length} yazı, ${pages.length} sayfa → _site/  (${Date.now() - t0} ms, FIDM v${ctx.fidm.version}${ctx.fidm.live ? ' canlı' : ' config'}, Photo AI v${ctx.photoai.version}${ctx.photoai.live ? ' canlı' : ' config'})`);
}

await build();

// ── yerel önizleme ─────────────────────────────────────────────
if (args.has('--serve')) {
  const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.mp4': 'video/mp4', '.gif': 'image/gif', '.xml': 'application/xml', '.txt': 'text/plain', '.webmanifest': 'application/manifest+json' };
  const port = Number(process.env.PORT) || 4321;
  http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let file = path.join(OUT, p);
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    if (!fs.existsSync(file)) { res.writeHead(404, { 'Content-Type': types['.html'] }); return res.end(fs.readFileSync(path.join(OUT, '404.html'))); }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    fs.createReadStream(file).pipe(res);
  }).listen(port, () => console.log(`→ http://localhost:${port}`));
}
