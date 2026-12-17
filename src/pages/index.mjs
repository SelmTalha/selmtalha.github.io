// Ana sayfa
import { icon } from '../icons.mjs';
import { esc } from '../layout.mjs';
import { postCard } from '../post.mjs';

const stack = [
  ['Python', 'code'], ['PySide6 / Qt', 'layers'], ['JavaScript', 'code'], ['HTML & CSS', 'file'], ['C#', 'code'], ['C', 'cpu'],
  ['SQL / MySQL', 'folders'], ['Linux', 'terminal'], ['Git & GitHub', 'github'], ['httpx', 'globe'], ['yt-dlp', 'film'], ['FFmpeg', 'play'],
  ['PyInstaller', 'package'], ['Inno Setup', 'windows'], ['pytest', 'check'], ['Bash', 'terminal'],
];

export default (ctx) => {
  const { site, posts, fidm } = ctx;
  const latest = posts.slice(0, 3);
  const chips = (list) => list.map(([n, i]) => `<span class="stack-chip">${icon(i)}${esc(n)}</span>`).join('');
  const half = Math.ceil(stack.length / 2);

  const body = `
<section class="hero" id="top">
  <canvas class="hero-canvas" aria-hidden="true"></canvas>
  <div class="container hero-inner">
    <a class="announce" href="/fidm/" data-reveal>
      <span class="announce-tag">Yeni</span>
      <span>FIDM <span data-fidm-version>v${fidm.version}</span> yayında — Windows için ücretsiz indirme yöneticisi</span>
      ${icon('arrowRight')}
    </a>
    <p class="hero-kicker mono" data-reveal style="--d:80ms"><span class="status-dot"></span>Merhaba, ben</p>
    <h1 class="hero-title" aria-label="${esc(site.name)}">
      <span class="hero-line" data-scramble="Selim Talha">Selim Talha</span>
      <span class="hero-line hero-line-2" data-scramble="Çağlar.">Çağlar<span class="accent">.</span></span>
    </h1>
    <p class="hero-role" data-reveal style="--d:200ms">
      <span class="mono hero-prompt">~/</span><span class="typed" data-typed='["Yazılım geliştirici.","Masaüstü uygulamalar yapıyorum.","Açık kaynağa katkı veriyorum.","Python · Qt · Web · Linux.","Satranç oynuyorum ♞"]'>Yazılım geliştirici.</span><span class="caret" aria-hidden="true"></span>
    </p>
    <p class="hero-lead" data-reveal style="--d:280ms">Sade, hızlı ve gerçekten işe yarayan yazılımlar geliştiriyorum. Son projem <a href="/fidm/">FIDM</a>: çok bağlantılı indirme, tarayıcı eklentisi ve 4K video desteğiyle Windows için açık kaynak bir indirme yöneticisi.</p>
    <div class="hero-cta" data-reveal style="--d:360ms">
      <a class="btn btn-primary magnetic" href="/fidm/">${icon('download')}<span>FIDM'i indir</span></a>
      <a class="btn btn-ghost magnetic" href="/blog/"><span>Yazılarımı oku</span>${icon('arrowRight')}</a>
    </div>
    <dl class="hero-stats" data-reveal style="--d:440ms">
      <div><dt>Yazı</dt><dd class="mono" data-count="${posts.length}">${posts.length}</dd></div>
      <div><dt>Açık kaynak repo</dt><dd class="mono" data-gh-repos>—</dd></div>
      <div><dt>Son sürüm</dt><dd class="mono" data-fidm-version>v${fidm.version}</dd></div>
    </dl>
  </div>
  <a class="scroll-hint mono" href="#hakkimda" aria-label="Aşağı kaydır"><span></span>kaydır</a>
</section>

<section class="section" id="hakkimda">
  <div class="container">
    <header class="section-head" data-reveal>
      <p class="eyebrow mono"><span>01</span> Hakkımda</p>
      <h2 class="h-lg">Kod, satranç ve <span class="grad">sade çözümler</span>.</h2>
    </header>
    <div class="about-grid">
      <figure class="portrait card" data-reveal data-tilt>
        <img src="/img/selim-talha-caglar.jpg" alt="${esc(site.name)} satranç tahtasının başında" width="800" height="1000" loading="lazy" decoding="async">
        <figcaption class="mono"><span class="status-dot"></span>${esc(site.name)} · ${esc(site.role)}</figcaption>
      </figure>
      <div class="about-text" data-reveal style="--d:120ms">
        <p class="lead">Ben <strong>${esc(site.name)}</strong>; bilgisayar programcısıyım. Yazılım geliştirirken her şeyin temelinde <em>sade, anlaşılır ve sürdürülebilir</em> bir yapı kurmaya çalışıyorum.</p>
        <p>Bir fikri koda dökerken hem teknik hem de düşünsel olarak tutarlı olmasına önem veriyorum. Yeni teknolojileri denerken amacım hep aynı: daha verimli, daha temiz ve gerçekten işe yarayan şeyler üretmek. Açık kaynak kültürünü, birlikte öğrenmeyi ve bilgiyi paylaşmayı değerli buluyorum.</p>
        <p>Satranç benim için düşünme biçimimi şekillendiren bir alan: sabırlı olmayı, ihtimalleri okumayı ve doğru anda risk almayı öğretiyor. Bu disiplini yazılımda da hissediyorum — bazen en iyi çözüm, doğru zamanda gelen sade bir fikir oluyor.</p>
        <div class="terminal card" data-terminal>
          <div class="term-bar"><span></span><span></span><span></span><p class="mono">selim@dev: ~</p></div>
          <pre class="term-body mono" aria-label="Terminal"><code></code></pre>
          <script type="application/json" class="term-script">${JSON.stringify([
            ['$ ', 'whoami'],
            ['', `${site.name.toLowerCase().replace(/ /g, '-')} — ${site.role.toLowerCase()}`],
            ['$ ', 'cat ilgi-alanlari.txt'],
            ['', 'masaüstü uygulamalar · araçlar · web · linux · satranç'],
            ['$ ', 'git log --oneline -1 ~/projeler/FIDM'],
            ['', `v${fidm.version}  FIDM yayında: çok bağlantılı indirme, 4K video, eklenti`],
            ['$ ', 'echo $MOTTO'],
            ['', '"sade, hızlı, sağlam."'],
          ]).replace(/</g, '\\u003c')}</script>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section-fidm" id="one-cikan">
  <div class="container">
    <header class="section-head" data-reveal>
      <p class="eyebrow mono"><span>02</span> Öne çıkan proje</p>
      <h2 class="h-lg">FIDM — <span class="grad">Free Internet Download Manager</span></h2>
    </header>
    <div class="feature-card card" data-reveal>
      <div class="feature-copy">
        <div class="feature-logo"><img src="/img/fidm/fidm.svg" alt="FIDM logosu" width="56" height="56"><div><p class="mono muted">Windows 10 · 11 · MIT</p><p class="feature-ver mono" data-fidm-version>v${fidm.version}</p></div></div>
        <p class="lead">Ücretsiz ve açık kaynak. Dosya başına 32 bağlantıya kadar hızlı indirme, Chrome/Brave/Edge/Firefox eklentisi, YouTube ve HLS/DASH videolarını kaynağın gerçekten sunduğu kalitelerde indirme.</p>
        <ul class="ticks">
          <li>${icon('zap')} Çok bağlantılı, duraklat/devam et, bütünlük kontrolü</li>
          <li>${icon('puzzle')} Videoların üstünde <em>FIDM ile indir</em> düğmesi</li>
          <li>${icon('calendar')} Zamanlayıcı ve tek tıkla hız sınırı</li>
          <li>${icon('lock')} Hesap yok, telemetri yok, açık port yok</li>
        </ul>
        <div class="row-btns">
          <a class="btn btn-primary magnetic" href="/fidm/">${icon('arrowRight')}<span>Tanıtım ve indirme</span></a>
          <a class="btn btn-ghost" href="${fidm.repoUrl}" target="_blank" rel="noopener">${icon('github')}<span>GitHub</span><span class="gh-stars mono" data-fidm-stars>${fidm.stars ?? ''}</span></a>
        </div>
      </div>
      <div class="feature-shot" data-tilt>
        <div class="window">
          <div class="window-bar"><span></span><span></span><span></span><p class="mono">FIDM ${fidm.version}</p></div>
          <img src="/img/fidm/downloads.png" alt="FIDM indirme listesi: aynı anda indirilen video ve dosyalar" width="1440" height="880" loading="lazy" decoding="async">
        </div>
        <div class="shot-glow" aria-hidden="true"></div>
      </div>
    </div>
  </div>
</section>

<section class="section section-stack" id="teknolojiler">
  <div class="container">
    <header class="section-head" data-reveal>
      <p class="eyebrow mono"><span>03</span> Araç kutusu</p>
      <h2 class="h-lg">Kullandığım <span class="grad">teknolojiler</span>.</h2>
    </header>
  </div>
  <div class="marquee" aria-label="Teknolojiler">
    <div class="marquee-track">${chips(stack.slice(0, half))}${chips(stack.slice(0, half))}</div>
    <div class="marquee-track reverse">${chips(stack.slice(half))}${chips(stack.slice(half))}</div>
  </div>
  <div class="container">
    <div class="pillars">
      ${[
        ['layers', 'Masaüstü uygulamalar', 'PySide6/Qt ile hızlı, karanlık temalı ve Windows ile bütünleşik uygulamalar; PyInstaller + Inno Setup ile tek tıkla kurulum.'],
        ['globe', 'Web & ağ', 'HTTP/Range, HLS/DASH, tarayıcı eklentileri ve native messaging: ağ katmanında ayrıntıya inmeyi seviyorum.'],
        ['terminal', 'Linux & araçlar', 'Terminal, sistem hataları, otomasyon betikleri. Sorunun kökünü bulup kalıcı çözmek.'],
      ].map(([i, h, t], k) => `<div class="pillar card" data-reveal style="--d:${k * 90}ms"><span class="pillar-icon">${icon(i)}</span><h3>${h}</h3><p>${t}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="section" id="yazilar">
  <div class="container">
    <header class="section-head section-head-row" data-reveal>
      <div>
        <p class="eyebrow mono"><span>04</span> Son yazılar</p>
        <h2 class="h-lg">Blogdan <span class="grad">notlar</span>.</h2>
      </div>
      <a class="btn btn-ghost" href="/blog/"><span>Tüm yazılar</span>${icon('arrowRight')}</a>
    </header>
    <div class="post-grid">${latest.map(postCard).join('')}</div>
  </div>
</section>

<section class="section section-contact" id="iletisim">
  <div class="container">
    <div class="contact card" data-reveal>
      <div class="contact-copy">
        <p class="eyebrow mono"><span>05</span> İletişim</p>
        <h2 class="h-xl">Birlikte bir şey<br><span class="grad">inşa edelim.</span></h2>
        <p class="lead">Bir proje fikri, iş birliği ya da sadece bir satranç maçı için — bana sosyal hesaplarımdan ulaşabilirsin.</p>
      </div>
      <ul class="socials">
        ${site.socials.map((s, i) => `<li data-reveal style="--d:${i * 60}ms"><a class="social" href="${s.url}" target="_blank" rel="noopener me"><span class="social-icon">${icon(s.id)}</span><span class="social-text"><strong>${s.label}</strong><span class="mono">${esc(s.handle)}</span></span>${icon('arrowUpRight', 'i social-arrow')}</a></li>`).join('')}
      </ul>
    </div>
  </div>
</section>`;

  return {
    path: '/',
    title: site.title,
    description: site.description,
    active: 'home',
    bodyClass: 'page-home',
    priority: '1.0',
    body,
    jsonld: [
      {
        '@type': 'ProfilePage',
        '@id': site.url + '/#profile',
        url: site.url + '/',
        name: site.title,
        inLanguage: 'tr-TR',
        mainEntity: { '@id': site.url + '/#person' },
        isPartOf: { '@id': site.url + '/#website' },
      },
    ],
  };
};
