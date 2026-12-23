// CopyPaste — tanıtım ve indirme sayfası (FIDM sayfasının bileşenlerini kullanır)
import { icon } from '../icons.mjs';
import { esc } from '../layout.mjs';

const features = [
  ['copy', 'Her kopyayı yakalar', 'Ctrl+C, sağ tık → Kopyala, ekran alıntısı ya da dosya: panoya giren her şey Metin, Bağlantı, Görsel, Video ve Dosya bölümlerine ayrılır.', true],
  ['refresh', 'Orijinalini geri verir', 'Eski bir öğeyi yeniden panoya koy ya da farklı kaydet. Asıl dosya silinmiş olsa bile kopyası durur.'],
  ['code', 'Altında git var', 'Geçmiş, bilgisayarındaki gerçek bir git deposunda tutulur. Çöpe attığın öğe git geçmişinden geri gelir.'],
  ['puzzle', 'Chrome eklentisi', 'Tüm geçmişini tarayıcıda canlı gösterir, tek tıkla yeniden kopyalatır. Kopyaladığını sayfa adresiyle kaydeder; sağ tıkla görsel ve video ekler.'],
  ['calendar', 'Kendini temizler', 'Varsayılan 3 gün saklar. Süreyi ve günlük temizlik saatini sen seçersin; sabitlediklerin silinmez.'],
  ['gauge', 'Boyut uyarısı', 'Depo sınırı aşınca haber verir, neyin ne kadar yer tuttuğunu gösterir ve yer açmayı önerir.'],
  ['lock', 'Yerel kalır', 'Hesap yok, telemetri yok. Eklentiyle konuşan sunucu yalnızca kendi bilgisayarından erişilebilir ve onayını ister.'],
  ['download', 'Kendini günceller', 'Yeni sürüm çıkınca haber verir; Güncelleme sekmesinden indirip kurarsın. Geçmişin ve ayarların korunur.'],
];

const themes = [
  ['neon', 'Neon Yeşil', 'Siyaha yakın zemin, neon yeşili vurgular, köşesi kesik kartlar ve ikaz şeritleri.'],
  ['yilbasi', 'Yılbaşı', 'Gece yeşili zemin, kırmızı ve altın vurgular, ışık dizisi ve karlı kart üstleri.'],
  ['sonbahar', 'Sonbahar', 'Koyu toprak tonları, turuncu ışık ve yaprak biçimli köşeler.'],
  ['koyu', 'Koyu', 'Göz yormayan, sakin koyu görünüm.'],
  ['acik', 'Açık', 'Gündüz için ferah ve net görünüm. Sistem seçeneği Windows temanı izler.'],
];

const faq = [
  ['Parolalarımı da kaydeder mi?', '<p>Parola yöneticilerinin “geçmişe alma” işaretiyle kopyaladıkları kaydedilmez. Bu işareti koymayan programlardan kopyaladığın parolalar <strong>kaydedilir</strong>; öyle anlarda yakalamayı tek tıkla duraklatabilirsin. Depo şifreli değildir, Windows hesabına erişen biri okuyabilir.</p>'],
  ['Windows SmartScreen uyarı veriyor, neden?', '<p>Kurulum dosyası kod imzalı değil. <strong>Ek bilgi → Yine de çalıştır</strong> ile devam edebilir, dosyanın SHA-256 değerini yukarıdaki değerle karşılaştırabilirsin.</p>'],
  ['Ne kadar yer kaplar?', '<p>İçerik hem dosya hem git nesnesi olarak durduğu için görsel ve videolar yaklaşık iki kat yer tutar. Otomatik temizlik ikisini de siler. 200 MB\'tan (ayarlanabilir) büyük dosyaların yalnızca konumu kaydedilir.</p>'],
  ['Nasıl güncellerim?', '<p>1.2 ve sonrasında uygulamadaki <strong>Güncelleme</strong> sekmesinden. 1.0 ya da 1.1 kuruluysa yeni kurulum dosyasını bir kez üzerine kurman yeterli; geçmişin korunur.</p>'],
  ['YouTube videolarını kaydeder mi?', '<p>Hayır. Akış videoları bağlantı olarak kaydedilir. Doğrudan dosya olarak sunulan videolar sağ tıkla eklenebilir.</p>'],
  ['Kaldırınca geçmişim silinir mi?', '<p>Hayır. Uygulamayı <strong>Ayarlar → Uygulamalar</strong>\'dan kaldırınca geçmişin <code>%APPDATA%\\CopyPaste</code> klasöründe kalır; istemiyorsan klasörü sil.</p>'],
];

