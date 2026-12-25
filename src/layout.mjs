// Tüm sayfaların ortak iskeleti: <head>, SEO, menü, alt bilgi, komut paleti.
import site from './config.mjs';
import { temaCss } from './ortak.mjs';
import { icon } from './icons.mjs';

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const abs = (p = '/') => (p.startsWith('http') ? p : site.url + p);

export const personLd = () => ({
  '@type': 'Person',
  '@id': site.url + '/#person',
  name: site.name,
  alternateName: [site.nameAscii, site.shortName, site.handle],
  givenName: 'Selim Talha',
  familyName: 'Çağlar',
  url: site.url + '/',
  image: abs('/img/selim-talha-caglar.jpg'),
  jobTitle: site.role,
  description: site.description,
  knowsAbout: ['Yazılım geliştirme', 'Python', 'Masaüstü uygulama geliştirme', 'Web geliştirme', 'Linux', 'Satranç'],
  knowsLanguage: ['tr', 'en'],
  nationality: { '@type': 'Country', name: 'Türkiye' },
  sameAs: site.socials.map((s) => s.url).concat(['https://github.com/SelmTalha/FIDM']),
});

function navHtml(active, path) {
  // kendi menü kimliği olmayan sayfa, adresinden bulunur
  active ||= site.nav.find((n) => n.href === path)?.id;
  const links = site.nav
    .map(
      (n) =>
        `<a href="${n.href}" class="nav-link${n.id === active ? ' is-active' : ''}" data-nav="${n.id}"${n.id === active ? ' aria-current="page"' : ''}>${esc(n.label)}${n.badge ? '<span class="nav-dot" aria-hidden="true"></span>' : ''}</a>`
    )
    .join('');
  const mobile = site.nav
    .map(
      (n, i) =>
        `<a href="${n.href}" class="m-link" style="--i:${i}"><span class="m-idx">${String(i + 1).padStart(2, '0')}</span>${esc(n.label)}${icon('arrowUpRight', 'i m-arrow')}</a>`
    )
    .join('');
  return `
<header class="nav" id="nav">
  <div class="nav-inner">
    <a href="/" class="brand" aria-label="${esc(site.name)} — Ana sayfa">
      <span class="brand-mark" aria-hidden="true"><span>s</span><span>t</span><span class="brand-c">ç</span></span>
      <span class="brand-name mono">selmtalha</span>
    </a>
    <nav class="nav-links" aria-label="Ana menü">
      <span class="nav-pill" aria-hidden="true"></span>
      ${links}
    </nav>
    <div class="nav-actions">
      <button class="kbd-btn" type="button" data-palette-open aria-label="Ara (Ctrl+K)">
        ${icon('search')}<span class="kbd-label">Ara</span><kbd>Ctrl</kbd><kbd>K</kbd>
      </button>
      <a class="icon-btn" href="https://github.com/${site.github}" target="_blank" rel="noopener me" aria-label="GitHub">${icon('github')}</a>
      <button class="icon-btn menu-btn" type="button" aria-label="Menüyü aç" aria-expanded="false" aria-controls="mobile-menu" data-menu-toggle>
        <span></span><span></span>
      </button>
    </div>
  </div>
</header>
<div class="mobile-menu" id="mobile-menu" aria-hidden="true">
  <nav aria-label="Mobil menü">${mobile}</nav>
  <div class="m-foot">
    ${site.socials.slice(0, 4).map((s) => `<a href="${s.url}" target="_blank" rel="noopener me" aria-label="${s.label}">${icon(s.id)}</a>`).join('')}
  </div>
</div>`;
}

function footerHtml(buildTime) {
  const year = new Date().getFullYear();
  return `
<footer class="footer">
  <div class="container">
    <div class="footer-top">
      <div class="footer-brand">
        <a href="/" class="brand" aria-label="Ana sayfa"><span class="brand-mark" aria-hidden="true"><span>s</span><span>t</span><span class="brand-c">ç</span></span></a>
        <p class="footer-sub">${esc(site.footerSub)}</p>
      </div>
      <div class="footer-cols">
        <div>
          <p class="footer-h">Site</p>
          ${site.nav.map((n) => `<a href="${n.href}">${esc(n.label)}</a>`).join('')}
        </div>
        <div>
          <p class="footer-h">Sosyal</p>
          ${site.socials.map((s) => `<a href="${s.url}" target="_blank" rel="noopener me">${esc(s.label)}</a>`).join('')}
        </div>
        <div>
          <p class="footer-h">Diğer</p>
          <a href="/feed.xml">RSS</a>
          <a href="/sitemap.xml">Site haritası</a>
          <a href="https://github.com/SelmTalha/selmtalha.github.io" target="_blank" rel="noopener">Kaynak kod</a>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© ${year} ${esc(site.name)}. Tüm hakları saklıdır.</p>
      <p class="mono footer-build"><span class="status-dot"></span>build ${buildTime} · statik · elle yazıldı</p>
      <button class="to-top" type="button" data-to-top aria-label="Yukarı çık">${icon('arrowUp')}</button>
    </div>
  </div>
</footer>`;
}

