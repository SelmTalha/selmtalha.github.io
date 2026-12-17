// Blog listesi
import { icon } from '../icons.mjs';
import { esc } from '../layout.mjs';

export default ({ site, posts, categories }) => {
  const body = `
<section class="page-hero">
  <div class="container">
    <p class="eyebrow mono" data-reveal><span>~/</span> blog</p>
    <h1 class="h-xl" data-reveal style="--d:60ms">Yazılar &amp; <span class="grad">notlar.</span></h1>
    <p class="lead" data-reveal style="--d:120ms">Yazılım, Linux'ta karşılaştığım hatalar ve çözümleri, projelerimin hikâyeleri ve biraz da satranç. Toplam <strong>${posts.length}</strong> yazı.</p>
  </div>
</section>
<section class="container" style="padding-bottom:80px">
  <div class="blog-tools" data-reveal>
    <div class="filters" role="group" aria-label="Kategoriye göre süz">
      <button class="filter is-active" type="button" data-cat="">Tümü <span>${posts.length}</span></button>
      ${categories.map(([c, n]) => `<button class="filter" type="button" data-cat="${esc(c)}">${esc(c)} <span>${n}</span></button>`).join('')}
    </div>
    <label class="search">${icon('search')}<span class="sr-only">Yazılarda ara</span><input type="search" placeholder="Yazılarda ara…" autocomplete="off"></label>
  </div>
  <ol class="post-list" reversed>
    ${posts.map((p, i) => `
    <li class="post-row" data-reveal style="--d:${Math.min(i, 6) * 50}ms" data-cat="${esc(p.category)}" data-cover="${p.cover}" data-search="${esc(`${p.title} ${p.description} ${p.category} ${p.tags.join(' ')}`)}">
      <a href="${p.url}">
        <time datetime="${p.date}">${p.dateTr}</time>
        <div><h2>${esc(p.title)}</h2><p>${esc(p.description)}</p></div>
        <span class="post-row-side"><span class="chip">${esc(p.category)}</span>${p.minutes} dk ${icon('arrowUpRight')}</span>
      </a>
    </li>`).join('')}
  </ol>
  <p class="empty-msg" hidden>Bu aramayla eşleşen yazı yok.</p>
  <p class="mono" style="margin-top:40px;font-size:13px;color:var(--dim)">${icon('rss', 'i')} <a href="/feed.xml" style="color:var(--muted)">RSS ile takip et</a></p>
</section>
<div class="hover-preview" aria-hidden="true"><img alt=""></div>`;

  return {
    path: '/blog/',
    title: `Blog — ${site.name}`,
    description: `${site.name}'ın blogu: yazılım geliştirme, Linux hata çözümleri, proje hikâyeleri ve satranç üzerine yazılar.`,
    active: 'blog',
    bodyClass: 'page-blog',
    priority: '0.8',
    lastmod: posts[0]?.date,
    body,
    jsonld: [
      {
        '@type': 'Blog',
        '@id': site.url + '/blog/#blog',
        url: site.url + '/blog/',
        name: `${site.name} — Blog`,
        inLanguage: 'tr-TR',
        author: { '@id': site.url + '/#person' },
        blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: site.url + p.url, datePublished: p.date })),
      },
    ],
  };
};
