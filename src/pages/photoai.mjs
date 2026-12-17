// Photo AI — tanıtım ve indirme sayfası
import { icon } from '../icons.mjs';
import { esc } from '../layout.mjs';

const IMG = '/img/photoai';

const features = [
  ['cpu', 'Yerel SDXL üretimi', 'Fooocus motoru kendi ekran kartında çalışır: internet gerekmez, sınır yok, istem başına ücret yok. Üretim sürerken her adım tuvalde canlı önizlenir.', true],
  ['languages', 'Türkçe istem', '<em>TR · Oto</em> modunda Türkçe yazdığın istem İngilizceye çevrilip modele gönderilir; istersen doğrudan İngilizce yaz.'],
  ['gauge', 'Kalite profilleri', 'Hızlı taslaktan 30 adımlık "en iyi kalite"ye kadar hazır profiller; model, örnekleyici ve CFG önerileri tek tıkta.'],
  ['sparkles', 'LoRA stüdyosu', 'LoRA\'ları ağırlıklarıyla birleştir, kombinasyon olarak kaydet; uyumsuz dosyaları uygulama kendisi ayırır.'],
  ['layers', 'Katmanlı üretim', 'Tek istemden arka plan, gölge ve özne ayrı katmanlar halinde gelir; arka plansız (şeffaf) obje de üretilebilir.', true],
  ['wand', 'Yapay zekâ araçları', 'Arka planı kaldır, nesneyi ayır, seçili alanı istemle yeniden üret, nesneyi sil ve doldur, büyüt, tuvali genişlet.'],
  ['user', 'Yüz değiştirme', 'FaceFusion 3.9: yüzleri bul, birini seç, kaynak fotoğrafı ver. Sonuç ayrı bir yama katmanıdır; orijinal bozulmaz.'],
  ['brush', 'Elle düzenleme', 'Taşı, ölçekle, döndür, kement, fırça, silgi, maske. Bunlar için hiçbir motor ya da anahtar gerekmez.'],
  ['sliders', 'Renk ve ışık', 'Katman başına pozlama, parlaklık, kontrast, doygunluk, sıcaklık ve renk tonu; opaklık ve karışım modları.'],
  ['image', 'Galeri stüdyosu', 'Üretilen her görsel modele göre klasörlenir; favoriler, arama, tek tıkla tuvale ya da istemine geri dön.'],
  ['eye', 'Görselden istem', 'Bir fotoğrafı bırak, uygulama onu anlatan istemi ve uygun model ayarlarını çıkarsın.'],
  ['globe', 'İsteğe bağlı Gemini', 'Kendi Google anahtarınla Nano Banana modelleri: katmanlara ayırma, şeffaf nesne, 8K\'ya kadar çıktı.'],
  ['chart', 'Kullanım ve maliyet', 'API kullanırsan token, başarı oranı, tahmini maliyet ve bütçe çubuğu tek panelde.'],
  ['plug', 'MCP sunucusu', 'Aynı araçlar bir MCP sunucusu olarak da çalışır; Claude gibi istemciler katman üretip düzenleyebilir.'],
  ['folders', '.pai projeleri', 'Çalışma alanları, katmanlar ve son istem tek dosyada; yarım kalan oturum açılışta geri gelir.'],
  ['package', 'Model Yöneticisi', 'İndir, sürükle-bırak ile içe aktar, güncelle, sorunları tek tıkla onar. Kendi modellerini de getirebilirsin.', true],
];

