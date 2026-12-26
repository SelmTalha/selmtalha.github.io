// ─────────────────────────────────────────────────────────────
//  Sayfa içeriği (src/pages/*.html) → son HTML
//    {{fidm.version}}            değişken (sürüm, boyut, site adı…)
//    {{icon:download}}           ikon  ·  {{icon:download:i sınıf}}
//    <site-posts limit="3">      son yazı kartları  (category="Linux" ile süzülür)
//    <site-socials>              sosyal hesap listesi  (<site-menu>, <site-hesaplar>: alt bilgideki bağlantılar)
//    gizle="a b"                 bu listeden kaldırılanlar
//    <site-projects>…</…>        proje kartları; liste boşsa içindeki HTML görünür
//    <site-blog>                 süzgeçli yazı listesi
//    <site-repeat>…</…>          içeriği iki kez basar (kesintisiz kayan şeritler)
// ─────────────────────────────────────────────────────────────
import { icon } from './icons.mjs';
import { esc } from './layout.mjs';
import { postCard } from './post.mjs';
import { altHesapBagi, altMenuBagi, gizliler, projeKarti, sosyalKutu } from './ortak.mjs';

const trDate = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });

export function tokens(ctx) {
  const t = {};
  for (const k of ['name', 'title', 'description', 'url', 'role', 'github', 'shortName']) t['site.' + k] = ctx.site[k];
  for (const id of ['fidm', 'photoai', 'copypaste', 'slmediaplayer']) {
    const p = ctx[id];
    for (const [k, v] of Object.entries(p)) if (typeof v === 'string' || typeof v === 'number') t[`${id}.${k}`] = String(v);
    t[`${id}.stars`] = p.stars == null ? '' : String(p.stars);
    t[`${id}.setupMb`] = p.mb(p.setupSize);
    if (p.zipSize) t[`${id}.zipMb`] = p.mb(p.zipSize);
    t[`${id}.publishedAtTr`] = trDate(p.publishedAt);
  }
  t['posts.length'] = String(ctx.posts.length);
  t['posts.latest'] = ctx.posts[0]?.date || '';
  t['build.time'] = ctx.buildTime;
  t['year'] = String(new Date().getFullYear());
  return t;
}

const attr = (s, name) => (s.match(new RegExp(`\\b${name}="([^"]*)"`)) || [])[1] || '';

export const projectsHtml = (projects) => `<div class="project-grid">${projects.map((p, i) => projeKarti(p, i, icon)).join('\n')}</div>`;

export const blogHtml = ({ posts: hepsi }, gizli = new Set()) => {
  const posts = hepsi.filter((p) => !gizli.has(p.slug)), categories = [...posts.reduce((m, p) => m.set(p.category, (m.get(p.category) || 0) + 1), new Map())];
  return `<div class="blog-tools" data-reveal>
    <div class="filters" role="group" aria-label="Kategoriye göre süz">
      <button class="filter is-active" type="button" data-cat="">Tümü <span>${posts.length}</span></button>
      ${categories.map(([c, n]) => `<button class="filter" type="button" data-cat="${esc(c)}">${esc(c)} <span>${n}</span></button>`).join('')}
    </div>
    <label class="search">${icon('search')}<span class="sr-only">Yazılarda ara</span><input type="search" placeholder="Yazılarda ara…" autocomplete="off"></label>
  </div>
  <ol class="post-list" reversed>
    ${posts.map((p, i) => `
    <li class="post-row" data-reveal style="--d:${Math.min(i, 6) * 50}ms" data-cat="${esc(p.category)}" data-cover="${esc(p.cover)}" data-search="${esc(`${p.title} ${p.description} ${p.category} ${p.tags.join(' ')}`)}">
      <a href="${p.url}">
        <time datetime="${p.date}">${p.dateTr}</time>
        <div><h2>${esc(p.title)}</h2><p>${esc(p.description)}</p></div>
        <span class="post-row-side"><span class="chip">${esc(p.category)}</span>${p.minutes} dk ${icon('arrowUpRight')}</span>
      </a>
    </li>`).join('')}
  </ol>
  <p class="empty-msg" hidden>Bu aramayla eşleşen yazı yok.</p>`;
};

const gizli = (a) => gizliler(attr(a, 'gizle').replace(/&amp;/g, '&'));
const widgets = {
  posts: (a, _in, ctx) => {
    const cat = attr(a, 'category').replace(/&amp;/g, '&'), g = gizli(a);
    return ctx.posts.filter((p) => (!cat || p.category === cat) && !g.has(p.slug)).slice(0, Number(attr(a, 'limit')) || 3).map(postCard).join('');
  },
  socials: (a, _in, ctx) => ctx.site.socials.filter((s) => !gizli(a).has(s.url)).map((s, i) => sosyalKutu(s, i, icon)).join(''),
  menu: (a, _in, ctx) => ctx.site.nav.filter((n) => !gizli(a).has(n.href)).map(altMenuBagi).join(''),
  hesaplar: (a, _in, ctx) => ctx.site.socials.filter((s) => !gizli(a).has(s.url)).map(altHesapBagi).join(''),
  projects: (_a, inner, ctx) => (ctx.projects.length ? projectsHtml(ctx.projects) : inner),
  blog: (a, _in, ctx) => blogHtml(ctx, gizli(a)),
  repeat: (_a, inner) => inner + inner.replace(/<figure\b/g, '<figure aria-hidden="true"').replace(/ alt="[^"]*"/g, ' alt=""'),
};

export function renderHtml(html, ctx, where = '') {
  html = html.replace(/<site-([a-z]+)([^>]*)>([\s\S]*?)<\/site-\1>/g, (all, name, attrs, inner) => {
    if (!widgets[name]) throw new Error(`${where}: bilinmeyen bileşen <site-${name}>`);
    return widgets[name](attrs, inner, ctx);
  });
  return fill(html, ctx, where);
}

export function fill(text, ctx, where = '') {
  return text.replace(/\{\{\s*([^{}]+?)\s*\}\}/g, (all, key) => {
    if (key.startsWith('icon:')) { const [, name, cls] = key.split(':'); return icon(name, cls || 'i'); }
    if (!(key in ctx.tokens)) throw new Error(`${where}: bilinmeyen değişken {{${key}}}`);
    return ctx.tokens[key];
  });
}

/** Sayfa ayarlarındaki (JSON) tüm metinlerde değişkenleri doldurur. */
export function fillDeep(v, ctx, where) {
  if (v === '{{@posts}}') return ctx.posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: ctx.site.url + p.url, datePublished: p.date }));
  if (typeof v === 'string') return fill(v, ctx, where);
  if (Array.isArray(v)) return v.map((x) => fillDeep(x, ctx, where));
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fillDeep(x, ctx, where)]));
  return v;
}
