// 404 — bulunamadı
import { icon } from '../icons.mjs';

export default ({ site }) => ({
  path: '/404.html',
  out: '404.html',
  noindex: true,
  title: `Sayfa bulunamadı — ${site.name}`,
  description: 'Aradığın sayfa taşınmış ya da hiç var olmamış olabilir.',
  body: `
<section class="nf">
  <div class="container">
    <p class="mono eyebrow" style="justify-content:center"><span>error</span> 404 · not found</p>
    <div class="nf-code" data-scramble="404">404</div>
    <p>Aradığın sayfa taşınmış ya da hiç var olmamış olabilir. <kbd>Ctrl</kbd> <kbd>K</kbd> ile arayabilirsin.</p>
    <div class="row-btns">
      <a class="btn btn-primary" href="/">${icon('arrowLeft')}<span>Ana sayfa</span></a>
      <a class="btn btn-ghost" href="/blog/"><span>Blog</span>${icon('arrowRight')}</a>
    </div>
  </div>
</section>`,
});
