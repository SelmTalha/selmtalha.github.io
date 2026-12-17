# selmtalha.github.io

**Selim Talha Çağlar**'ın kişisel sitesi → https://selmtalha.github.io

Statik site. Markdown yazılar `main`'e pushlandığında GitHub Actions tarafından HTML'e derlenir ve GitHub Pages'e yayınlanır. Hiçbir framework yok; tek bağımlılık Markdown çevirici (`marked`) ve kod renklendirici (`highlight.js`).

## ✍️ Yeni blog yazısı (en sık yapılan iş)

1. `posts/` klasörüne bir `.md` dosyası ekle — **dosya adı = adres** (`posts/linux-ipuclari.md` → `/blog/linux-ipuclari/`).
2. En üste şu bilgileri yaz (şablon: [`posts/_sablon.md`](posts/_sablon.md)):

   ```yaml
   ---
   title: "Yazının başlığı"
   description: "Google'da görünecek kısa özet."
   date: 2026-12-17
   category: Linux
   tags: [Linux, Terminal]
   cover: /img/blog/kapak.jpg   # isteğe bağlı, görsel public/img/blog/ içine
   ---
   ```

3. `git add . && git commit -m "yeni yazı" && git push` — bir dakika içinde yayında.

Kısayol: `npm run new -- "Yazının Başlığı"` dosyayı hazır şablonla oluşturur (`draft: true` satırını silince yayınlanır).

Okuma süresi, içindekiler, kod renklendirme, SEO etiketleri, `sitemap.xml`, `feed.xml` (RSS) ve Ctrl+K arama dizini otomatik oluşur.

## 📁 Klasörler

```
posts/              ← blog yazıları (.md)  —  "_" ile başlayanlar yayınlanmaz
public/             ← olduğu gibi kopyalanır
  img/blog/         ← yazı görselleri
  img/fidm/         ← FIDM ekran görüntüleri
  assets/css/main.css
  assets/js/main.js
src/
  config.mjs        ← isim, sosyal hesaplar, menü, FIDM varsayılanları
  data/projects.json← Projeler sayfası (boşsa "yakında" ekranı)
  pages/*.mjs       ← sayfalar: ana sayfa, fidm, projeler, blog, 404
  layout.mjs        ← <head>, SEO, menü, alt bilgi
  post.mjs          ← yazı şablonu
scripts/build.mjs   ← derleyici (+ yerel sunucu)
.github/workflows/deploy.yml
```

## 🧩 Projeler sayfasına proje eklemek

`src/data/projects.json`:

```json
[
  { "title": "FIDM", "description": "Windows için indirme yöneticisi", "url": "/fidm/", "image": "/img/fidm/downloads.png", "tags": ["Python", "Qt"] }
]
```

## 💻 Yerelde çalıştırma

```bash
npm install
npm run dev      # derler ve http://localhost:4321 adresinde açar
npm run build    # yalnızca _site/ klasörünü üretir
```

FIDM'in sürüm numarası, dosya boyutu ve SHA-256 değeri derleme sırasında GitHub'dan okunur (her gün otomatik tazelenir); sayfa açıldığında tarayıcıda da canlı güncellenir.

---

© Selim Talha Çağlar