const palette = `
<div class="palette" id="palette" role="dialog" aria-modal="true" aria-label="Site içi arama" hidden>
  <div class="palette-backdrop" data-palette-close></div>
  <div class="palette-box">
    <div class="palette-input">
      ${icon('search')}
      <input type="text" placeholder="Sayfa veya yazı ara…" autocomplete="off" spellcheck="false" aria-label="Ara" />
      <kbd>Esc</kbd>
    </div>
    <ul class="palette-list" role="listbox"></ul>
    <div class="palette-foot"><span><kbd>↑</kbd><kbd>↓</kbd> gez</span><span><kbd>Enter</kbd> aç</span><span><kbd>Esc</kbd> kapat</span></div>
  </div>
</div>`;

/**
 * @param {object} o
 * @param {string} o.title       Sayfa başlığı (tam <title>)
 * @param {string} o.description Meta açıklama
 * @param {string} o.path        Kanonik yol, ör. /fidm/
 * @param {string} o.body        <main> içeriği
 * @param {string} [o.active]    Menüde aktif öğe
 * @param {string} [o.image]     og:image yolu
 * @param {string} [o.type]      og:type
 * @param {object[]} [o.jsonld]  Ek JSON-LD düğümleri
 * @param {string} [o.head]      Ek <head> içeriği
 * @param {string} [o.bodyClass]
 */
export function layout(o, ctx) {
  const image = abs(o.image || site.ogImage);
  const canonical = abs(o.path);
  const graph = [
    {
      '@type': 'WebSite',
      '@id': site.url + '/#website',
      url: site.url + '/',
      name: site.name,
      alternateName: [site.nameAscii, 'Selim Talha'],
      inLanguage: 'tr-TR',
      publisher: { '@id': site.url + '/#person' },
    },
    personLd(),
    ...(o.jsonld || []),
  ];
  return `<!DOCTYPE html>
<html lang="${site.lang}" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.description)}">
<meta name="author" content="${esc(site.name)}">
<meta name="google-site-verification" content="bxsMKm27ak5nuFn6PaTHYH7i5j2dFLIo1hPRBmCY3zc">
<meta name="keywords" content="${esc((o.keywords || site.keywords).join(', '))}">
<meta name="robots" content="${o.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'}">
<link rel="canonical" href="${canonical}">
<meta name="theme-color" content="${site.themeColor}">
<meta name="color-scheme" content="dark">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:locale" content="${site.locale}">
<meta property="og:type" content="${o.type || 'website'}">
<meta property="og:title" content="${esc(o.ogTitle || o.title)}">
<meta property="og:description" content="${esc(o.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${image}">
<meta property="og:image:alt" content="${esc(o.ogTitle || o.title)}">
${o.type === 'article' ? `<meta property="article:author" content="${esc(site.name)}">
<meta property="article:published_time" content="${o.published}">
${(o.tags || []).map((t) => `<meta property="article:tag" content="${esc(t)}">`).join('\n')}` : ''}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(o.ogTitle || o.title)}">
<meta name="twitter:description" content="${esc(o.description)}">
<meta name="twitter:image" content="${image}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.png" type="image/png" sizes="64x64">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="alternate" type="application/rss+xml" title="${esc(site.name)} — Blog" href="${site.url}/feed.xml">
<link rel="me" href="https://github.com/${site.github}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@300..800&family=Geist+Mono:wght@400..600&display=swap">
<link rel="stylesheet" href="/assets/css/main.css?v=${ctx.hash}">
${ctx.themeCss ? `<style id="site-tema">${ctx.themeCss}</style>\n` : ''}${o.theme ? `<style id="sayfa-tema">${temaCss(o.theme, true)}</style>\n` : ''}${o.head || ''}
<script>document.documentElement.classList.replace('no-js','js')</script>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>
</head>
<body class="${o.bodyClass || ''}">
<a class="skip" href="#main">İçeriğe geç</a>
<div class="bg-layers" aria-hidden="true"><div class="bg-grid"></div><div class="bg-glow"></div><div class="grain"></div></div>
<div class="cursor-glow" aria-hidden="true"></div>
${navHtml(o.active, o.path)}
<main id="main">
${o.body}
</main>
${footerHtml(ctx.buildTime)}
${palette}
<script src="/assets/js/main.js?v=${ctx.hash}" defer></script>
${o.scripts || ''}
</body>
</html>`;
}
