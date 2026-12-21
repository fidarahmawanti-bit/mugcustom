# Website MugKu — Katalog & Konsultasi Mug Custom

Project website statis untuk **MugKu** yang dibangun berdasarkan [PRD-Mug-Custom.md](./PRD-Mug-Custom.md) dan [DESIGN.md](./DESIGN.md).

## Stack & Arsitektur

- **Markup:** HTML5 semantik (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`) dengan `lang="id"`
- **Framework UI:** Bootstrap `5.3.9` via CDN jsDelivr resmi dengan atribut `integrity` (SHA-384) dan `crossorigin="anonymous"`
- **CSS Modular (`assets/css/`):**
  - `style.css` — Token desain Cream & Coffee (`Cream #F5EBDD`, `Warm Beige #E6D2B8`, `Latte #C9A47E`, `Mocha #8B5E3C`, `Coffee Brown #63412C`, `Espresso #3B2416`, `Surface #FCF6ED`) dan entry point
  - `base.css` — Tipografi editorial, aksesibilitas fokus keyboard, `scroll-margin-top`, `prefers-reduced-motion`
  - `layout.css` — Header sticky, dropdown Paket, offcanvas mobile, footer, back-to-top
  - `components.css` — Tombol, kartu, badge, accordion, tabel perbandingan, form validasi, modal lightbox
  - `pages.css` — Hero split layout, trust strip, filter portofolio, prose artikel blog
  - `responsive.css` — Penyesuaian breakpoint dan perubahan tabel perbandingan menjadi kartu di mobile
- **JavaScript (`assets/js/main.js`):** Vanilla JS murni (tanpa jQuery) untuk scroll header shadow, tombol kembali ke atas, filter portofolio + lightbox modal, pencarian/filter blog, serta penyusun brief WhatsApp yang jujur di halaman Kontak.

## Struktur Halaman

- `index.html` — Beranda (Hero, Trust Strip, Kategori Kebutuhan, Keunggulan, Paket Pilihan, Cara Pesan, Referensi Hasil Cetak, Alur Quality Check & Transparansi, FAQ, CTA)
- `tentang.html` — Latar belakang usaha, nilai layanan, quality control, area pengiriman
- `paket/index.html` — Indeks seluruh paket beserta tabel perbandingan responsif & panduan memilih
- `paket/mug-custom-satuan.html` — Paket pesanan tunggal (mulai 1 pcs)
- `paket/mug-custom-grosir.html` — Paket pengadaan jumlah banyak & reseller
- `paket/mug-custom-souvenir.html` — Paket souvenir pernikahan, tasyakuran, reuni & kemasan siap bagi
- `paket/mug-custom-corporate.html` — Paket merchandise logo & gift kit perusahaan
- `paket/mug-custom-foto-desain.html` — Paket cetak foto penuh warna & karya ilustrasi
- `portofolio.html` — Galeri referensi hasil cetak dengan filter kategori dan modal detail
- `blog/index.html` & 3 artikel panduan lengkap (`panduan-memilih-mug-custom.html`, `perbedaan-teknik-cetak-dan-menyiapkan-file-desain.html`, `panduan-souvenir-dan-merchandise-corporate.html`)
- `kontak.html` — Informasi kontak WhatsApp resmi (`6282131087971`), FAQ konsultasi, & penyusun brief pesanan ke WhatsApp
- `kebijakan-privasi.html`, `syarat-ketentuan.html`, `404.html`, `robots.txt`, `sitemap.xml` (FAQ terintegrasi kontekstual pada Beranda, Indeks Paket, 5 Halaman Detail Paket, dan Kontak)

## Daftar Periksa Sebelum Tayang ke Domain Produksi (PRD Bagian 14)

Sesuai komitmen konten jujur pada PRD Bagian 10 & 14:
1. **Domain Canonical & Sitemap:** Saat ini menggunakan `https://mugku.id/`. Jika domain produksi berbeda, lakukan pencarian-dan-ganti pada tag `canonical`, `og:*`, JSON-LD, `robots.txt`, dan `sitemap.xml`.
2. **Routing Server:** Pastikan web server mengarahkan URL berakhiran slash (`/paket/`, `/tentang/`, dll.) atau file `.html` secara konsisten tanpa rantai redirect ganda, serta menyajikan `404.html` dengan status HTTP `404`.
3. **Data Bisnis Opsional:** Bila nanti pemilik usaha ingin menambahkan daftar harga mulai dari, MOQ angka pasti, lokasi fisik kunjungan, email resmi, akun media sosial, atau testimoni pelanggan berizin, tambahkan hanya setelah terverifikasi tertulis.
4. **Aset Foto:** Seluruh foto produk di `assets/images/` bersumber dari aset berlisensi CC0 (Public Domain) dan dapat diganti langsung dengan foto produksi asli MugKu ketika siap.
