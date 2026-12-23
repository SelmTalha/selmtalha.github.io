// ─────────────────────────────────────────────────────────────
//  Site ayarları — isim, linkler, sosyal hesaplar buradan değişir.
// ─────────────────────────────────────────────────────────────
export default {
  url: 'https://selmtalha.github.io',
  lang: 'tr',
  locale: 'tr_TR',

  name: 'Selim Talha Çağlar',
  nameAscii: 'Selim Talha Caglar',
  shortName: 'Selim Talha',
  handle: 'SelmTalha',
  role: 'Yazılım Geliştirici',
  title: 'Selim Talha Çağlar — Yazılım Geliştirici',
  description:
    "Selim Talha Çağlar'ın kişisel sitesi. Yazılım geliştirici; açık kaynak FIDM indirme yöneticisinin geliştiricisi. Python, masaüstü uygulamalar, web, Linux ve satranç üzerine yazılar.",
  keywords: [
    'Selim Talha Çağlar', 'Selim Talha Caglar', 'Selim Talha', 'SelmTalha',
    'yazılım geliştirici', 'FIDM', 'Photo AI', 'CopyPaste', 'Free Internet Download Manager', 'Python', 'blog', 'Linux', 'satranç',
  ],
  ogImage: '/og.png',
  themeColor: '#08090b',

  github: 'SelmTalha',
  socials: [
    { id: 'github',    label: 'GitHub',    handle: '@SelmTalha',        url: 'https://github.com/SelmTalha' },
    { id: 'linkedin',  label: 'LinkedIn',  handle: 'in/selmtalha',      url: 'https://tr.linkedin.com/in/selmtalha' },
    { id: 'youtube',   label: 'YouTube',   handle: '@selimtalhacaglar', url: 'https://www.youtube.com/@selimtalhacaglar' },
    { id: 'instagram', label: 'Instagram', handle: '@selimtlh',         url: 'https://www.instagram.com/Selimtlh' },
    { id: 'chess',     label: 'Chess.com', handle: 'selimtlh',          url: 'https://www.chess.com/member/selimtlh' },
    { id: 'facebook',  label: 'Facebook',  handle: 'selmtalha',         url: 'https://www.facebook.com/selmtalha/' },
  ],

  nav: [
    { id: 'home',     label: 'Ana Sayfa', href: '/' },
    { id: 'fidm',     label: 'FIDM',      href: '/fidm/', badge: true },
    { id: 'photoai',  label: 'Photo AI',  href: '/photoai/', badge: true },
    { id: 'copypaste', label: 'CopyPaste', href: '/copypaste/', badge: true },
    { id: 'projects', label: 'Projeler',  href: '/projeler/' },
    { id: 'blog',     label: 'Blog',      href: '/blog/' },
    { id: 'about',    label: 'Hakkımda',  href: '/#hakkimda' },
    { id: 'contact',  label: 'İletişim',  href: '/#iletisim' },
  ],

  // FIDM: derleme sırasında GitHub'dan son sürüm okunur; okunamazsa bu değerler kullanılır.
  fidm: {
    repo: 'SelmTalha/FIDM',
    version: '2.5.0',
    label: 'LTS',
    setupSize: 57650039,
    zipSize: 82485242,
    setupSha256: 'c1b55070f7dda778a2cb4f504ed106fb3196de13dcdc569543e10807de5ddbb2',
    publishedAt: '2026-12-17',
  },

  // CopyPaste: derleme sırasında GitHub'dan son sürüm okunur; okunamazsa bu değerler kullanılır.
  copypaste: {
    repo: 'SelmTalha/CopyPaste',
    version: '1.5.0',
    setupSize: 113782360,
    setupSha256: 'aed289d6cd812324fa3a2c6ae60220662ce54ce48177e33a0da693c7313a170f',
    publishedAt: '2026-12-23',
  },

  // Photo AI: derleme sırasında GitHub'dan son sürüm okunur; okunamazsa bu değerler kullanılır.
  photoai: {
    repo: 'SelmTalha/PhotoAI',
    version: '1.0.0',
    setupSize: 23828562,
    setupSha256: 'd18642be1bbfc51b3e5a8d2b82d7c6e48c8614ea0890c70d0342609461bd8e77',
    publishedAt: '2026-12-17',
  },
};
