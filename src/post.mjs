// Tek bir blog yazısının sayfa şablonu.
import site from './config.mjs';
import { esc, abs } from './layout.mjs';
import { icon } from './icons.mjs';

export const postCard = (p, i = 0) => `
<a class="post-card card" href="${p.url}" data-reveal style="--d:${i * 80}ms">
  <div class="post-card-media">${p.cover ? `<img src="${p.cover}" alt="" loading="lazy" decoding="async">` : ''}<span class="chip chip-float">${esc(p.category)}</span></div>
  <div class="post-card-body">
    <p class="meta mono"><time datetime="${p.date}">${p.dateTr}</time><span>·</span>${p.minutes} dk</p>
    <h3>${esc(p.title)}</h3>
    <p class="post-card-desc">${esc(p.description)}</p>
    <span class="link-arrow">Oku ${icon('arrowRight')}</span>
  </div>
</a>`;

export function renderPost(p, { prev, next, related }, ctx) {
  const url = abs(p.url);
  const share = [
    { n: 'X', i: 'x_social', u: `https://x.com/intent/post?text=${encodeURIComponent(p.title)}&url=${encodeURIComponent(url)}` },
    { n: 'LinkedIn', i: 'linkedin', u: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
  ];
  const toc = p.toc.length >= 2
    ? `<nav class="toc" aria-label="İçindekiler"><p class="toc-h mono">${icon('list')} İçindekiler</p><ol>${p.toc.map((t) => `<li class="d${t.depth}"><a href="#${t.id}">${esc(t.text)}</a></li>`).join('')}</ol></nav>`
    : '';

  const body = `
<div class="read-progress" aria-hidden="true"><span></span></div>
<article class="post" itemscope itemtype="https://schema.org/BlogPosting">
  <header class="post-hero container">
    <nav class="crumbs mono" aria-label="Konum"><a href="/">~</a><span>/</span><a href="/blog/">blog</a><span>/</span><span class="crumb-cur">${esc(p.slug)}</span></nav>
    <div class="post-top" data-reveal>
      <a class="chip" href="/blog/#${encodeURIComponent(p.category)}">${esc(p.category)}</a>
      <span class="meta mono"><time datetime="${p.date}" itemprop="datePublished">${p.dateTr}</time><span>·</span>${p.minutes} dk okuma</span>
    </div>
    <h1 class="post-title" itemprop="headline" data-reveal style="--d:60ms">${esc(p.title)}</h1>
    <p class="post-lead" itemprop="description" data-reveal style="--d:120ms">${esc(p.description)}</p>
    <div class="author" data-reveal style="--d:180ms" itemprop="author" itemscope itemtype="https://schema.org/Person">
      <img src="/img/avatar.jpg" alt="${esc(site.name)}" width="40" height="40">
      <div><a href="/#hakkimda" itemprop="url"><span itemprop="name">${esc(site.name)}</span></a><span>${esc(site.role)}</span></div>
    </div>
  </header>
  ${p.cover ? `<figure class="post-cover container" data-reveal style="--d:220ms"><img src="${p.cover}" alt="${esc(p.title)}" itemprop="image" decoding="async" fetchpriority="high"></figure>` : ''}
  <div class="post-layout container">
    <aside class="post-aside">${toc}
      <div class="share"><p class="toc-h mono">Paylaş</p>
        ${share.map((s) => `<a href="${s.u}" target="_blank" rel="noopener" aria-label="${s.n}'te paylaş">${icon(s.i)}</a>`).join('')}
        <button type="button" data-copy-link aria-label="Bağlantıyı kopyala">${icon('link')}</button>
      </div>
    </aside>
    <div class="prose" itemprop="articleBody">
${p.html}
    </div>
  </div>
  <footer class="post-foot container">
    ${p.tags.length ? `<div class="tags">${p.tags.map((t) => `<span class="tag mono">#${esc(t)}</span>`).join('')}</div>` : ''}
    <div class="pager">
      ${prev ? `<a class="pager-item card" href="${prev.url}"><span class="mono">${icon('arrowLeft')} Önceki</span><strong>${esc(prev.title)}</strong></a>` : '<span></span>'}
      ${next ? `<a class="pager-item card is-next" href="${next.url}"><span class="mono">Sonraki ${icon('arrowRight')}</span><strong>${esc(next.title)}</strong></a>` : '<span></span>'}
    </div>
    ${related.length ? `<section class="related"><h2 class="h-sm">Benzer yazılar</h2><div class="post-grid">${related.map(postCard).join('')}</div></section>` : ''}
  </footer>
</article>`;

  return {
    title: `${p.title} | ${site.name}`,
    ogTitle: p.title,
    description: p.description,
    path: p.url,
    active: 'blog',
    type: 'article',
    image: p.cover || site.ogImage,
    published: p.date,
    tags: p.tags,
    keywords: [...p.tags, p.category, site.name],
    bodyClass: 'page-post',
    body,
    jsonld: [
      {
        '@type': 'BlogPosting',
        '@id': url + '#article',
        headline: p.title,
        description: p.description,
        datePublished: p.date,
        dateModified: p.updated,
        inLanguage: 'tr-TR',
        wordCount: p.words,
        articleSection: p.category,
        keywords: p.tags.join(', '),
        image: p.cover ? abs(p.cover) : abs(site.ogImage),
        mainEntityOfPage: url,
        url,
        author: { '@id': site.url + '/#person' },
        publisher: { '@id': site.url + '/#person' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: site.url + '/' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: site.url + '/blog/' },
          { '@type': 'ListItem', position: 3, name: p.title, item: url },
        ],
      },
    ],
  };
}