const shows = [
  {
    vid: 'generate', tag: 'Üret', title: 'Yaz, Oluştur\'a bas, izle.',
    text: 'İstemi yaz ya da Türkçe bırak; <strong>Oluştur</strong> dediğinde Fooocus her adımı tuvale çizer. Video gerçek hızın 12 katı: RTX 3060 Ti\'de 1152×896, 30 adım ≈ 60 saniye.',
    ticks: ['Canlı adım önizlemesi ve kalan süre', 'Model, kalite ve boyut seçimi', 'Sonuç yeni bir katman olarak eklenir'],
  },
  {
    vid: 'edit', tag: 'Düzenle', title: 'Kaydırıcılarla ışığı ve rengi ayarla.',
    text: 'Her katmanın kendi pozlama, kontrast, doygunluk ve sıcaklık ayarı var. Değişiklikler anında görünür, çift tıklamak sıfırlar; geri al / yinele her zaman elinin altında.',
    ticks: ['Opaklık ve karışım modları', 'Katman listesinde sürükle-bırak sıralama', 'PNG, JPEG, WEBP dışa aktarma'],
  },
  {
    vid: 'faceswap', tag: 'Yüz değiştir', title: 'Yüzü bul, kaynağı ver, karşılaştır.',
    text: 'FaceFusion görseldeki yüzleri bulur, yaşını ve cinsiyetini tahmin eder. Bir kaynak seçip <strong>Yüzü değiştir</strong> dediğinde sonuç önce/sonra sürgüsüyle gelir; beğenmezsen tek tıkla vazgeç.',
    ticks: ['HyperSwap, InSwapper ve diğer modeller', 'GFPGAN / CodeFormer yüz iyileştirme', 'Engel algılama ve yumuşak kenarlı maske'],
  },
  {
    vid: 'gallery', tag: 'Galeri', title: 'Her şey düzenli, hiçbir şey kaybolmaz.',
    text: 'Üretilen görseller <code>Resimler\\PhotoAI</code> altında modele göre klasörlenir. Galeri stüdyosunda ara, favorile, tuvale geri al ya da görselin istemiyle yeniden başla.',
    ticks: ['Modellere göre otomatik düzen', 'Dışarıdan görsel içe aktarma', 'Görselden istem çıkarma'],
  },
];

const mmTabs = [
  ['overview', 'Genel bakış', 'Kurulu bileşenler, sürümler ve disk kullanımı tek ekranda.'],
  ['models', 'Modeller', 'Katalogdan resmi kaynaklarından indir ya da bir Hugging Face bağlantısı yapıştır.'],
  ['import', 'İçe aktar', 'Kendi dosyalarını sürükle-bırak: türü dosyanın içinden okunur, doğru klasöre gider.'],
  ['updates', 'Güncellemeler', 'Photo AI ile denenmiş sürümler; deneysel olanlar ayrıca işaretlenir.'],
  ['health', 'Sağlık', 'Eksik, bozuk ya da yanlış yerdeki dosyalar ve sürüm uyumsuzlukları: Tümünü düzelt.'],
];

const wizard = [
  ['welcome', 'Hoş geldin'],
  ['license', 'Lisans'],
  ['dir', 'Konum'],
  ['components', 'Bileşenler'],
  ['tasks', 'Kısayollar'],
  ['ready', 'Hazır'],
];

const components = [
  ['Photo AI uygulaması + Model Yöneticisi', 'kurulum dosyasında', 'bu depo', 'https://github.com/SelmTalha/PhotoAI'],
  ['Fooocus 2.5.5 — SDXL motoru, gömülü Python + PyTorch CUDA', '~2 GB', 'lllyasviel/Fooocus', 'https://github.com/lllyasviel/Fooocus'],
  ['Varsayılan model: Juggernaut XL v8', '6,6 GB', 'Hugging Face', 'https://huggingface.co/lllyasviel/fav_models'],
  ['Standart LoRA\'lar: SDXL Offset, LCM, Lightning, Hyper-SD', '1,6 GB', 'Stability AI · lllyasviel · mashb1t', 'https://huggingface.co/lllyasviel/misc'],
  ['FaceFusion 3.9.2 + varsayılan modeller', '~4 GB', 'facefusion/facefusion', 'https://github.com/facefusion/facefusion'],
  ['Node.js 22 LTS · Python 3.13 · FFmpeg · 7-Zip', '~150 MB', 'resmi siteleri', 'https://nodejs.org'],
];

const keys = [
  [['V'], 'Taşı / dönüştür'],
  [['L'], 'Kement seçimi'],
  [['B'], 'Fırça'],
  [['E'], 'Silgi'],
  [['H'], 'El (kaydır)'],
  [['[', ']'], 'Fırça boyutu'],
  [['Ctrl', 'Z'], 'Geri al'],
  [['Ctrl', 'Y'], 'Yinele'],
  [['Ctrl', 'J'], 'Katmanı çoğalt'],
  [['Ctrl', 'V'], 'Görseli katman olarak yapıştır'],
  [['Ctrl', '0'], 'Tuvali sığdır'],
  [['Ctrl', 'S'], 'PNG olarak dışa aktar'],
  [['Delete'], 'Katmanı ya da seçimi sil'],
  [['Shift', 'sürükle'], 'Serbest ölçek · 15° adım döndürme'],
  [['Boşluk', 'sürükle'], 'Tuvali kaydır'],
  [['←↑→↓'], '1 px kaydır (Shift: 10 px)'],
];

