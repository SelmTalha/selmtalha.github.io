// Projeler — içerik src/data/projects.json dosyasından gelir. Liste boşsa "yakında" ekranı görünür.
import { icon } from '../icons.mjs';
import { esc } from '../layout.mjs';

export default ({ site, projects }) => {
  const list = projects.length
    ? `<div class="project-grid">${projects.map((p, i) => `
      <a class="project card" href="${esc(p.url)}" data-reveal style="--d:${i * 80}ms"${/^https?:/.test(p.url) ? ' target="_blank" rel="noopener"' : ''}>
        ${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy" decoding="async">` : ''}
        <div class="project-body">
          <h2 class="h-sm">${esc(p.title)}</h2>
          <p>${esc(p.description)}</p>
          <div class="project-tags">${(p.tags || []).map((t) => `<span class="tag mono">${esc(t)}</span>`).join('')}</div>
          <span class="link-arrow">İncele ${icon('arrowUpRight')}</span>
        </div>
      </a>`).join('')}</div>`
    : `
    <div class="empty-state card" data-reveal>
      <div class="empty-copy">
        <span class="chip" style="width:fit-content"><span class="status-dot" style="width:6px;height:6px;margin-right:8px"></span>Yapım aşamasında</span>
        <h2 class="h-md">Yeni projeler derleniyor.</h2>
        <p>Bu sayfa yeni bir vitrin için hazırlanıyor. O zamana kadar en güncel çalışmam <a href="/fidm/" style="color:var(--text);border-bottom:1px solid var(--accent)">FIDM</a>'e göz atabilir ya da GitHub'dan takip edebilirsin.</p>
        <div class="row-btns">
          <a class="btn btn-primary magnetic" href="/fidm/">${icon('download')}<span>FIDM</span></a>
          <a class="btn btn-ghost" href="https://github.com/${site.github}" target="_blank" rel="noopener">${icon('github')}<span>GitHub</span></a>
        </div>
      </div>
      <div class="terminal card" data-terminal>
        <div class="term-bar"><span></span><span></span><span></span><p class="mono">~/projeler</p></div>
        <pre class="term-body mono"><code></code></pre>
        <script type="application/json" class="term-script">${JSON.stringify([
          ['$ ', 'ls ~/projeler'],
          ['', 'FIDM/'],
          ['$ ', 'git status'],
          ['', 'On branch next — yeni projeler hazırlanıyor…'],
          ['$ ', 'make vitrin'],
          ['', '[████████████░░░░░░░░] %62 derleniyor'],
        ])}</script>
      </div>
    </div>
    <div class="ghost-grid" aria-hidden="true">
      <div class="ghost-card" style="--d:0s"></div><div class="ghost-card" style="--d:.3s"></div><div class="ghost-card" style="--d:.6s"></div>
    </div>`;

  return {
    path: '/projeler/',
    title: `Projeler — ${site.name}`,
    description: `${site.name}'ın yazılım projeleri: masaüstü uygulamalar, açık kaynak araçlar ve deneyler.`,
    active: 'projects',
    bodyClass: 'page-projects',
    priority: '0.6',
    body: `
<section class="page-hero">
  <div class="container">
    <p class="eyebrow mono" data-reveal><span>~/</span> projeler</p>
    <h1 class="h-xl" data-reveal style="--d:60ms">Projeler<span class="accent">.</span></h1>
    <p class="lead" data-reveal style="--d:120ms">Geliştirdiğim uygulamalar, araçlar ve deneyler.</p>
  </div>
</section>
<section class="container" style="padding-bottom:100px">${list}</section>`,
  };
};
