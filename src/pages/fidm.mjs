// FIDM — tanıtım ve indirme sayfası
import { icon } from '../icons.mjs';
import { esc } from '../layout.mjs';

const features = [
  ['zap', 'Hızlı indirme', 'Dosya başına 32 bağlantıya kadar, duraklat / devam et, otomatik yeniden deneme ve bütünlük kontrolü.', true],
  ['puzzle', 'Tarayıcı eklentisi', 'Videoların üstünde <em>FIDM ile indir</em> düğmesi, sağ tık menüsü ve isteğe bağlı olarak tarayıcı indirmelerini devralma.'],
  ['play', 'YouTube', 'Gerçek kalite listesi (4K, 1440p, 1080p … yalnızca ses); görüntü ve ses tek bir MP4 olarak birleştirilir.'],
  ['film', 'HLS ve DASH akışları', 'Akışın sunduğu kaliteler birebir (ör. 2160p, 1080p, 816p, 720p), yaklaşık boyutlarıyla.'],
  ['calendar', 'Zamanlayıcı', 'Bir kuyruğu seçtiğin hafta günlerinde, belirlediğin saatlerde başlat ve durdur.'],
  ['gauge', 'Hız sınırı', 'Tüm indirmeler için tek bir toplam sınır; indirmeler sürerken bile değiştirilebilir.'],
  ['folders', 'Düzenli', 'Kuyruklar, öncelikler, kategoriler (Video, Müzik, Programlar …), geçmişli gösterge paneli, disk alanı kartı.', true],
  ['moon', 'Arka planda çalışır', 'Pencereyi kapatınca FIDM bildirim alanında bekler; istersen Windows ile başlar.'],
  ['globe', 'Türkçe ve İngilizce', 'Uygulama ve eklenti iki dilde; Seçenekler → Arayüz → Dil.'],
  ['lock', 'Gizlilik önce', 'Hesap yok, telemetri yok, açık ağ portu yok. İndirmeler dışında bilgisayarından hiçbir şey çıkmaz.'],
];

const shows = [
  {
    img: 'extension-menu.png', w: 696, h: 400, tag: 'Tarayıcı eklentisi', title: 'Videonun üstünde, tek tık.',
    text: 'Fareyi bir videonun üzerine getir, <strong>FIDM ile indir</strong> düğmesine tıkla ve kaliteyi seç. 2160p\'den 144p\'ye ve yalnızca sese kadar, her seçenek boyutuyla listelenir.',
    ticks: ['Chrome, Brave, Edge ve Firefox', 'Sağ tık → <em>FIDM ile indir</em>', 'Tarayıcı indirmelerini otomatik devralma (isteğe bağlı)'],
  },
  {
    img: 'add-youtube.png', w: 600, h: 438, tag: 'YouTube & akışlar', title: 'Kaynağın sunduğu gerçek kaliteler.',
    text: 'YouTube, <code>.m3u8</code> ve <code>.mpd</code> adresleri bir <strong>Kalite</strong> listesi alır. Hiçbir şey uydurulmaz ya da büyütülmez: boyutlar, gerçek segmentler sunucuya sorularak ölçülür.',
    ticks: ['H.264 öncelikli: her yerde oynar', 'FFmpeg ile yeniden kodlamadan birleştirme', 'yt-dlp, Seçenekler\'den tek tıkla güncellenir'],
  },
  {
    img: 'scheduler.png', w: 1440, h: 880, tag: 'Zamanlayıcı', title: 'Gece 02:00\'de başlasın, 07:30\'da dursun.',
    text: 'Bir kuyruk, başlangıç saati, isteğe bağlı bitiş saati ve hafta günlerini seç. FIDM o saatte çalışıyor olmalı — bildirim alanında sessizce bekleyebilir.',
    ticks: ['Kuyruk ve öncelik yönetimi', 'Eşzamanlı indirme sayısı', 'Çalışırken değişen hız sınırı'],
  },
  {
    img: 'dashboard.png', w: 1440, h: 880, tag: 'Gösterge paneli', title: 'Ne indirdin, ne kadar hızlı?',
    text: 'Hız grafiği, geçmiş, toplamlar ve disk alanı tek ekranda. Kategoriler indirilen dosyaları kendiliğinden düzenler.',
    ticks: ['Canlı hız grafiği', 'İndirme geçmişi ve toplamlar', 'Disk alanı kartı'],
  },
];

