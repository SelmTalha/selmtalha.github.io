// Hem site derlemesi hem panelin düzenleyicisi kullanır (tarayıcıda da çalışır): dosya okuma, içe aktarma yok.

export const kacis = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const renk = (c) => (/^#[0-9a-f]{6}$/i.test(c || '') ? c : '');
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)).join(', ');

/** Serbest konum: panelde sürüklenen öğenin yeri (k: konum, t: telefondaki yeri). */
export const KONUM = ['kx', 'ky', 'kz', 'kw', 'kh', 'kr', 'tx', 'ty'];
const olcu = (v) => (/^-?[\d.]+(px|%|deg)?$/.test(String(v)) ? String(v) : '');
export const konumStili = (k) => KONUM.filter((a) => olcu(k?.[a])).map((a) => `--${a}: ${olcu(k[a])}`).join('; ');

/** Köşeler: [sol üst, sağ üst, sağ alt, sol alt] piksel */
export const koseler = (k) => (Array.isArray(k) && k.length === 4 && k.every((n) => Number.isFinite(n) && n >= 0 && n <= 999) ? k : null);
const koseDeg = (ad, k) => [`--g-${ad}:${k.map((n) => n + 'px').join(' ')}`, ...(ad === 'kart' ? k.map((n, i) => `--g-k${i + 1}:${n}px`) : [])];

/** Proje kartı (src/data/projects.json). ikon(ad, sınıf) → SVG */
export function projeKarti(p, i, ikon) {
  const dis = (u) => (/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : '');
  const stil = [`--d: ${Math.min(i, 6) * 90}ms`, renk(p.color) && `--p: ${p.color}; --p-rgb: ${rgb(p.color)}`, renk(p.color2) && `--p2: ${p.color2}`, koseler(p.kose) && koseler(p.kose).map((n, j) => `--k${j + 1}: ${n}px`).join('; '), konumStili(p.konum)].filter(Boolean).join('; ');
  const h = kacis;
  return `<article class="proje card${p.wide ? ' is-genis' : ''}${p.image ? '' : ' is-yazi'}${p.konum ? ' b-serbest' : ''}" data-reveal="" style="${stil}">
  <div class="proje-metin">
    <header class="proje-bas">${p.logo ? `<img class="proje-logo" src="${h(p.logo)}" alt="" width="52" height="52" loading="lazy" decoding="async">` : ''}<div><h2 class="proje-ad">${h(p.title)}</h2>${p.badge ? `<span class="proje-rozet mono">${h(p.badge)}</span>` : ''}</div></header>
    <p class="proje-oz">${h(p.description)}</p>
    ${(p.tags || []).length ? `<ul class="proje-etiket" aria-label="Özellikler">${p.tags.map((t) => `<li class="mono">${h(t)}</li>`).join('')}</ul>` : ''}
    <div class="proje-alt"><a class="proje-git" href="${h(p.url)}"${dis(p.url || '')}>${h(p.button || 'İncele')}<span class="sr-only"> — ${h(p.title)}</span>${ikon('arrowRight')}</a>${p.url2 ? `<a class="proje-ek" href="${h(p.url2)}"${dis(p.url2)}>${ikon(/\.(exe|zip|msi)$|setupUrl/i.test(p.url2) ? 'download' : /github\.com/.test(p.url2) ? 'github' : 'arrowUpRight')}${h(p.button2 || 'İndir')}</a>` : ''}</div>
  </div>
  ${p.image ? `<div class="proje-gorsel"><img src="${h(p.image)}" alt="${h(p.title)} ekran görüntüsü" loading="lazy" decoding="async"></div>` : ''}
</article>`;
}

/** Tema → CSS değişkenleri. Boş alanlar alttaki değeri (sayfada: site teması, sitede: main.css) korur. */
export function temaCss(t = {}, sayfa = false) {
  const v = [], a = renk(t.accent), b = renk(t.accent2);
  if (a) v.push(`--accent:${a}`, `--accent-rgb:${rgb(a)}`);
  if (b) v.push(`--accent-2:${b}`);
  if (a || b) v.push(`--grad:linear-gradient(100deg, color-mix(in srgb, var(--accent) 30%, #fff) 0%, var(--accent) 40%, var(--accent-2) 100%)`);
  for (const [k, ad] of [['ink', '--ink'], ['bg', '--bg'], ['text', '--text'], ['muted', '--muted']]) if (renk(t[k])) v.push(`${ad}:${t[k]}`);
  if (Number.isFinite(t.radius)) v.push(`--r:${t.radius}px`, `--r-lg:${Math.round(t.radius * 1.45)}px`, ...(sayfa ? [...koseDeg('kart', Array(4).fill(Math.round(t.radius * 1.45))), ...koseDeg('gorsel', Array(4).fill(t.radius))] : []));
  let css = v.length ? `${sayfa ? ':root:root,:root:root body,:root:root .pai' : ':root'}{${v.join(';')}}` : '';
  for (const [k, s] of [['grid', '.bg-grid'], ['glow', '.bg-glow'], ['grain', '.grain'], ['cursor', '.cursor-glow']]) {
    if (t[k] === false) css += `${sayfa ? 'body ' : ''}${s}{display:none}`; else if (sayfa && t[k] === true) css += `body ${s}{display:block}`;
  }
  return css;
}

