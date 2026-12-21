# DESIGN.md --- Mug Custom Website

## 1. Design Intent

Membangun pengalaman katalog mug custom yang terasa hangat, elegan,
rapi, dan terpercaya. Visual harus menonjolkan produk, bukan dekorasi
antarmuka. Arah desain: **modern artisan / warm minimal luxury** dengan
palet cream, beige, latte, dan brown.

## 2. Design Principles

1.  Product first --- foto mug dan hasil cetak menjadi fokus utama.
2.  Warm and refined --- warna natural, tipografi editorial, ruang putih
    lapang.
3.  Clear conversion --- setiap halaman memiliki CTA konsultasi yang
    mudah ditemukan.
4.  Honest commerce --- spesifikasi, harga, dan klaim hanya ditampilkan
    jika terkonfirmasi.
5.  Accessible by default --- kontras, fokus keyboard, ukuran target
    sentuh, dan navigasi jelas.
6.  Responsive --- layout dirancang dari mobile ke desktop.

## 3. Color Tokens

``` css
:root {
  --color-cream: #F7F1E8;
  --color-beige: #E8DCCB;
  --color-latte: #C7A98A;
  --color-mocha: #8A6A52;
  --color-brown: #4A3428;
  --color-espresso: #2D211B;
  --color-surface: #FFFCF8;
  --color-border: #DED1C1;
  --color-muted: #76685D;
  --color-success: #49634D;

  --font-heading: Georgia, "Times New Roman", serif;
  --font-body: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;

  --radius-sm: 8px;
  --radius-md: 16px;
  --radius-lg: 24px;
  --shadow-soft: 0 12px 32px rgba(74, 52, 40, 0.08);
  --container-width: 1160px;
}
```

Penggunaan: - Cream sebagai latar halaman. - Surface untuk card dan area
konten. - Beige untuk section selang-seling. - Brown/espresso untuk
heading, navigasi, footer, dan CTA utama. - Latte/mocha untuk aksen,
garis, ikon, dan elemen dekoratif. - Jangan gunakan latte terang sebagai
teks kecil di atas cream.

## 4. Typography

-   Heading: Georgia atau serif elegan sejenis.
-   Body/UI: system sans-serif.
-   H1 desktop: clamp(2.5rem, 5vw, 4.5rem), line-height sekitar 1.05.
-   H2: clamp(2rem, 3vw, 3rem).
-   H3: 1.25--1.5rem.
-   Body: 1rem--1.125rem, line-height 1.65--1.75.
-   Caption: minimal 0.875rem.
-   Batasi panjang baris teks sekitar 60--75 karakter agar nyaman
    dibaca.

## 5. Layout System

-   Gunakan Bootstrap 5 container, row, col, spacing, navbar, dropdown,
    card, accordion, dan utilities.
-   Custom CSS hanya untuk identitas visual dan komponen khusus.
-   Lebar konten maksimum sekitar 1160px.
-   Section desktop: padding block 88--112px.
-   Section mobile: padding block 56--72px.
-   Grid produk: 3 kolom desktop, 2 tablet, 1 mobile (atau 2 mobile jika
    kartu tetap terbaca).
-   Gunakan jarak konsisten berbasis kelipatan 4/8px.
-   Hindari terlalu banyak card dalam satu layar.

## 6. Header and Navigation

### Desktop

-   Header cream/surface, tinggi sekitar 76--88px.
-   Logo di kiri.
-   Menu di kanan: Beranda, Tentang, Paket (dropdown), Portofolio, Blog.
-   CTA WhatsApp berwarna brown di sisi kanan.
-   Header sticky boleh digunakan dengan latar solid dan shadow sangat
    ringan setelah scroll.

### Paket dropdown

-   Daftar: Mug Custom Satuan, Mug Custom Grosir, Mug Custom Souvenir,
    Mug Custom Corporate, Mug Custom Foto/Desain.
-   Dropdown berupa panel putih hangat, border beige, radius 12--16px.
-   Tampilkan nama dan deskripsi satu baris.
-   Harus bisa dibuka dengan klik/tap dan keyboard, bukan hover saja.

### Mobile

-   Logo dan tombol hamburger.
-   Menu vertikal dengan area sentuh minimal 44px.
-   Paket menjadi accordion/submenu.
-   CTA WhatsApp tetap terlihat di menu atau bagian hero.
-   Kunci scroll hanya ketika menu terbuka dan pulihkan saat ditutup.

## 7. Page Design

### 7.1 Beranda