export default ({ site, fidm }) => {
  const setupMb = fidm.mb(fidm.setupSize);
  const body = `
<div class="fidm">
<section class="fidm-hero">
  <div class="container">
    <div class="fidm-logo" data-reveal><img src="/img/fidm/fidm.svg" alt="FIDM logosu" width="112" height="112"></div>
    <h1 class="fidm-title" data-reveal style="--d:60ms">FIDM</h1>
    <p class="fidm-sub" data-reveal style="--d:120ms">Windows için ücretsiz ve açık kaynak <span class="grad">indirme yöneticisi.</span></p>
    <p class="lead" data-reveal style="--d:180ms">Çok bağlantılı hızlı indirme, Chrome · Brave · Edge · Firefox eklentisi, YouTube ve HLS/DASH videoları kaynağın gerçekten sunduğu kalitelerde (4K'ya kadar), zamanlayıcı ve hız sınırı.</p>
    <div class="fidm-badges" data-reveal style="--d:240ms">
      <span class="badge badge-live"><span class="status-dot"></span><span data-fidm-version>${fidm.display}</span></span>
      <span class="badge">${icon('windows')}Windows 10 · 11 (64-bit)</span>
      <span class="badge">${icon('code')}Python · PySide6</span>
      <span class="badge">${icon('shield')}MIT Lisansı</span>
    </div>
    <div class="dl-group" data-reveal style="--d:300ms">
      <a class="btn btn-primary btn-lg magnetic" href="${fidm.setupUrl}" data-fidm-setup rel="nofollow">
        ${icon('download')}<span class="btn-sub">FIDM'i indir (.exe)<small><span data-fidm-file>${fidm.setupName}</span> · <span data-fidm-size>${setupMb}</span></small></span>
      </a>
      <a class="btn btn-ghost btn-lg magnetic" href="${fidm.repoUrl}" target="_blank" rel="noopener">
        ${icon('github')}<span>GitHub'da incele</span><span class="gh-stars mono" data-fidm-stars>${fidm.stars ?? ''}</span>
      </a>
    </div>
    <div class="dl-alt" data-reveal style="--d:360ms">
      <a href="${fidm.zipUrl}" rel="nofollow">${icon('package')}Taşınabilir .zip (${fidm.mb(fidm.zipSize)})</a>
      <a href="${fidm.batUrl}" rel="nofollow">${icon('terminal')}Install-FIDM.bat</a>
      <a href="${fidm.releasesUrl}" target="_blank" rel="noopener">${icon('list')}Tüm sürümler</a>
    </div>
    <div class="fidm-shot">
      <div class="window">
        <div class="window-bar"><span></span><span></span><span></span><p class="mono">FIDM — Tüm İndirmeler</p></div>
        <img src="/img/fidm/downloads.png" alt="FIDM ana ekranı: 4K video ve dosyalar aynı anda iniyor" width="1440" height="880" fetchpriority="high">
      </div>
      <div class="shot-glow" aria-hidden="true"></div>
    </div>
    <div class="stats-band" data-reveal>
      <div><strong>32</strong><span>dosya başına bağlantı</span></div>
      <div><strong>4K</strong><span>YouTube & akış videoları</span></div>
      <div><strong>4</strong><span>tarayıcı desteği</span></div>
      <div><strong>0</strong><span>telemetri, hesap, açık port</span></div>
    </div>
  </div>
</section>

<section class="section" id="ozellikler">
  <div class="container">
    <header class="section-head" data-reveal>
      <p class="eyebrow mono"><span>01</span> Özellikler</p>
      <h2 class="h-lg">İhtiyacın olan her şey, <span class="grad">fazlası değil.</span></h2>
    </header>
    <div class="feat-grid">
      ${features.map(([i, h, p, wide], k) => `<article class="feat card${wide ? ' feat-wide' : ''}" data-reveal style="--d:${(k % 3) * 70}ms"><h3><span class="pillar-icon">${icon(i)}</span>${h}</h3><p>${p}</p></article>`).join('')}
    </div>
  </div>
</section>

<section class="section" id="yakindan" style="padding-top:0">
  <div class="container">
    <header class="section-head" data-reveal>
      <p class="eyebrow mono"><span>02</span> Yakından bakış</p>
      <h2 class="h-lg">Karanlık, hızlı ve <span class="grad">sade bir arayüz.</span></h2>
    </header>
    ${shows.map((s, k) => `
    <div class="show-row${k % 2 ? ' flip' : ''}">
      <div class="show-copy" data-reveal>
        <p class="num-tag">${String(k + 1).padStart(2, '0')} · ${s.tag}</p>
        <h3 class="h-md">${s.title}</h3>
        <p>${s.text}</p>
        <ul class="ticks">${s.ticks.map((t) => `<li>${icon('check')}${t}</li>`).join('')}</ul>
      </div>
      <div class="show-media" data-reveal style="--d:120ms">
        <div class="window" style="max-width:${s.w}px;margin-inline:auto"><div class="window-bar"><span></span><span></span><span></span></div><img src="/img/fidm/${s.img}" alt="${esc(s.tag)} ekran görüntüsü" width="${s.w}" height="${s.h}" loading="lazy" decoding="async"></div>
      </div>
    </div>`).join('')}
  </div>
</section>

<section class="section" id="nasil-calisir" style="padding-top:0">
  <div class="container">
    <header class="section-head" data-reveal>
      <p class="eyebrow mono"><span>03</span> Kaputun altı</p>
      <h2 class="h-lg">Bir dosya <span class="grad">nasıl parçalanır?</span></h2>
      <p class="lead" style="margin-top:18px">Dosya tek parça olarak başlar; her yeni bağlantı, bitmemiş en büyük parçanın ikinci yarısını devralır (512 KiB'a kadar). Böylece hızlı bağlantılar yavaş olanlara yardım eder. Aşağıdaki canlı simülasyon bunu gösteriyor.</p>
    </header>
    <div class="engine card" data-engine data-reveal>
      <div class="engine-bar" aria-label="Parçalı indirme simülasyonu"></div>
      <div class="engine-meta"><span>İlerleme <strong data-e="pct">0%</strong></span><span>Hız <strong data-e="speed">0 MB/s</strong></span><span>Aktif bağlantı <strong data-e="conns">1</strong></span></div>
      <div class="engine-log" aria-hidden="true"></div>
    </div>
    <ol class="steps">
      <li data-reveal><h4>Yokla</h4><p><code>Range: bytes=0-0</code> isteği; <code>206</code> yanıtı kesin boyutu ve aralık desteğini kanıtlar.</p></li>
      <li data-reveal style="--d:70ms"><h4>Adlandır</h4><p><code>Content-Disposition</code> ve MIME türüyle ad iyileştirilir; senin yazdığın ad asla değişmez.</p></li>
      <li data-reveal style="--d:140ms"><h4>Aktar</h4><p>Her yanıt doğrulanır; <code>If-Range</code> sayesinde değişmiş bir dosya eski veriyle karışamaz.</p></li>
      <li data-reveal style="--d:210ms"><h4>Sunucuya saygı</h4><p><code>429</code>/<code>503</code> gelirse o sunucunun bağlantı bütçesi düşürülür, indirme sürer.</p></li>
      <li data-reveal><h4>Duraklat / devam</h4><p>İlerleme her 2 saniyede kaydedilir; devamda boyut ve ETag eşleşmezse sıfırdan başlar.</p></li>
      <li data-reveal style="--d:70ms"><h4>Hatalar</h4><p>Ağ hataları ve 5xx üstel bekleme ile 5 kez denenir; 401/403/404 anında okunur bir mesajla biter.</p></li>
      <li data-reveal style="--d:140ms"><h4>Bitir</h4><p>Diskteki boyut beklenenle eşleşmeli; ad doluysa <code>ad (1).ext</code> kullanılır, üzerine yazılmaz.</p></li>
      <li data-reveal style="--d:210ms"><h4>Birleştir</h4><p>Akışlarda görüntü ve ses FFmpeg ile yeniden kodlanmadan tek MP4'e birleşir.</p></li>
    </ol>
  </div>
</section>

<section class="section" id="kurulum" style="padding-top:0">
  <div class="container">
    <header class="section-head" data-reveal>
      <p class="eyebrow mono"><span>04</span> Kurulum</p>
      <h2 class="h-lg">Üç yol — <span class="grad">birini seç.</span></h2>
    </header>
    <div class="tabs" role="tablist" aria-label="Kurulum yöntemi" data-reveal>
      <button class="tab" role="tab" id="t-setup" aria-controls="p-setup" aria-selected="true">Kurulum sihirbazı</button>
      <button class="tab" role="tab" id="t-bat" aria-controls="p-bat" aria-selected="false" tabindex="-1">.bat ile kurulum</button>
      <button class="tab" role="tab" id="t-src" aria-controls="p-src" aria-selected="false" tabindex="-1">Kaynak koddan</button>
    </div>

    <div class="tab-panel" role="tabpanel" id="p-setup" aria-labelledby="t-setup">
      <div class="install">
        <div>
          <ol>
            <li><a href="${fidm.setupUrl}" data-fidm-setup rel="nofollow"><strong data-fidm-file>${fidm.setupName}</strong></a> dosyasını indir ve çalıştır.</li>
            <li><strong>Tüm kullanıcılar için</strong> (Program Files, yönetici izni ister) ya da <strong>yalnızca benim için</strong> (yönetici izni gerekmez) seç.</li>
            <li>MIT lisansını kabul et, klasörü seç ve ekstraları işaretle: masaüstü kısayolu, tarayıcı bağlantısı, Windows ile başlatma.</li>
            <li><strong>Kur</strong>'a, ardından <strong>Bitir</strong>'e tıkla — FIDM açılır.</li>
          </ol>
          <div class="row-btns" style="margin-top:26px"><a class="btn btn-primary magnetic" href="${fidm.setupUrl}" data-fidm-setup rel="nofollow">${icon('download')}<span>Setup .exe indir</span></a></div>
          <p class="note">${icon('refresh')}<span>Kaldırmak için: <strong>Ayarlar → Uygulamalar → FIDM</strong>. Ayarların ve indirme listen <code>%APPDATA%\\FIDM</code> içinde kalır.</span></p>
        </div>
        <div class="install-media">
          <img src="/img/fidm/setup-welcome.png" alt="FIDM kurulum sihirbazı karşılama sayfası" loading="lazy" decoding="async">
          <img src="/img/fidm/setup-tasks.png" alt="Kurulum sihirbazı: masaüstü kısayolu, tarayıcı bağlantısı, Windows ile başlat" loading="lazy" decoding="async">
        </div>
      </div>
    </div>

    <div class="tab-panel" role="tabpanel" id="p-bat" aria-labelledby="t-bat" hidden>
      <div class="install">
        <div>
          <ol>
            <li><strong>Yalnızca .bat:</strong> <a href="${fidm.batUrl}" rel="nofollow"><strong>Install-FIDM.bat</strong></a> dosyasını indirip çift tıkla. Son sürümün zip'ini GitHub'dan indirir, <code>SHA256SUMS.txt</code> ile doğrular ve kurar.</li>
            <li><strong>Ya da zip:</strong> <a href="${fidm.zipUrl}" rel="nofollow"><strong>FIDM-Portable.zip</strong></a>'i aç ve içindeki <code>Install-FIDM.bat</code>'ı çalıştır. Hiçbir şey indirilmez.</li>
            <li>Kısayollar oluşturulur, FIDM <strong>Ayarlar → Uygulamalar</strong>'a eklenir ve Chrome, Brave, Edge, Firefox'a bağlanır.</li>
          </ol>
          <p class="note">${icon('package')}<span>Kurmadan çalıştırmak da mümkün: zip'i aç ve <code>FIDM\\FIDM.exe</code>'yi başlat.</span></p>
        </div>
        <div>
          <div class="cmd"><code>Install-FIDM.bat            # Program Files (yönetici izni)</code><button class="copy" type="button" data-copy="Install-FIDM.bat">Kopyala</button></div>
          <div class="cmd"><code>Install-FIDM.bat /user      # yönetici izni olmadan</code><button class="copy" type="button" data-copy="Install-FIDM.bat /user">Kopyala</button></div>
          <div class="cmd"><code>Install-FIDM.bat /nostart   # sonunda FIDM'i açma</code><button class="copy" type="button" data-copy="Install-FIDM.bat /nostart">Kopyala</button></div>
        </div>
      </div>
    </div>

    <div class="tab-panel" role="tabpanel" id="p-src" aria-labelledby="t-src" hidden>
      <div class="install">
        <div>
          <ol>
            <li>Windows 10/11 ve <a href="https://www.python.org/downloads/" target="_blank" rel="noopener"><strong>Python 3.11+</strong></a> gerekir (<em>Add python.exe to PATH</em> işaretli olsun).</li>
            <li>Depoyu klonla ve <code>FIDM.bat</code>'ı çalıştır: Python paketlerini (PySide6, httpx, yt-dlp) ilk seferde kendisi kurar ve FIDM'i konsol penceresi olmadan açar.</li>
            <li>Testler internet gerektirmez: <code>python -m pytest</code>.</li>
          </ol>
        </div>
        <div>
          <div class="cmd"><code>git clone https://github.com/${fidm.repo}.git</code><button class="copy" type="button">Kopyala</button></div>
          <div class="cmd"><code>cd FIDM</code><button class="copy" type="button">Kopyala</button></div>
          <div class="cmd"><code>.\\FIDM.bat</code><button class="copy" type="button">Kopyala</button></div>
          <div class="cmd"><code>python -m desktop.main</code><button class="copy" type="button">Kopyala</button></div>
        </div>
      </div>
    </div>

    <div class="checksum" data-reveal>
      ${icon('shield')}<span>SHA-256 (<span data-fidm-file>${fidm.setupName}</span>):</span>
      <code data-fidm-sha>${fidm.setupSha256}</code>
      <button class="copy" type="button">Kopyala</button>
      <a class="link-arrow" href="${fidm.sumsUrl}" rel="nofollow">SHA256SUMS.txt ${icon('arrowUpRight')}</a>
    </div>
    <p class="install"><span class="note" style="width:100%;margin-top:14px">${icon('film')}<span>YouTube'da 1080p ve üstü ile çoğu akış için <strong>FFmpeg</strong> da kur: <code>winget install Gyan.FFmpeg</code> — FIDM onu kendiliğinden bulur (Seçenekler → Gelişmiş).</span></span></p>
  </div>
</section>

<section class="section" id="eklenti" style="padding-top:0">
  <div class="container">
    <header class="section-head" data-reveal>
      <p class="eyebrow mono"><span>05</span> Tarayıcı eklentisi</p>
      <h2 class="h-lg">Eklentiyi <span class="grad">bir dakikada</span> bağla.</h2>
      <p class="lead" style="margin-top:18px">Eklenti henüz mağazalarda değil; FIDM'in klasöründen yüklenir. FIDM'deki <strong>Tarayıcı</strong> sayfasında gereken yolları kopyalayan düğmeler var.</p>
    </header>
    <div class="tabs" role="tablist" aria-label="Tarayıcı" data-reveal>
      <button class="tab" role="tab" id="t-chr" aria-controls="p-chr" aria-selected="true">Chrome · Brave · Edge</button>
      <button class="tab" role="tab" id="t-ff" aria-controls="p-ff" aria-selected="false" tabindex="-1">Firefox</button>
    </div>
    <div class="tab-panel" role="tabpanel" id="p-chr" aria-labelledby="t-chr">
      <div class="install">
        <ol>
          <li>FIDM'de <strong>Tarayıcı</strong>'yı aç ve <strong>Kur / Onar</strong>'a tıkla (kurulum araçları bunu zaten yaptı).</li>
          <li><strong>Eklenti klasörünün yolunu kopyala</strong>'ya tıkla.</li>
          <li><code>chrome://extensions</code> (<code>brave://extensions</code>, <code>edge://extensions</code>) sayfasını aç ve <strong>Geliştirici modu</strong>'nu aç.</li>
          <li><strong>Paketlenmemiş öğe yükle</strong>'ye tıkla, yolu açılan pencerenin adres çubuğuna yapıştır, Enter'a bas ve <strong>Klasör Seç</strong>.</li>
          <li>Tarayıcıyı bir kez yeniden başlat.</li>
        </ol>
        <div class="window"><div class="window-bar"><span></span><span></span><span></span></div><img src="/img/fidm/browser.png" alt="FIDM Tarayıcı sayfası: kurulum adımları ve kopyalama düğmeleri" loading="lazy" decoding="async"></div>
      </div>
    </div>
    <div class="tab-panel" role="tabpanel" id="p-ff" aria-labelledby="t-ff" hidden>
      <div class="install">
        <ol>
          <li>FIDM'de <strong>Firefox klasörünün yolunu kopyala</strong>'ya tıkla.</li>
          <li><code>about:debugging#/runtime/this-firefox</code> adresini aç ve <strong>Geçici Eklenti Yükle…</strong>'ye tıkla.</li>
          <li>Yolu yapıştır, klasörü aç ve <code>manifest.json</code>'u seç.</li>
        </ol>
        <p class="note">${icon('refresh')}<span>Firefox bu şekilde yüklenen eklentileri kapanınca kaldırır (FIDM addons.mozilla.org'da yayınlanana kadar); yeniden başlattıktan sonra adımları tekrarla. FIDM'i güncelledikten sonra <code>chrome://extensions</code>'ta FIDM'in ↻ düğmesine bas ve açık video sayfalarını yenile.</span></p>
      </div>
    </div>
  </div>
</section>

<section class="section" id="gizlilik" style="padding-top:0">
  <div class="container">
    <div class="callouts">
      <div class="callout card" data-reveal>
        <h3>${icon('lock')} Gizlilik</h3>
        <p>Hesap yok, telemetri yok, açık ağ portu yok. YouTube çerezlerin tarayıcıda kalır. Verilerin (ayarlar, veritabanı, günlükler) yalnızca <code>%APPDATA%\\FIDM</code> klasöründe tutulur.</p>
      </div>
      <div class="callout card warn" data-reveal style="--d:80ms">
        <h3>${icon('shield')} FIDM neleri indirmez?</h3>
        <ul>
          <li><strong>DRM korumalı videolar</strong> (Netflix, Disney+, Prime Video, ücretli YouTube filmleri…). FIDM korumalı içeriğin şifresini çözmez, erişim denetimlerini aşmaz.</li>
          <li><strong>Canlı yayınlar</strong> (henüz desteklenmiyor).</li>
        </ul>
        <p style="margin-top:10px">Yalnızca indirme hakkın olan içerikleri indir ve kullandığın sitelerin koşullarına uy.</p>
      </div>
    </div>
  </div>
</section>

<section class="section" id="sss" style="padding-top:0">
  <div class="container">
    <header class="section-head" data-reveal>
      <p class="eyebrow mono"><span>06</span> Sık sorulanlar</p>
      <h2 class="h-lg">Aklına takılanlar.</h2>
    </header>
    <div class="faq">
      ${[
        ['FIDM gerçekten ücretsiz mi?', '<p>Evet. FIDM MIT lisanslı, tamamen açık kaynak bir projedir. Reklam, abonelik ya da gizli ücret yoktur; kaynak kodun tamamı GitHub\'da.</p>'],
        ['YouTube videoları inmiyor, ne yapmalıyım?', '<p>YouTube sık değişir. <strong>Seçenekler → Gelişmiş → yt-dlp\'yi güncelle</strong>: FIDM en yeni resmi yt-dlp\'yi PyPI\'dan indirir, SHA-256\'sını doğrular ve yeniden başlatınca kullanır.</p>'],
        ['FFmpeg gerekli mi?', '<p>YouTube\'da 1080p ve üstü ile görüntü ve sesi ayrı gelen çoğu akış için evet: <code>winget install Gyan.FFmpeg</code>. FIDM onu FIDM klasöründe, PATH\'te, <code>C:\\ffmpeg\\bin</code>\'de, Program Files\'ta ve WinGet\'te kendiliğinden arar. FFmpeg olmadan tek parça akışlar yine kaydedilir.</p>'],
        ['Windows SmartScreen uyarı veriyor, güvenli mi?', '<p>Kurulum dosyası henüz kod imzalı değil, bu yüzden SmartScreen <em>tanınmayan uygulama</em> uyarısı gösterebilir: <strong>Ek bilgi → Yine de çalıştır</strong>. İndirdiğin dosyanın SHA-256 değerini yukarıdaki değerle ya da sürümdeki <code>SHA256SUMS.txt</code> ile karşılaştırabilirsin.</p>'],
        ['Hangi sistemlerde çalışır?', '<p>64-bit Windows 10 ve 11. Kaynak koddan çalıştırmak için Python 3.11+ gerekir.</p>'],
        ['Verilerim nerede, nasıl kaldırırım?', '<p>Ayarlar, veritabanı ve günlükler <code>%APPDATA%\\FIDM</code> içindedir (<code>FIDM_DATA_DIR</code> ile değiştirilebilir). Kaldırmak için <strong>Ayarlar → Uygulamalar → FIDM</strong>, Başlat menüsü ya da kurulum klasöründeki <em>FIDM\'i kaldır</em> kısayolu. Kaldırıcı önce neyin silineceğini söyler; programı, ayarları, indirme listesini, logları ve tarayıcı bağlantısını iz bırakmadan siler. <strong>İndirdiğin dosyalar silinmez.</strong></p>'],
        ['FIDM nasıl güncellenir?', '<p>FIDM yeni sürümü kendisi fark eder. <strong>Yardım → Güncelleştirmeleri denetle</strong> penceresinde sürümü ve notları görürsün; <strong>Şimdi güncelleştir</strong> kurulumu GitHub\'dan indirir, SHA-256 ile doğrular, kurar ve FIDM\'i yeniden açar.</p>'],
      ].map(([q, a]) => `<details data-reveal><summary>${q}${icon('chevronDown')}</summary><div class="faq-body">${a}</div></details>`).join('')}
    </div>
  </div>
</section>

<section class="section" style="padding-top:0">
  <div class="container">
    <div class="cta-final card" data-reveal>
      <img src="/img/fidm/fidm.svg" alt="" width="64" height="64" style="margin:0 auto 24px;filter:drop-shadow(0 10px 30px rgba(157,255,60,.4))">
      <h2 class="h-xl">İndirmelerini <span class="grad">hızlandır.</span></h2>
      <p class="lead">Ücretsiz, açık kaynak ve gizliliğe saygılı. <span data-fidm-version>${fidm.display}</span> · <span data-fidm-date>${new Date(fidm.publishedAt + 'T12:00:00Z').toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}</span></p>
      <div class="dl-group">
        <a class="btn btn-primary btn-lg magnetic" href="${fidm.setupUrl}" data-fidm-setup rel="nofollow">${icon('download')}<span class="btn-sub">Windows için indir<small><span data-fidm-size>${setupMb}</span> · .exe</small></span></a>
        <a class="btn btn-ghost btn-lg" href="${fidm.repoUrl}" target="_blank" rel="noopener">${icon('star')}<span>GitHub'da yıldızla</span></a>
      </div>
    </div>
  </div>
</section>
</div>`;

  return {
    path: '/fidm/',
    title: 'FIDM — Ücretsiz İndirme Yöneticisi (Windows) | Selim Talha Çağlar',
    ogTitle: 'FIDM — Free Internet Download Manager',
    description: `FIDM: Windows için ücretsiz, açık kaynak indirme yöneticisi. Çok bağlantılı hızlı indirme, Chrome/Brave/Edge/Firefox eklentisi, 4K YouTube ve HLS/DASH video, zamanlayıcı, hız sınırı. Selim Talha Çağlar tarafından geliştirildi.`,
    keywords: ['FIDM', 'Free Internet Download Manager', 'indirme yöneticisi', 'ücretsiz indirme yöneticisi', 'download manager', 'YouTube indirme', 'Windows', 'açık kaynak', 'Selim Talha Çağlar'],
    image: '/img/fidm/downloads.png',
    active: 'fidm',
    bodyClass: 'page-fidm',
    priority: '0.9',
    body,
    jsonld: [
      {
        '@type': 'SoftwareApplication',
        '@id': site.url + '/fidm/#app',
        name: 'FIDM — Free Internet Download Manager',
        alternateName: 'FIDM',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Windows 10, Windows 11',
        softwareVersion: fidm.version,
        datePublished: fidm.publishedAt,
        fileSize: setupMb,
        downloadUrl: fidm.setupUrl,
        installUrl: fidm.releasesUrl,
        url: site.url + '/fidm/',
        sameAs: fidm.repoUrl,
        license: 'https://opensource.org/licenses/MIT',
        inLanguage: ['tr', 'en'],
        image: site.url + '/img/fidm/downloads.png',
        screenshot: ['downloads', 'extension-menu', 'add-youtube', 'scheduler', 'dashboard'].map((n) => `${site.url}/img/fidm/${n}.png`),
        description: 'Windows için ücretsiz ve açık kaynak indirme yöneticisi: çok bağlantılı indirme, tarayıcı eklentisi, YouTube ve HLS/DASH video, zamanlayıcı ve hız sınırı.',
        featureList: features.map((f) => f[1]),
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' },
        author: { '@id': site.url + '/#person' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: site.url + '/' },
          { '@type': 'ListItem', position: 2, name: 'FIDM', item: site.url + '/fidm/' },
        ],
      },
    ],
  };
};