const marquee = ['lake', 'portrait_a', 'library', 'perfume', 'city', 'portrait_b'];

export default ({ site, photoai: p }) => {
  const size = p.mb(p.setupSize);
  const video = (name, label, eager = false) => `
        <div class="window pai-video">
          <div class="window-bar"><span></span><span></span><span></span><p class="mono">${esc(label)}</p><em class="rec mono"><i></i>gerçek kayıt</em></div>
          <video data-pai-video muted loop playsinline preload="${eager ? 'auto' : 'none'}" poster="${IMG}/${name}.jpg" width="1280" height="768"${eager ? ' autoplay' : ''}>
            <source src="${IMG}/${name}.mp4" type="video/mp4">
          </video>
        </div>`;

  const body = `
<div class="fidm pai">
<section class="fidm-hero pai-hero">
  <div class="pai-aurora" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="container">
    <div class="fidm-logo pai-logo" data-reveal><img src="${IMG}/photoai.svg" alt="Photo AI logosu" width="112" height="112"></div>
    <h1 class="fidm-title" data-reveal style="--d:60ms">Photo <span class="grad">AI</span></h1>
    <p class="fidm-sub" data-reveal style="--d:120ms">Kendi ekran kartında çalışan, <span class="grad">katmanlı yapay zekâ fotoğraf stüdyosu.</span></p>
    <p class="lead" data-reveal style="--d:180ms">SDXL ile istemden görsel üret, katmanlarla düzenle, yüz değiştir, arka planı kaldır. Hepsi bilgisayarında, çevrimdışı ve sınırsız. Ücretsiz ve açık kaynak.</p>
    <div class="fidm-badges" data-reveal style="--d:240ms">
      <span class="badge badge-live"><span class="status-dot"></span><span data-pai-version>v${p.version}</span></span>
      <span class="badge">${icon('windows')}Windows 10 · 11 (64-bit)</span>
      <span class="badge">${icon('cpu')}NVIDIA ekran kartı</span>
      <span class="badge">${icon('shield')}MIT Lisansı</span>
    </div>
    <div class="dl-group" data-reveal style="--d:300ms">
      <a class="btn btn-primary btn-lg magnetic" href="${p.setupUrl}" data-pai-setup rel="nofollow">
        ${icon('download')}<span class="btn-sub">Photo AI'ı indir (.exe)<small><span data-pai-file>${p.setupName}</span> · <span data-pai-size>${size}</span></small></span>
      </a>
      <a class="btn btn-ghost btn-lg magnetic" href="${p.repoUrl}" target="_blank" rel="noopener">
        ${icon('github')}<span>GitHub'da incele</span><span class="gh-stars mono" data-pai-stars>${p.stars ?? ''}</span>
      </a>
    </div>
    <div class="dl-alt" data-reveal style="--d:360ms">
      <a href="#kurulum">${icon('package')}Kurulum ve bileşenler</a>
      <a href="${p.sumsUrl}" rel="nofollow">${icon('shield')}SHA256SUMS.txt</a>
      <a href="${p.releasesUrl}" target="_blank" rel="noopener">${icon('list')}Tüm sürümler</a>
    </div>
    <div class="fidm-shot pai-shot" data-reveal>
      ${video('generate', 'Photo AI — Çalışma Alanı 1', true)}
      <div class="shot-glow" aria-hidden="true"></div>
      <div class="pai-float pai-float-a" aria-hidden="true"><img src="${IMG}/art-library.webp" alt="" width="180" height="180" loading="lazy"><span class="mono">kütüphane · 30 adım</span></div>
      <div class="pai-float pai-float-b" aria-hidden="true"><img src="${IMG}/art-city.webp" alt="" width="180" height="180" loading="lazy"><span class="mono">neon yağmur · SDXL</span></div>
    </div>
    <div class="stats-band" data-reveal>
      <div><strong data-count="0">0</strong><span>bulut, hesap ya da telemetri</span></div>
      <div><strong>SDXL</strong><span>yerel üretim, sınırsız</span></div>
      <div><strong>~60 sn</strong><span>30 adım, RTX 3060 Ti</span></div>
      <div><strong data-pai-size>${size}</strong><span>kurulum dosyası; modeller resmi kaynaktan</span></div>
    </div>
  </div>
</section>

<section class="pai-marquee" aria-label="Photo AI ile üretilmiş örnek görseller">
  <div class="pai-track">
    ${[...marquee, ...marquee].map((n, i) => `<figure${i >= marquee.length ? ' aria-hidden="true"' : ''}><img src="${IMG}/art-${n}.webp" alt="${i >= marquee.length ? '' : 'Photo AI ile üretilmiş örnek görsel'}" width="320" height="320" loading="lazy" decoding="async"></figure>`).join('')}
  </div>
  <p class="pai-marquee-note mono">Bu sayfadaki tüm görseller Photo AI ile, varsayılan Juggernaut XL modeliyle üretildi.</p>
</section>

<section class="section" id="nasil-uretir">
  <div class="container">
    <header class="section-head" data-reveal>
      <p class="eyebrow mono"><span>01</span> Kaputun altı</p>
      <h2 class="h-lg">Gürültüden <span class="grad">görsele.</span></h2>
      <p class="lead" style="margin-top:18px">Difüzyon modeli rastgele gürültüyle başlar ve her adımda istemine biraz daha benzeyen bir görsel çıkarır. Photo AI bu adımları üretim sürerken tuvalde gösterir. Aşağıdaki canlı simülasyon bunu canlandırıyor.</p>
    </header>
    <div class="diffuse card" data-diffuse data-src="${IMG}/art-lake.webp" data-reveal>
      <div class="diffuse-stage">
        <canvas width="512" height="512" aria-label="Gürültüden göl manzarasına dönüşen görsel simülasyonu"></canvas>
        <div class="diffuse-scan" aria-hidden="true"></div>
      </div>
      <div class="diffuse-side">
        <p class="diffuse-label mono">İstem</p>
        <p class="diffuse-prompt mono" data-d="prompt"></p>
        <div class="diffuse-meta">
          <span>Adım <strong data-d="step">0/30</strong></span>
          <span>Gürültü <strong data-d="noise">100%</strong></span>
          <span>Örnekleyici <strong>dpmpp_2m_sde</strong></span>
          <span>CFG <strong>4</strong></span>
        </div>
        <div class="diffuse-bar"><i data-d="bar"></i></div>
        <ol class="diffuse-steps">
          <li><b>Çevir</b> Türkçe istem İngilizceye çevrilir.</li>
          <li><b>Kodla</b> Metin, modelin anlayacağı vektörlere dönüşür.</li>
          <li><b>Arındır</b> Gürültü adım adım çözülür; her adım önizlenir.</li>
          <li><b>Katman</b> Sonuç tuvale yeni bir katman olarak eklenir.</li>
        </ol>
      </div>
    </div>
  </div>
</section>

<section class="section" id="ozellikler" style="padding-top:0">
  <div class="container">
    <header class="section-head" data-reveal>
      <p class="eyebrow mono"><span>02</span> Özellikler</p>
      <h2 class="h-lg">Bir fotoğraf stüdyosu, <span class="grad">içinde yapay zekâ.</span></h2>
    </header>
    <div class="feat-grid">
      ${features.map(([i, h, t, wide], k) => `<article class="feat card${wide ? ' feat-wide' : ''}" data-reveal style="--d:${(k % 3) * 70}ms"><h3><span class="pillar-icon">${icon(i)}</span>${h}</h3><p>${t}</p></article>`).join('')}
    </div>
  </div>
</section>

<section class="section" id="yakindan" style="padding-top:0">
  <div class="container">
    <header class="section-head" data-reveal>
      <p class="eyebrow mono"><span>03</span> Uygulamada</p>
      <h2 class="h-lg">Gerçek kayıtlar, <span class="grad">kurgu yok.</span></h2>
      <p class="lead" style="margin-top:18px">Aşağıdaki videolar uygulamanın kendisinden kaydedildi; yalnızca bekleme süreleri hızlandırıldı.</p>
    </header>
    ${shows.map((s, k) => `
    <div class="show-row${k % 2 ? ' flip' : ''}">
      <div class="show-copy" data-reveal>
        <p class="num-tag">${String(k + 1).padStart(2, '0')} · ${s.tag}</p>
        <h3 class="h-md">${s.title}</h3>
        <p>${s.text}</p>
        <ul class="ticks">${s.ticks.map((t) => `<li>${icon('check')}${t}</li>`).join('')}</ul>
      </div>
      <div class="show-media" data-reveal style="--d:120ms">${video(s.vid, 'Photo AI — ' + s.tag)}
      </div>
    </div>`).join('')}
  </div>
</section>

<section class="section" id="yuz-degistirme" style="padding-top:0">
  <div class="container">
    <div class="pai-ba-wrap">
      <header class="section-head" data-reveal>
        <p class="eyebrow mono"><span>04</span> Önce / sonra</p>
        <h2 class="h-lg">Sürgüyü <span class="grad">çek.</span></h2>
        <p class="lead" style="margin-top:18px">Soldaki portre Photo AI ile üretildi; sağdaki, aynı görselde yalnızca yüzün başka bir üretilmiş portreyle değiştirilmiş hâli. Saç, kıyafet, ışık ve arka plan olduğu gibi kalır.</p>
        <ul class="ticks" style="margin-top:20px">
          <li>${icon('check')}Sonuç ayrı bir yama katmanıdır; orijinal katman değişmez</li>
          <li>${icon('check')}Kaynağa benzerlik, piksel artırma ve iyileştirme gücü ayarlanabilir</li>
          <li>${icon('shield')}FaceFusion'ın içerik güvenlik denetimi açıktır</li>
        </ul>
        <div class="pai-src"><img src="${IMG}/art-portrait_b.webp" alt="Kaynak yüz olarak kullanılan üretilmiş portre" width="72" height="72" loading="lazy"><span><strong>Kaynak yüz</strong><small>Bu da Photo AI ile üretildi; gerçek bir kişi değil.</small></span></div>
      </header>
      <div class="ba card" data-ba data-reveal style="--d:100ms">
        <img src="${IMG}/swap-before.webp" alt="Yüz değiştirmeden önce: kızıl saçlı, hardal kazaklı üretilmiş portre" width="900" height="900" loading="lazy" decoding="async">
        <div class="ba-after"><img src="${IMG}/swap-after.webp" alt="Yüz değiştirdikten sonra: aynı portrede farklı bir yüz" width="900" height="900" loading="lazy" decoding="async"></div>
        <span class="ba-tag ba-l mono">Önce</span><span class="ba-tag ba-r mono">Sonra</span>
        <input type="range" min="0" max="100" value="50" aria-label="Önce ve sonra arasında karşılaştırma sürgüsü">
        <div class="ba-handle" aria-hidden="true"><span>${icon('arrowLeft')}${icon('arrowRight')}</span></div>
      </div>
    </div>
  </div>
</section>

<section class="section" id="model-yoneticisi" style="padding-top:0">
  <div class="container">
    <header class="section-head" data-reveal>
      <p class="eyebrow mono"><span>05</span> Model Yöneticisi</p>
      <h2 class="h-lg">Modellerin, <span class="grad">tek bir yerde.</span></h2>
      <p class="lead" style="margin-top:18px">Masaüstündeki ikinci kısayol. Hiçbir model bu depoda ya da kurulum dosyasında yok: her şey resmi kaynağından indirilir, istersen kendi modelini getirirsin.</p>
    </header>
    <div class="tabs" role="tablist" aria-label="Model Yöneticisi sekmeleri" data-reveal>
      ${mmTabs.map(([id, label], i) => `<button class="tab" role="tab" id="t-mm-${id}" aria-controls="p-mm-${id}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''}>${label}</button>`).join('')}
    </div>
    ${mmTabs.map(([id, label, text], i) => `
    <div class="tab-panel" role="tabpanel" id="p-mm-${id}" aria-labelledby="t-mm-${id}"${i ? ' hidden' : ''}>
      <div class="mm-panel">
        <p class="mm-caption">${icon('check')}<span><strong>${label}.</strong> ${text}</span></p>
        <div class="window"><div class="window-bar"><span></span><span></span><span></span><p class="mono">PhotoAI Model Yöneticisi — ${label}</p></div><img src="${IMG}/mm-${id}.webp" alt="Model Yöneticisi, ${esc(label)} sekmesi" width="1200" height="831" loading="lazy" decoding="async"></div>
      </div>
    </div>`).join('')}
  </div>
</section>

<section class="section" id="kurulum" style="padding-top:0">
  <div class="container">
    <header class="section-head" data-reveal>
      <p class="eyebrow mono"><span>06</span> Kurulum</p>
      <h2 class="h-lg">Tek dosya indir, <span class="grad">gerisini sihirbaz halletsin.</span></h2>
    </header>
    <div class="install">
      <div data-reveal>
        <ol>
          <li><a href="${p.setupUrl}" data-pai-setup rel="nofollow"><strong data-pai-file>${p.setupName}</strong></a> dosyasını indir ve çalıştır. Yönetici izni gerekmez.</li>
          <li>Konumu seç: modeller büyük olduğundan başka bir diske de kurabilirsin.</li>
          <li><strong>Tam kurulum</strong> her şeyi seçer; istemediğin bileşenin işaretini kaldır.</li>
          <li><strong>Kur</strong> dediğinde seçilenler resmi kaynaklarından iner; hız, kalan süre ve günlük ayrı bir pencerede görünür. <strong>Durdur / Devam et</strong> her an elinde; kapatırsan kaldığı yerden sürer.</li>
          <li>Masaüstünde iki kısayol: <strong>Photo AI</strong> ve <strong>PhotoAI Model Yöneticisi</strong>.</li>
        </ol>
        <p class="note">${icon('refresh')}<span>Kaldırırken indirilen motorlar silinir; modellerin ve ayarların için kaldırıcı ayrıca sorar.</span></p>
      </div>
      <div class="wizard" data-wizard data-reveal style="--d:100ms">
        <div class="wizard-frame">
          ${wizard.map(([id, label], i) => `<img src="${IMG}/wiz-${id}.webp" alt="Kurulum sihirbazı: ${label} sayfası" width="748" height="574" loading="lazy" decoding="async"${i ? '' : ' class="is-on"'}>`).join('')}
        </div>
        <div class="wizard-dots" aria-label="Sihirbaz sayfaları">
          ${wizard.map(([, label], i) => `<button type="button" aria-pressed="${i === 0}" aria-label="${label} sayfası"><span>${String(i + 1).padStart(2, '0')}</span>${label}</button>`).join('')}
        </div>
      </div>
    </div>

    <div class="comp card" data-reveal>
      <table>
        <thead><tr><th>Bileşen</th><th>İndirme</th><th>Kaynak</th></tr></thead>
        <tbody>
          ${components.map(([n, s, src, url]) => `<tr><td>${n}</td><td class="mono">${s}</td><td><a href="${url}" target="_blank" rel="noopener">${src}${icon('arrowUpRight')}</a></td></tr>`).join('')}
        </tbody>
      </table>
      <p class="comp-note">${icon('shield')}<span>Hugging Face dosyaları SHA-256 ile, Node.js <code>SHASUMS256.txt</code> ile, FaceFusion modelleri FaceFusion'ın kendi hash denetimiyle doğrulanır. Tam kurulum yaklaşık 12 GB indirir ve ~21 GB yer kaplar.</span></p>
    </div>

    <div class="req-grid" data-reveal>
      <div>${icon('windows')}<strong>Windows 10 · 11</strong><span>64-bit</span></div>
      <div>${icon('cpu')}<strong>NVIDIA RTX</strong><span>8 GB VRAM önerilir</span></div>
      <div>${icon('hardDrive')}<strong>~21 GB</strong><span>tam kurulum için boş alan</span></div>
      <div>${icon('globe')}<strong>İnternet</strong><span>yalnızca kurulumda ve çeviride</span></div>
    </div>

    <div class="checksum" data-reveal>
      ${icon('shield')}<span>SHA-256 (<span data-pai-file>${p.setupName}</span>):</span>
      <code data-pai-sha>${p.setupSha256}</code>
      <button class="copy" type="button">Kopyala</button>
      <a class="link-arrow" href="${p.sumsUrl}" rel="nofollow">SHA256SUMS.txt ${icon('arrowUpRight')}</a>
    </div>

    <details class="src-build" data-reveal>
      <summary>${icon('code')}Kaynak koddan derlemek ister misin?${icon('chevronDown')}</summary>
      <div>
        <p>Gerekenler: Windows 10/11, Python 3.11+, Node.js 20+ ve Inno Setup 6.6+.</p>
        <div class="cmd"><code>git clone https://github.com/${p.repo}.git</code><button class="copy" type="button">Kopyala</button></div>
        <div class="cmd"><code>packaging\\build_release.bat</code><button class="copy" type="button">Kopyala</button></div>
        <div class="cmd"><code>python -m manager --cli setup --root D:\\PhotoAI</code><button class="copy" type="button">Kopyala</button></div>
      </div>
    </details>
  </div>
</section>

<section class="section" id="kisayollar" style="padding-top:0">
  <div class="container">
    <header class="section-head" data-reveal>
      <p class="eyebrow mono"><span>07</span> Kısayollar</p>
      <h2 class="h-lg">Elin <span class="grad">klavyede kalsın.</span></h2>
    </header>
    <div class="keys">
      ${keys.map(([k, t], i) => `<div class="key-row" data-reveal style="--d:${(i % 4) * 50}ms"><span class="kbds">${k.map((x) => `<kbd>${x}</kbd>`).join('<i>+</i>')}</span><span>${t}</span></div>`).join('')}
    </div>
  </div>
</section>

<section class="section" id="gizlilik" style="padding-top:0">
  <div class="container">
    <div class="callouts">
      <div class="callout card" data-reveal>
        <h3>${icon('lock')} Gizlilik</h3>
        <p>Hesap yok, telemetri yok. Görsellerin, projelerin ve ayarların yalnızca bilgisayarında durur. İnternete yalnızca kurulum ve güncellemelerde, istem çevirisinde ve kendi anahtarınla Gemini'yi seçersen çıkılır. API anahtarı yerel sunucuda kalır, tarayıcıya geri gönderilmez.</p>
      </div>
      <div class="callout card warn" data-reveal style="--d:80ms">
        <h3>${icon('shield')} Sorumlu kullanım</h3>
        <ul>
          <li>Yüz değiştirmede yalnızca <strong>kendi fotoğraflarını</strong> ya da izni olan kişilerin yüzlerini kullan.</li>
          <li>FaceFusion'ın içerik güvenlik filtresi açıktır; uygunsuz içerikte işlem yapılmaz.</li>
          <li>Modeller kendi lisanslarıyla gelir; ticari kullanımdan önce model kartına bak.</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="section" id="sss" style="padding-top:0">
  <div class="container">
    <header class="section-head" data-reveal>
      <p class="eyebrow mono"><span>08</span> Sık sorulanlar</p>
      <h2 class="h-lg">Aklına takılanlar.</h2>
    </header>
    <div class="faq">
      ${[
        ['Photo AI ücretsiz mi?', '<p>Evet. Photo AI\'ın kendi kodu MIT lisanslıdır ve tamamen açık kaynaktır. Yerel üretim için hiçbir ücret ya da hesap gerekmez. Yalnızca isteğe bağlı Gemini motorunu kendi Google anahtarınla kullanırsan Google ücretlendirir.</p>'],
        ['Hangi ekran kartı gerekli?', '<p>Yerel üretim ve yüz değiştirme için NVIDIA ekran kartı gerekir; 8 GB VRAM rahat çalışır. Daha zayıf kartlarda daha küçük boyut ya da hızlı profiller seçilebilir. Elle düzenleme ve Gemini motoru ekran kartı istemez.</p>'],
        ['Neden kurulum dosyası bu kadar küçük?', '<p>Modeller ve motorlar kurulum dosyasında değil; seçtiğin bileşenler kurulumun sonunda resmi kaynaklarından (GitHub, Hugging Face, nodejs.org…) indirilir ve doğrulanır. Böylece hem lisanslara uyulur hem de her zaman doğru dosya gelir.</p>'],
        ['Kendi modelimi ya da LoRA\'mı kullanabilir miyim?', '<p>Evet. Model Yöneticisi\'nin <strong>İçe aktar</strong> sekmesine sürükle-bırak: dosyanın türü (SDXL modeli, LoRA, embedding, VAE, FLUX, FaceFusion ONNX) içinden okunur ve doğru klasöre kopyalanır ya da taşınır. SD 1.5 gibi uyumsuz dosyalar ayrılır.</p>'],
        ['Kurulum yarıda kalırsa ne olur?', '<p>Sorun değil. Kurulum penceresindeki <strong>Durdur</strong> ile ara verebilir, pencereyi kapatabilirsin. Photo AI\'ı açtığında yarım kalan kurulumu sürdürmeyi önerir; inen dosyalar baştan inmez, kaldığı yerden devam eder.</p>'],
        ['Türkçe istem neden bazen yanlış sonuç veriyor?', '<p>Model İngilizce eğitildiği için Türkçe istem önce çevrilir. Çeviri servisine ulaşılamazsa istem olduğu gibi gönderilir ve sonuç istemle uyuşmayabilir. Böyle bir durumda <strong>EN</strong> moduna geçip İngilizce yazmak en garantili yoldur.</p>'],
        ['Windows SmartScreen uyarı veriyor, güvenli mi?', '<p>Kurulum dosyası henüz kod imzalı değil, bu yüzden SmartScreen <em>tanınmayan uygulama</em> uyarısı gösterebilir: <strong>Ek bilgi → Yine de çalıştır</strong>. Dosyanın SHA-256 değerini yukarıdaki değerle ya da sürümdeki <code>SHA256SUMS.txt</code> ile karşılaştırabilirsin.</p>'],
        ['Claude ya da başka bir yapay zekâ asistanıyla kullanabilir miyim?', '<p>Evet. Photo AI\'ın arka ucu bir MCP sunucusu olarak da çalışır: <code>generate_layer</code>, <code>edit_layer</code>, <code>segment_object</code>, <code>remove_background</code>, <code>decompose_layers</code>, <code>get_usage</code>. Kurulum adımları depodaki README\'de.</p>'],
      ].map(([q, a]) => `<details data-reveal><summary>${q}${icon('chevronDown')}</summary><div class="faq-body">${a}</div></details>`).join('')}
    </div>
  </div>
</section>

<section class="section" style="padding-top:0">
  <div class="container">
    <div class="cta-final pai-cta card" data-reveal>
      <div class="pai-cta-art" aria-hidden="true">${marquee.slice(0, 4).map((n) => `<img src="${IMG}/art-${n}.webp" alt="" width="160" height="160" loading="lazy">`).join('')}</div>
      <img src="${IMG}/photoai.svg" alt="" width="64" height="64" style="margin:0 auto 24px;filter:drop-shadow(0 10px 30px rgba(139,124,255,.5))">
      <h2 class="h-xl">Hayal et, <span class="grad">katman katman.</span></h2>
      <p class="lead">Ücretsiz, açık kaynak ve tamamen senin bilgisayarında. <span data-pai-version>v${p.version}</span> · <span data-pai-date>${new Date(p.publishedAt + 'T12:00:00Z').toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}</span></p>
      <div class="dl-group">
        <a class="btn btn-primary btn-lg magnetic" href="${p.setupUrl}" data-pai-setup rel="nofollow">${icon('download')}<span class="btn-sub">Windows için indir<small><span data-pai-size>${size}</span> · .exe</small></span></a>
        <a class="btn btn-ghost btn-lg" href="${p.repoUrl}" target="_blank" rel="noopener">${icon('star')}<span>GitHub'da yıldızla</span></a>
      </div>
    </div>
  </div>
</section>
</div>`;

  return {
    path: '/photoai/',
    title: 'Photo AI — Yerel Yapay Zekâ Fotoğraf Stüdyosu (Windows) | Selim Talha Çağlar',
    ogTitle: 'Photo AI — katmanlı yapay zekâ fotoğraf stüdyosu',
    description: 'Photo AI: Windows için ücretsiz, açık kaynak, katmanlı yapay zekâ fotoğraf düzenleyici. Kendi ekran kartında SDXL (Fooocus) ile görsel üretimi, FaceFusion ile yüz değiştirme, arka plan kaldırma, LoRA, galeri ve Model Yöneticisi.',
    keywords: ['Photo AI', 'yapay zekâ fotoğraf', 'SDXL', 'Fooocus', 'FaceFusion', 'yüz değiştirme', 'yerel yapay zekâ', 'görsel üretme', 'Windows', 'açık kaynak', 'Selim Talha Çağlar'],
    image: `${IMG}/generate.jpg`,
    active: 'photoai',
    bodyClass: 'page-fidm page-pai',
    priority: '0.9',
    body,
    jsonld: [
      {
        '@type': 'SoftwareApplication',
        '@id': site.url + '/photoai/#app',
        name: 'Photo AI',
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'Windows 10, Windows 11',
        softwareVersion: p.version,
        datePublished: p.publishedAt,
        fileSize: size,
        downloadUrl: p.setupUrl,
        installUrl: p.releasesUrl,
        url: site.url + '/photoai/',
        sameAs: p.repoUrl,
        license: 'https://opensource.org/licenses/MIT',
        inLanguage: 'tr',
        image: site.url + `${IMG}/generate.jpg`,
        screenshot: ['generate', 'edit', 'faceswap', 'gallery'].map((n) => `${site.url}${IMG}/${n}.jpg`),
        description: 'Windows için ücretsiz ve açık kaynak, katmanlı yapay zekâ fotoğraf düzenleyici: yerel SDXL üretimi, yüz değiştirme, arka plan kaldırma ve Model Yöneticisi.',
        featureList: features.map((f) => f[1]),
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' },
        author: { '@id': site.url + '/#person' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: site.url + '/' },
          { '@type': 'ListItem', position: 2, name: 'Photo AI', item: site.url + '/photoai/' },
        ],
      },
    ],
  };
};