1.  **Hero split layout**
    -   Kiri: eyebrow kecil, H1 kuat, deskripsi 2--3 baris, dua CTA.
    -   Kanan: foto mug custom berkualitas tinggi pada setting meja warm
        neutral.
    -   Background cream; bentuk dekoratif sederhana boleh dipakai
        tetapi tidak menutupi produk.
2.  **Trust strip**
    -   Tampilkan 3--4 fakta bisnis terverifikasi, bukan angka rekaan.
3.  **Pilih kebutuhan**
    -   4 kartu: hadiah personal, souvenir, komunitas/acara, corporate.
4.  **Keunggulan**
    -   Layout 2 kolom dengan foto proses dan daftar manfaat.
5.  **Paket pilihan**
    -   3--4 kartu produk dengan foto, nama, ringkasan spesifikasi, dan
        tautan.
6.  **Cara pemesanan**
    -   4 langkah bernomor dengan ikon sederhana.
7.  **Portofolio pilihan**
    -   Grid foto 3 kolom dengan caption.
8.  **Testimoni**
    -   Kutipan pelanggan asli, tampilkan nama/inisial hanya dengan
        izin.
9.  **FAQ**
    -   Bootstrap accordion dengan kontrol keyboard yang baik.
10. **CTA penutup**

-   Panel deep brown dengan teks cream dan tombol kontras.

11. **Footer**

-   Logo, ringkasan usaha, navigasi, kontak, sosial, kebijakan.

### 7.2 Tentang

-   Hero editorial dengan foto workshop/tim.
-   Cerita brand dalam kolom teks nyaman dibaca.
-   Nilai/standar layanan dalam 3 kolom.
-   Proses kerja dan quality check.
-   CTA.

### 7.3 Paket

-   Header halaman dengan intro singkat.
-   Filter/kategori yang jelas.
-   Perbandingan paket berbentuk tabel responsif; pada mobile ubah
    menjadi kartu/daftar spesifikasi.
-   Detail kartu tidak boleh hanya berbeda nama.
-   CTA konsultasi pada setiap kategori.

### 7.4 Detail Paket

-   Breadcrumb.
-   Galeri foto di kiri dan ringkasan paket di kanan (desktop).
-   Mobile: foto, judul, ringkasan, CTA, lalu spesifikasi.
-   Tabel spesifikasi dengan label dan nilai.
-   Opsi custom sebagai chips/list.
-   Alur pemesanan, FAQ khusus, paket terkait, CTA.

### 7.5 Portofolio

-   Hero ringkas.
-   Filter kategori berbentuk pill yang dapat diakses.
-   Masonry sederhana atau grid konsisten; hindari layout yang membuat
    urutan baca membingungkan.
-   Klik foto membuka modal/lightbox yang dapat ditutup dengan Escape.
-   Caption menyebut konteks proyek tanpa membuka data pelanggan yang
    privat.

### 7.6 Blog

-   Hero editorial.
-   Artikel unggulan satu kolom lebar.
-   Grid artikel 3/2/1 kolom.
-   Kartu artikel menampilkan kategori, judul, excerpt, tanggal, dan
    thumbnail.
-   Halaman artikel: breadcrumb, H1, author/date, daftar isi bila
    panjang, konten, gambar, CTA kontekstual, artikel terkait.

### 7.7 Kontak

-   Panel informasi kontak dan CTA WhatsApp.
-   Form brief opsional dengan field sederhana.
-   Alamat/map hanya jika relevan dan benar.
-   Tampilkan jam layanan dan area jangkauan.

## 8. Components

### Buttons

-   Primary: deep brown background, cream text.
-   Secondary: transparent/cream background, brown border and text.
-   Text link: brown dengan underline saat hover/focus.
-   Tinggi tombol sekitar 48--52px; radius 999px atau 12px sesuai
    konteks.
-   Hover: perubahan warna/brightness halus; focus-visible harus jelas.

### Cards

-   Surface background, border tipis beige, radius 16--20px.
-   Shadow lembut hanya saat hover atau pada card unggulan.
-   Foto rasio konsisten (4:3 atau 1:1) dan object-fit cover.
-   Seluruh card jangan dibuat clickable jika memiliki beberapa aksi
    yang berbeda.

### Badges

-   Beige background dan brown text.
-   Gunakan seperlunya untuk label kategori, bukan dekorasi berlebihan.

### Forms

-   Label selalu terlihat.
-   Input surface putih, border beige, radius 10px.
-   Focus ring brown dengan offset yang jelas.
-   Pesan error harus berupa teks, bukan warna saja.

### WhatsApp CTA

-   Gunakan teks "Konsultasi via WhatsApp".
-   Link: `https://wa.me/6282131087971`.
-   Pesan awal dapat disesuaikan per halaman menggunakan parameter
    `text` yang di-URL-encode.