/* ── Genel görünüm (src/data/genel.json; sayfada: sayfa JSON'unda `genel`) ── renk içermez ── */
const KART = '.window,.terminal,.feature-card,.contact,.social,.stack-chip,.stats-band,.engine,.steps li,.faq details,.cta-final,.diffuse,.empty-state,.portrait,.req-grid div,.key-row,.src-build,.pai-src,.pai-float,.install .note,.cmd,.checksum,.table-wrap,figure.code,.engine-log';
const KOSE = {
  kart: `.card:not(.proje),${KART}`,
  gorsel: '.gallery img,.slider img,.b-img img,.prose img,.prose figure.img img,.install-media img,.post-cover img,.portrait img,.embed,.ba,.wizard-frame,.diffuse-stage,.pai-track figure,.pai-float img,.pai-src img',
  dugme: '.btn,.proje-git,.filter,.tab,.tabs', etiket: '.chip,.badge,.tag,.announce,.announce-tag,.proje-etiket li', menu: '.nav-inner,.nav-pill,.kbd-btn',
};
const GOLGE = { yok: 'none', hafif: '0 14px 40px -18px rgba(0,0,0,.75)', guclu: '0 34px 90px -22px rgba(0,0,0,.95)', isik: '0 0 60px -16px rgba(var(--accent-rgb),.55)' };
const FONT = { geist: "'Geist',ui-sans-serif,system-ui,sans-serif", sistem: "ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif", serif: "Georgia,'Times New Roman',serif", mono: "'Geist Mono',ui-monospace,Consolas,monospace" };
const SURE = { normal: ['1s', 1], hizli: ['.4s', 0.5], yavas: ['1.8s', 1.5], kapali: ['0s', 0] };
/** Boş alan alttakini korur. Öğeye elle verilen (style=) her zaman üstün gelir. */
export function genelCss(t = {}, sayfa = false) {
  const v = [], c = [], sayi = (k, a, b) => (Number.isFinite(t[k]) ? Math.min(b, Math.max(a, t[k])) : null);
  for (const [k, s] of Object.entries(KOSE)) {
    const d = koseler(t[k]); if (!d) continue;
    v.push(...koseDeg(k, d)); c.push(`:root :is(${s}){border-radius:var(--g-${k})}`);
    if (k === 'kart') c.push(':root .proje{--k1:var(--g-k1);--k2:var(--g-k2);--k3:var(--g-k3);--k4:var(--g-k4)}');
  }
  const kenar = sayi('kenar', 0, 8);
  if (kenar != null) c.push(`:root :is(.card,${KART}){border-width:${kenar}px}`, `:root .card::after{inset:-${kenar}px;padding:${Math.max(1, kenar)}px}`);
  if (Object.hasOwn(GOLGE, t.golge ?? '')) c.push(`:root :is(.card,${KART}){box-shadow:${GOLGE[t.golge]}}`);
  for (const [k, a, b] of [['bosluk', 30, 170], ['baslik', 60, 130], ['metin', 80, 140]]) if (sayi(k, a, b) != null) v.push(`--g-${k}:${sayi(k, a, b) / 100}`);
  if (sayi('genislik', 860, 1600) != null) v.push(`--g-genislik:${sayi('genislik', 860, 1600)}px`);
  if (Object.hasOwn(FONT, t.font ?? '')) v.push(`--sans:${FONT[t.font]}`);
  if (Object.hasOwn(SURE, t.hareket ?? '')) v.push(`--g-sure:${SURE[t.hareket][0]}`, `--g-gecikme:${SURE[t.hareket][1]}`);
  return (v.length ? `:root${sayfa ? ':root' : ''}{${v.join(';')}}` : '') + c.join('');
}

/* ── site.json listeleri: düzenleyici de aynı şablonu kullanır ── */
export const menuBagi = (n, aktif) => `<a href="${n.href}" class="nav-link${aktif ? ' is-active' : ''}" data-nav="${n.id}"${aktif ? ' aria-current="page"' : ''}>${kacis(n.label)}${n.badge ? '<span class="nav-dot" aria-hidden="true"></span>' : ''}</a>`;
export const altMenuBagi = (n) => `<a href="${n.href}">${kacis(n.label)}</a>`;
export const altHesapBagi = (s) => `<a href="${s.url}" target="_blank" rel="noopener me">${kacis(s.label)}</a>`;
export const sosyalKutu = (s, i, ikon) => `<li data-reveal style="--d:${i * 60}ms"><a class="social" href="${s.url}" target="_blank" rel="noopener me"><span class="social-icon">${ikon(s.id)}</span><span class="social-text"><strong>${kacis(s.label)}</strong><span class="mono">${kacis(s.handle)}</span></span>${ikon('arrowUpRight', 'i social-arrow')}</a></li>`;
/** <site-… gizle="a b">: bu listeden kaldırılanlar (yazıda adres, menü ve hesapta bağlantı) */
export const gizliler = (s) => new Set(String(s || '').split(/\s+/).filter(Boolean));
