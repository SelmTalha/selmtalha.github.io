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
    'yazılım geliştirici', 'FIDM', 'Photo AI', 'Free Internet Download Manager', 'Python', 'blog', 'Linux', 'satranç',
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
    { id: 'projects', label: 'Projeler',  href: '/projeler/' },
    { id: 'blog',     label: 'Blog',      href: '/blog/' },
    { id: 'about',    label: 'Hakkımda',  href: '/#hakkimda' },
    { id: 'contact',  label: 'İletişim',  href: '/#iletisim' },
  ],

  // FIDM: derleme sırasında GitHub'dan son sürüm okunur; okunamazsa bu değerler kullanılır.
  fidm: {
    repo: 'SelmTalha/FIDM',
    version: '0.5.1',
    setupSize: 57377313,
    zipSize: 82009093,
    setupSha256: '3bec14d28fac09cb7962497f83b47e2dbac191201a66227e6879c2486136ffaa',
    publishedAt: '2026-12-17',
  },

  // Photo AI: derleme sırasında GitHub'dan son sürüm okunur; okunamazsa bu değerler kullanılır.
  photoai: {
    repo: 'SelmTalha/PhotoAI',
    version: '1.0.1',
    setupSize: 23831261,
    setupSha256: '23bc655c094cb326291082429ddb6b382a69d5f5bd3ad000151c1ed3bb82c1c1',
    publishedAt: '2026-12-17',
  },
};