-   Jangan menampilkan widget chat yang menutupi konten atau mengganggu
    aksesibilitas.

## 9. Imagery and Art Direction

-   Gunakan foto produk asli dengan detail cetak terlihat jelas.
-   Latar foto: cream, beige, kayu terang, linen, atau permukaan batu
    natural.
-   Cahaya natural lembut, bayangan realistis, warna produk akurat.
-   Variasikan foto: hero lifestyle, close-up detail cetak, tampak
    gagang/permukaan, kemasan, dan foto penggunaan.
-   Hindari mockup yang membuat hasil cetak tampak seperti produk nyata
    jika belum diproduksi.
-   Semua gambar memiliki crop konsisten dan ukuran file teroptimasi.
-   Jangan menggunakan foto pelanggan/logo tanpa izin.

## 10. Motion and Interaction

-   Transisi warna/bayangan 150--220ms.
-   Hindari autoplay carousel.
-   Hormati `prefers-reduced-motion`.
-   Dropdown, accordion, modal, dan mobile nav memiliki state yang
    jelas.
-   Jangan mengandalkan hover untuk fungsi utama.
-   Pastikan focus order mengikuti urutan visual dan DOM.

## 11. Responsive Breakpoints

Gunakan breakpoint Bootstrap 5: - xs: \<576px - sm: ≥576px - md:
≥768px - lg: ≥992px - xl: ≥1200px - xxl: ≥1400px

Uji setidaknya pada lebar 360px, 390px, 768px, 1024px, dan 1440px.

## 12. SEO UI Requirements

-   Setiap halaman memiliki satu H1 yang jelas.
-   Breadcrumb visual untuk halaman bertingkat.
-   Alt text deskriptif untuk gambar informatif.
-   Konten utama hadir di HTML, bukan hanya gambar atau teks yang dimuat
    setelah klik.
-   Komponen FAQ menggunakan markup semantik dan jawaban tetap tersedia
    di DOM.
-   Tanggal artikel dan identitas penulis mudah ditemukan.
-   Social sharing image dibuat konsisten dengan identitas visual.
-   Tidak ada teks keyword stuffing atau blok teks tersembunyi.

## 13. Accessibility Checklist

-   [ ] Kontras teks memenuhi WCAG 2.2 AA sebagai target.
-   [ ] Semua kontrol dapat digunakan dengan keyboard.
-   [ ] Focus-visible jelas.
-   [ ] Link memiliki tujuan yang deskriptif.
-   [ ] Tombol memiliki nama aksesibel.
-   [ ] Gambar informatif memiliki alt yang tepat.
-   [ ] Form memiliki label dan error text.
-   [ ] Menu mobile dan dropdown dapat dioperasikan tanpa mouse.
-   [ ] Animasi menghormati reduced motion.
-   [ ] Target sentuh cukup besar.

## 14. Suggested CSS Architecture

``` text
assets/css/
├── style.css          /* import/tokens dan entry point */
├── base.css           /* reset ringan, body, typography */
├── layout.css         /* section, container, grid khusus */
├── components.css     /* button, card, badge, accordion */
├── pages.css          /* variasi halaman */
└── responsive.css     /* penyesuaian breakpoint */
```

Jika proyek masih kecil, semua aturan dapat digabung ke `style.css`
dengan urutan section yang konsisten. Bootstrap tetap menjadi fondasi
layout dan komponen; custom CSS tidak menduplikasi seluruh framework.

## 15. Final Visual QA

-   [ ] Palet konsisten di seluruh halaman.
-   [ ] Tidak ada warna teks dengan kontras rendah.
-   [ ] Foto produk tidak terpotong pada bagian penting.
-   [ ] Navbar dan dropdown bekerja di desktop/mobile.
-   [ ] CTA WhatsApp konsisten dan mengarah ke nomor yang benar.
-   [ ] Tidak ada horizontal scroll.
-   [ ] Ukuran heading dan jarak section konsisten.
-   [ ] Card memiliki tinggi dan alignment yang rapi.
-   [ ] Modal/accordion dapat digunakan keyboard.
-   [ ] Tampilan tetap jelas saat zoom 200%.


## 16. Framework Version Reference

Gunakan Bootstrap 5.3.9 sebagai baseline stabil per 21 Desember 2026. Bootstrap 6 masih alpha/prarilis pada tanggal penyusunan, sehingga tidak direkomendasikan untuk produksi. Periksa halaman versi resmi sebelum memulai implementasi: https://getbootstrap.com/docs/versions/ dan https://blog.getbootstrap.com/.
