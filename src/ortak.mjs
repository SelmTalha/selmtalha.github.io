// Hem site derlemesi hem panelin düzenleyicisi kullanır (tarayıcıda da çalışır): dosya okuma, içe aktarma yok.

export const kacis = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const renk = (c) => (/^#[0-9a-f]{6}$/i.test(c || '') ? c : '');
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)).join(', ');

/** Serbest konum: panelde sürüklenen öğenin yeri (k: konum, t: telefondaki yeri). */
export const KONUM = ['kx', 'ky', 'kz', 'kw', 'kh', 'kr', 'tx', 'ty'];
const olcu = (v) => (/^-?[\d.]+(px|%|deg)?$/.test(String(v)) ? String(v) : '');
export const konumStili = (k) => KONUM.filter((a) => olcu(k?.[a])).map((a) => `--${a}: ${olcu(k[a])}`).join('; ');

/** Proje kartı (src/data/projects.json). ikon(ad, sınıf) → SVG */
export function projeKarti(p, i, ikon) {
  const dis = (u) => (/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : '');
  const stil = [`--d: ${Math.min(i, 6) * 90}ms`, renk(p.color) && `--p: ${p.color}; --p-rgb: ${rgb(p.color)}`, renk(p.color2) && `--p2: ${p.color2}`, konumStili(p.konum)].filter(Boolean).join('; ');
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
  if (Number.isFinite(t.radius)) v.push(`--r:${t.radius}px`, `--r-lg:${Math.round(t.radius * 1.45)}px`);
  let css = v.length ? `${sayfa ? ':root:root,:root:root body,:root:root .pai' : ':root'}{${v.join(';')}}` : '';
  for (const [k, s] of [['grid', '.bg-grid'], ['glow', '.bg-glow'], ['grain', '.grain'], ['cursor', '.cursor-glow']]) {
    if (t[k] === false) css += `${sayfa ? 'body ' : ''}${s}{display:none}`; else if (sayfa && t[k] === true) css += `body ${s}{display:block}`;
  }
  return css;
}