export default ({ site, copypaste: cp }) => {
  const mb = cp.mb(cp.setupSize);
  const body = `
<div class="fidm cpaste">
<section class="fidm-hero">
  <div class="container">
    <div class="fidm-logo" data-reveal><img src="/img/copypaste/copypaste.svg" alt="CopyPaste logosu" width="112" height="112"></div>
    <h1 class="fidm-title" data-reveal style="--d:60ms">CopyPaste</h1>
    <p class="fidm-sub" data-reveal style="--d:120ms">Kopyaladığın her şeyin <span class="grad">geri alınabilir geçmişi.</span></p>
    <p class="lead" data-reveal style="--d:180ms">Metin, bağlantı, görsel, video ve dosyalar. Windows'ta arka planda çalışır, geçmişini kendi bilgisayarındaki bir git deposunda tutar ve Chrome eklentisiyle nereden kopyaladığını da hatırlar.</p>
    <div class="fidm-badges" data-reveal style="--d:240ms">
      <span class="badge badge-live"><span class="status-dot"></span>${cp.tag}</span>
      <span class="badge">${icon('windows')}Windows 10 · 11 (64-bit)</span>
      <span class="badge">${icon('code')}Electron · git</span>
      <span class="badge">${icon('shield')}MIT Lisansı</span>
    </div>
    <div class="dl-group" data-reveal style="--d:300ms">
      <a class="btn btn-primary btn-lg magnetic" href="${cp.setupUrl}" rel="nofollow">${icon('download')}<span class="btn-sub">CopyPaste'i indir (.exe)<small>${cp.setupName} · ${mb}</small></span></a>
      <a class="btn btn-ghost btn-lg magnetic" href="${cp.repoUrl}" target="_blank" rel="noopener">${icon('github')}<span>GitHub'da incele</span><span class="gh-stars mono">${cp.stars ?? ''}</span></a>
    </div>
    <div class="dl-alt" data-reveal style="--d:360ms">
      <a href="${cp.releasesUrl}" target="_blank" rel="noopener">${icon('list')}Tüm sürümler</a>
      <a href="${cp.extUrl}" rel="nofollow">${icon('puzzle')}Chrome eklentisini indir (.zip)</a>
    </div>
    <div class="fidm-shot">
      <div class="window">
        <div class="window-bar"><span></span><span></span><span></span><p class="mono">CopyPaste — Tümü</p></div>
        <img src="/img/copypaste/ana.webp" alt="CopyPaste ana ekranı: kopyalanan metin, bağlantı, görsel ve dosyalar gün gün kartlarda" width="1770" height="1140" fetchpriority="high">
      </div>
      <div class="shot-glow" aria-hidden="true"></div>
    </div>
  </div>
</section>

<section class="section" id="ozellikler">
  <div class="container">
    <header class="section-head" data-reveal>
      <p class="eyebrow mono"><span>01</span> Özellikler</p>
      <h2 class="h-lg">Kopyala, unut, <span class="grad">sonra geri al.</span></h2>
    </header>
    <div class="feat-grid">
      ${features.map(([i, h, p, wide], k) => `<article class="feat card${wide ? ' feat-wide' : ''}" data-reveal style="--d:${(k % 3) * 70}ms"><h3><span class="pillar-icon">${icon(i)}</span>${h}</h3><p>${p}</p></article>`).join('')}
    </div>
  </div>
</section>

<section class="section" id="temalar" style="padding-top:0">
  <div class="container">
    <header class="section-head" data-reveal>
      <p class="eyebrow mono"><span>02</span> Temalar</p>
      <h2 class="h-lg">Havana göre <span class="grad">bir görünüm.</span></h2>
    </header>
    <div class="tabs" role="tablist" aria-label="Tema" data-reveal>
      ${themes.map(([id, name], k) => `<button class="tab" role="tab" id="t-${id}" aria-controls="p-${id}" aria-selected="${k === 0}"${k ? ' tabindex="-1"' : ''}>${name}</button>`).join('')}
    </div>
    ${themes.map(([id, name, text], k) => `
    <div class="tab-panel" role="tabpanel" id="p-${id}" aria-labelledby="t-${id}"${k ? ' hidden' : ''}>
      <p class="lead cpaste-theme-text">${text}</p>
      <div class="window"><div class="window-bar"><span></span><span></span><span></span></div><img src="/img/copypaste/${id}.webp" alt="CopyPaste ${esc(name)} teması" width="1770" height="1140" loading="lazy" decoding="async"></div>
    </div>`).join('')}
  </div>
</section>

<section class="section" id="temizlik" style="padding-top:0">
  <div class="container">
    <div class="show-row">
      <div class="show-copy" data-reveal>
        <p class="num-tag">03 · Depolama ve temizlik</p>
        <h3 class="h-md">Ne kadar tutacağına sen karar ver.</h3>
        <p>Süresi dolan öğeler seçtiğin saatte, git geçmişiyle birlikte silinir. Bilgisayar o saatte kapalıysa temizlik bir sonraki açılışta yapılır.</p>
        <ul class="ticks">${['1, 3, 7, 30 gün, süresiz ya da özel süre', 'Türlere göre kullanım dökümü', 'Silmeden önce öğe sayısı ve boyut önizlemesi'].map((t) => `<li>${icon('check')}${t}</li>`).join('')}</ul>
      </div>
      <div class="show-media" data-reveal style="--d:120ms">
        <div class="window"><div class="window-bar"><span></span><span></span><span></span></div><img src="/img/copypaste/ayarlar.webp" alt="Depolama ve temizlik ayarları" width="1000" height="1132" loading="lazy" decoding="async"></div>
      </div>
    </div>
  </div>
</section>

<section class="section" id="kurulum" style="padding-top:0">
  <div class="container">
    <header class="section-head" data-reveal>
      <p class="eyebrow mono"><span>04</span> Kurulum</p>
      <h2 class="h-lg">Bir dakikada <span class="grad">hazır.</span></h2>
    </header>
    <div class="install">
      <div data-reveal>
        <h3 class="h-sm">Uygulama</h3>
        <ol>
          <li><a href="${cp.setupUrl}" rel="nofollow"><strong>${cp.setupName}</strong></a> dosyasını indir ve çalıştır. Yönetici izni gerekmez.</li>
          <li>SmartScreen uyarırsa <strong>Ek bilgi → Yine de çalıştır</strong>.</li>
          <li>Bir şey kopyala ve <strong>Ctrl+Shift+V</strong> ile geçmişini aç.</li>
        </ol>
      </div>
      <div id="eklenti" data-reveal style="--d:80ms">
        <h3 class="h-sm">Chrome eklentisi</h3>
        <ol>
          <li>CopyPaste'te <strong>Ayarlar → Bağlı eklentiler → Eklentiyi indir</strong>'e tıkla ve yeri seç. Ya da <a href="${cp.extUrl}" rel="nofollow">zip olarak indir</a> ve bir klasöre çıkar.</li>
          <li><code>chrome://extensions</code> sayfasında <strong>Geliştirici modu</strong>'nu aç, <strong>Paketlenmemiş öğe yükle</strong>'ye tıkla ve bu klasörü seç. Klasörü sonradan silme.</li>
          <li>Eklentide <strong>Bağlan</strong>'a bas, uygulamadaki onayı kabul et.</li>
        </ol>
      </div>
    </div>
    <div class="checksum" data-reveal>
      ${icon('shield')}<span>SHA-256 (${cp.setupName}):</span>
      <code>${cp.setupSha256}</code>
      <button class="copy" type="button">Kopyala</button>
      <a class="link-arrow" href="${cp.sumsUrl}" rel="nofollow">SHA256SUMS.txt ${icon('arrowUpRight')}</a>
    </div>
  </div>
</section>

<section class="section" id="sss" style="padding-top:0">
  <div class="container">
    <header class="section-head" data-reveal>
      <p class="eyebrow mono"><span>05</span> Sık sorulanlar</p>
      <h2 class="h-lg">Bilmen gerekenler.</h2>
    </header>
    <div class="faq">${faq.map(([q, a]) => `<details data-reveal><summary>${q}${icon('chevronDown')}</summary><div class="faq-body">${a}</div></details>`).join('')}</div>
  </div>
</section>
</div>`;

  return {
    path: '/copypaste/',
    title: 'CopyPaste — Kopyalama Geçmişi (Windows) | Selim Talha Çağlar',
    ogTitle: 'CopyPaste — Git destekli kopyalama geçmişi',
    description: 'CopyPaste: Windows için ücretsiz, açık kaynak kopyalama geçmişi. Metin, bağlantı, görsel, video ve dosyaları yerel bir git deposunda saklar; Chrome eklentisi, otomatik temizlik ve temalar.',
    keywords: ['CopyPaste', 'kopyalama geçmişi', 'pano yöneticisi', 'clipboard manager', 'Chrome eklentisi', 'git', 'Windows', 'açık kaynak', 'Selim Talha Çağlar'],
    image: '/img/copypaste/og.png',
    active: 'copypaste',
    bodyClass: 'page-fidm page-cpaste',
    priority: '0.9',
    body,
    jsonld: [
      {
        '@type': 'SoftwareApplication', '@id': site.url + '/copypaste/#app', name: 'CopyPaste',
        applicationCategory: 'UtilitiesApplication', operatingSystem: 'Windows 10, Windows 11',
        softwareVersion: cp.version, datePublished: cp.publishedAt, fileSize: mb,
        downloadUrl: cp.setupUrl, url: site.url + '/copypaste/', sameAs: cp.repoUrl,
        license: 'https://opensource.org/licenses/MIT', inLanguage: 'tr',
        image: site.url + '/img/copypaste/og.png',
        description: 'Windows için git destekli, yerel kopyalama geçmişi ve Chrome eklentisi.',
        featureList: features.map((f) => f[1]),
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' },
        author: { '@id': site.url + '/#person' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: site.url + '/' },
          { '@type': 'ListItem', position: 2, name: 'CopyPaste', item: site.url + '/copypaste/' },
        ],
      },
    ],
  };
};
