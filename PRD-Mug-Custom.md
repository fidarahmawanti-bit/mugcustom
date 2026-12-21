# PRD --- Website Mug Custom

**Versi dokumen:** 1.0\
**Tanggal:** 21 Desember 2026\
**Status:** Draft siap menjadi dasar desain dan pengembangan

## 1. Ringkasan Produk

Website katalog dan pemasaran untuk bisnis mug custom. Website membantu
calon pelanggan menemukan pilihan mug, memahami opsi personalisasi,
melihat hasil produksi, membaca panduan, lalu meminta penawaran atau
memesan melalui WhatsApp.

Website dibangun menggunakan **HTML5, CSS murni, dan Bootstrap 5**.
JavaScript vanilla hanya digunakan untuk interaksi yang memang
diperlukan, seperti dropdown, navbar mobile, filter portofolio
sederhana, dan tombol kembali ke atas. Tidak menggunakan Tailwind,
jQuery, atau framework CSS tambahan.

## 2. Tujuan Bisnis

1.  Menghasilkan prospek dan pesanan mug custom melalui WhatsApp.
2.  Menampilkan katalog paket dan pilihan personalisasi secara jelas.
3.  Membangun kepercayaan melalui portofolio, proses produksi,
    testimoni, dan FAQ.
4.  Mendapatkan trafik organik dari pencarian lokal maupun nasional.
5.  Menyediakan konten informatif yang mudah dipahami pengguna dan mudah
    diproses mesin pencari serta sistem jawaban AI.

### KPI yang disarankan

-   Klik WhatsApp dan klik nomor telepon.
-   Jumlah percakapan/permintaan penawaran yang berasal dari website.
-   Formulir brief yang terkirim (jika formulir digunakan).
-   Organic clicks, impressions, CTR, dan posisi kueri di Google Search
    Console.
-   Engagement halaman paket, portofolio, dan artikel.
-   Core Web Vitals dan error teknis SEO.

## 3. Target Pengguna

-   Individu yang ingin membuat mug personal untuk hadiah.
-   Pasangan, keluarga, atau teman yang membutuhkan souvenir.
-   Panitia acara, komunitas, sekolah, dan kampus.
-   UMKM atau perusahaan yang membutuhkan merchandise, gift, atau mug
    berlogo.
-   Reseller atau penyelenggara acara yang membutuhkan pemesanan jumlah
    banyak.

## 4. Kebutuhan Pengguna

Pengunjung harus dapat: - Memahami jenis mug, kapasitas, bahan, teknik
cetak, dan opsi custom. - Membandingkan paket berdasarkan jumlah,
spesifikasi, dan kebutuhan. - Melihat foto hasil nyata beserta konteks
proyek. - Mengetahui minimum order, estimasi produksi, pengiriman, dan
cara pemesanan. - Menghubungi admin tanpa harus mencari nomor secara
manual. - Menemukan jawaban atas pertanyaan umum sebelum menghubungi
penjual.

## 5. Struktur Navigasi dan Sitemap

Navbar desktop: - Beranda - Tentang - Paket ▾ - Mug Custom Satuan - Mug
Custom Grosir - Mug Custom Souvenir - Mug Custom Corporate - Mug Custom
Foto/Desain - Portofolio - Blog - CTA **Konsultasi WhatsApp**

Pada layar kecil, gunakan tombol hamburger dan submenu Paket yang dapat
dibuka dengan tap. Dropdown harus dapat diakses menggunakan keyboard dan
tidak bergantung pada hover saja.

Sitemap yang disarankan: - `/` --- Beranda - `/tentang/` --- Tentang
usaha - `/paket/` --- Indeks paket - `/paket/mug-custom-satuan/` -
`/paket/mug-custom-grosir/` - `/paket/mug-custom-souvenir/` -
`/paket/mug-custom-corporate/` - `/paket/mug-custom-foto-desain/` -
`/portofolio/` - `/blog/` - `/blog/[slug-artikel]/` - `/faq/` (opsional;
FAQ utama juga dapat ditempatkan di beranda dan halaman paket) -
`/kontak/` - `/kebijakan-privasi/` - `/syarat-ketentuan/` (bila
relevan) - `/404.html`

Jangan membuat halaman kategori tipis yang hanya mengganti kata kunci.
Setiap halaman paket harus memiliki spesifikasi, manfaat, contoh
penggunaan, FAQ, dan CTA yang benar-benar berbeda.

## 6. Spesifikasi Isi Setiap Halaman

### 6.1 Beranda

Urutan section: 1. **Hero:** headline berorientasi manfaat, penjelasan
singkat, CTA "Konsultasi via WhatsApp" dan "Lihat Paket", foto produk
mug custom yang nyata. 2. **Trust strip:** fakta yang dapat diverifikasi
seperti jumlah pesanan, jenis pelanggan, atau area layanan. Jangan
mengarang angka. 3. **Kategori kebutuhan:** hadiah personal, souvenir
acara, merchandise komunitas, dan kebutuhan perusahaan. 4. **Keunggulan
layanan:** pilihan desain, kualitas bahan/cetak, bantuan file desain,
proses pemesanan, dan dukungan pelanggan---hanya klaim yang benar. 5.
**Paket unggulan:** ringkasan paket dengan spesifikasi, harga mulai dari
jika tersedia, dan tautan detail. 6. **Cara pesan:** pilih paket → kirim
referensi/desain → konfirmasi detail dan harga → produksi →
pengiriman/pengambilan. 7. **Galeri portofolio:** foto hasil nyata
dengan caption dan tautan proyek. 8. **Proses produksi:** dokumentasi
tahap kerja yang benar-benar dilakukan. 9. **Testimoni:** kutipan asli
dengan izin; jangan membuat testimoni fiktif. 10. **FAQ:** pertanyaan
tentang bahan, kapasitas, cetak, minimum order, desain, waktu produksi,
pembayaran, dan pengiriman. 11. **CTA akhir:** ajakan konsultasi dengan
nomor WhatsApp yang jelas. 12. **Footer:** identitas bisnis, navigasi,
kontak, jam layanan, area layanan, kebijakan privasi, dan tautan sosial
aktif.

### 6.2 Tentang

-   Cerita dan latar belakang usaha.
-   Misi, nilai, dan standar layanan.
-   Siapa yang dilayani dan jenis pesanan.
-   Foto tempat kerja/tim/proses yang autentik.
-   Penjelasan alur quality control jika memang diterapkan.
-   Informasi lokasi dan area layanan yang dapat diverifikasi.
-   CTA konsultasi.

### 6.3 Indeks Paket

-   Intro yang menjelaskan jenis kebutuhan yang dilayani.
-   Kartu kategori paket dengan perbedaan yang jelas.
-   Tabel perbandingan: jenis mug, kapasitas, bahan, metode cetak,
    minimum order, opsi kemasan, estimasi produksi, dan kisaran harga
    (isi hanya setelah data bisnis dikonfirmasi).
-   Panduan memilih paket.
-   FAQ dan CTA.

### 6.4 Template Halaman Detail Paket

Setiap halaman detail paket wajib memuat: - Nama paket dan kebutuhan
yang dituju. - Ringkasan jawaban langsung: paket ini cocok untuk siapa
dan apa yang didapat. - Foto produk aktual. - Spesifikasi: material,
kapasitas, dimensi, warna, tipe gagang, jenis coating, teknik cetak,
area cetak, dan kelengkapan. - Opsi personalisasi: nama, foto, logo,
ilustrasi, warna, kemasan, kartu ucapan. - Pilihan jumlah dan
harga/komponen pembentuk harga. - Minimum order, biaya desain/setup
(jika ada), waktu produksi, dan pengiriman. - Contoh penggunaan dan
hasil proyek. - Langkah pemesanan dan hal yang perlu disiapkan
pelanggan. - FAQ khusus halaman. - CTA WhatsApp dengan pesan yang telah
diisi sesuai paket.

### 6.5 Portofolio

-   Galeri foto hasil produksi yang dioptimalkan.
-   Filter kategori: personal, souvenir, komunitas, corporate (jika
    sesuai).
-   Setiap proyek memiliki nama/deskripsi, jenis mug, jumlah (jika boleh
    dipublikasikan), teknik cetak, tujuan pesanan, dan tahun.
-   Alt text deskriptif; jangan menjejalkan kata kunci.
-   Izin penggunaan foto/logo pelanggan.
-   CTA untuk membuat desain serupa.

### 6.6 Blog

-   Halaman indeks dengan kategori dan pencarian sederhana bila konten
    sudah banyak.
-   Kartu artikel memuat judul, ringkasan, tanggal terbit/perbarui,
    penulis, dan gambar.
-   Artikel memiliki H1 tunggal, daftar isi untuk artikel panjang,
    paragraf ringkas, heading hierarkis, gambar ber-caption,
    sumber/referensi bila mengutip data, tanggal terbit dan pembaruan
    yang jujur, profil penulis/reviewer yang nyata, artikel terkait, dan
    CTA kontekstual.
-   Topik awal: panduan memilih mug custom, perbedaan teknik cetak, ide
    souvenir, cara menyiapkan file desain, perawatan mug, dan panduan
    pemesanan corporate.
-   Hindari artikel tipis, duplikat, atau dibuat hanya untuk mengejar
    variasi kata kunci.

### 6.7 Kontak

-   Tombol WhatsApp utama.
-   Nomor telepon dan email bisnis jika tersedia.
-   Jam layanan.
-   Alamat/lokasi dan peta hanya jika lokasi fisik memang menerima
    kunjungan.
-   Formulir opsional: nama, nomor WhatsApp, kebutuhan, jumlah, tenggat,
    dan catatan. Tampilkan persetujuan penggunaan data.
-   Informasi area pengiriman/layanan yang akurat.

### 6.8 FAQ

Pertanyaan yang perlu dijawab berdasarkan kebijakan usaha: - Apakah bisa
pesan satuan? - Berapa minimum order? - Apakah bisa menggunakan foto,
nama, atau logo sendiri? - Format file desain apa yang diterima? -
Apakah tersedia bantuan desain dan apakah dikenakan biaya? - Berapa lama
proses produksi? - Apakah ada contoh/mockup sebelum produksi? -
Bagaimana cara pembayaran? - Bagaimana pengemasan dan pengiriman? -
Bagaimana penanganan produk rusak atau tidak sesuai?

## 7. Desain dan Brand Direction

### Palet warna

  Token        Hex         Penggunaan
  ------------ ----------- -----------------------
  Cream        `#F7F1E8`   Latar utama
  Warm Beige   `#E8DCCB`   Section alternatif
  Latte        `#C7A98A`   Aksen lembut
  Mocha        `#8A6A52`   Aksen sekunder
  Deep Brown   `#4A3428`   Teks utama dan tombol
  Espresso     `#2D211B`   Footer/kontras
  White        `#FFFCF8`   Card dan permukaan

Pastikan kontras teks dan tombol memenuhi WCAG 2.2 AA sejauh
memungkinkan. Jangan memakai latte muda untuk teks kecil di atas cream.

### Tipografi dan komponen

-   Gunakan font sistem atau font web yang memiliki lisensi dan
    fallback.
-   Heading dapat memakai serif elegan; body memakai sans-serif yang
    mudah dibaca.
-   Tombol memiliki label aksi yang jelas.
-   Radius card moderat, border tipis, bayangan lembut.
-   Ruang putih cukup; foto produk menjadi fokus.
-   Hindari animasi berat, efek parallax, dan carousel otomatis.

## 8. Fungsionalitas

-   Navbar sticky opsional; jangan menutupi anchor/heading.
-   Dropdown Paket responsif, keyboard accessible, dan memiliki
    indikator buka/tutup.
-   Tombol WhatsApp di hero, detail paket, portofolio, kontak, dan
    footer.
-   Tombol WhatsApp mengarah ke `https://wa.me/6282131087971` dengan
    teks pesan URL-encoded.
-   Contoh pesan: "Halo, saya ingin konsultasi mug custom. Saya tertarik
    dengan \[nama paket\]. Mohon informasi spesifikasi, harga, minimum
    order, dan estimasi produksi."
-   CTA pada tiap halaman dapat mengisi nama paket secara kontekstual.
-   Formulir hanya dipakai jika ada endpoint/backend yang benar-benar
    mengirim data; jangan membuat form palsu.
-   Galeri dapat memakai modal ringan atau tautan gambar.
-   Tombol kembali ke atas opsional.
-   Semua tautan dan tombol harus memiliki aksi nyata.

## 9. SEO, AEO, GEO, dan Metadata 2026--2027

Prinsip utama: tidak ada teknik yang dapat menjamin peringkat atau
kutipan AI. Fokus pada konten bermanfaat, informasi bisnis akurat,
aksesibilitas, struktur jelas, dan halaman yang dapat dirayapi.

### 9.1 SEO teknis

-   Satu URL kanonis per halaman; gunakan HTTPS.
-   Title unik, deskriptif, tidak berulang dan sesuai isi.
-   Meta description unik sebagai ringkasan/ajakan, bukan daftar kata
    kunci.
-   H1 utama yang menjelaskan topik; heading berikutnya berurutan.
-   URL pendek, lowercase, gunakan tanda hubung.
-   Internal link kontekstual antar beranda, paket, portofolio, blog,
    dan kontak.
-   `robots.txt` tidak memblokir aset penting; sediakan XML sitemap.
-   Canonical URL absolut dan benar.
-   Redirect 301 untuk URL lama; hindari rantai redirect.
-   Halaman 404 mengembalikan status 404 yang benar.
-   Image compression, format WebP/AVIF dengan fallback bila diperlukan,
    dimensi eksplisit, lazy-load untuk gambar di bawah fold.
-   Mobile-first, HTML semantik, HTTPS, tidak ada konten penting yang
    hanya muncul setelah interaksi JavaScript.
-   Pantau Core Web Vitals: LCP, INP, CLS.
-   Daftarkan domain di Google Search Console dan Bing Webmaster Tools.
-   Gunakan analytics dengan persetujuan yang sesuai kebijakan privasi.

### 9.2 Metadata HTML dasar

Setiap halaman harus memiliki: - `<title>` unik. -
`meta name="description"` unik. - `link rel="canonical"`. -
`meta name="robots"` sesuai kebutuhan (default index,follow kecuali
halaman privat/duplikat). - `meta name="viewport"`. - `meta charset`. -
`lang="id"` pada elemen html. - Favicon dan theme-color. - Open Graph:
`og:type`, `og:title`, `og:description`, `og:url`, `og:image`,
`og:image:alt`, `og:locale` (`id_ID`), `og:site_name`. - X/Twitter
Cards: `twitter:card` (`summary_large_image`), `twitter:title`,
`twitter:description`, `twitter:image`. - Gambar OG yang representatif,
dapat diakses crawler, dan tidak memuat teks terlalu kecil.

### 9.3 Schema.org JSON-LD

Gunakan JSON-LD yang valid dan sesuai konten yang terlihat: -
`Organization` atau `LocalBusiness` sesuai model usaha; jangan mengklaim
alamat/lokasi yang tidak ada. - `WebSite` dan `WebPage`. -
`BreadcrumbList` pada halaman bertingkat. - `Product` hanya jika
benar-benar menjual produk dengan atribut yang akurat; `Offer` hanya
jika harga, mata uang, ketersediaan, dan ketentuan benar. - `Article`
atau `BlogPosting` untuk artikel, lengkap dengan author, publisher,
datePublished, dateModified, headline, image, mainEntityOfPage. -
`ImageObject` jika diperlukan. - `ContactPoint` untuk kontak bisnis. -
`FAQPage` hanya jika sesuai pedoman fitur Google yang berlaku; jangan
mengharapkan FAQ rich result untuk situs komersial biasa. - Jangan
menambahkan rating/review palsu, harga perkiraan sebagai harga pasti,
lokasi fiktif, atau schema yang tidak tampak bagi pengguna. - Validasi
di Schema Markup Validator dan Rich Results Test. Structured data
membantu mesin memahami konten, tetapi tidak menjamin rich result.

### 9.4 AEO --- Answer Engine Optimization

-   Jawab pertanyaan inti secara langsung di awal halaman atau tepat
    setelah heading yang relevan.
-   Gunakan heading berbentuk pertanyaan ketika sesuai dengan kebutuhan
    pencari.
-   Tambahkan definisi, langkah, tabel spesifikasi, daftar, dan
    perbandingan yang mudah dipindai.
-   Jelaskan istilah teknis seperti sublimasi, decal, atau printing
    hanya jika layanan tersebut tersedia.
-   Cantumkan siapa penulis/penanggung jawab dan dasar pengalaman yang
    nyata.
-   FAQ harus menjawab pertanyaan spesifik, bukan mengulang kata kunci.
-   Informasi penting harus berupa teks HTML yang dapat dibaca, bukan
    hanya tertanam dalam gambar.

### 9.5 GEO --- Generative Engine Optimization

-   Sajikan entitas bisnis secara konsisten: nama merek, layanan,
    kontak, wilayah layanan, dan profil resmi.
-   Tulis klaim faktual yang spesifik dan dapat diverifikasi.
-   Tambahkan bukti pengalaman: foto proyek asli, studi kasus, proses,
    spesifikasi, dan testimoni berizin.
-   Cantumkan sumber untuk statistik atau klaim eksternal.
-   Buat konten yang menjawab pertanyaan lengkap dan menyebut
    batasan/variasi informasi.
-   Pastikan halaman dapat diakses crawler dan tidak mengandalkan
    rendering yang menghalangi pembacaan.
-   Perbarui informasi harga, layanan, dan kebijakan ketika berubah.
-   Jangan membuat halaman doorway untuk setiap kota atau menambahkan
    teks "untuk AI" yang tidak berguna bagi manusia.

### 9.6 Contoh template metadata

``` html
<title>Mug Custom untuk Hadiah dan Souvenir | Nama Brand</title>
<meta name="description" content="Buat mug custom dengan desain personal untuk hadiah, acara, dan kebutuhan bisnis. Lihat pilihan paket dan konsultasikan kebutuhan Anda.">
<link rel="canonical" href="https://www.contoh-domain.id/">
<meta property="og:type" content="website">
<meta property="og:title" content="Mug Custom untuk Hadiah dan Souvenir">
<meta property="og:description" content="Pilihan mug custom untuk hadiah, acara, dan kebutuhan bisnis.">
<meta property="og:url" content="https://www.contoh-domain.id/">
<meta property="og:image" content="https://www.contoh-domain.id/assets/images/og-home.jpg">
<meta property="og:image:alt" content="Contoh mug custom dengan desain personal">
<meta property="og:locale" content="id_ID">
<meta name="twitter:card" content="summary_large_image">
```

Ganti domain, brand, deskripsi, dan gambar dengan aset produksi yang
sebenarnya.

## 10. Persyaratan Konten dan Kepercayaan

-   Jangan mengarang harga, jumlah pelanggan, sertifikasi, garansi,
    testimoni, alamat, atau waktu produksi.
-   Tampilkan kebijakan revisi desain, pembatalan, pembayaran,
    kerusakan, dan retur secara jelas jika berlaku.
-   Jelaskan hak penggunaan foto, logo, dan desain pelanggan.
-   Sediakan kebijakan privasi untuk data yang dikirim melalui
    formulir/WhatsApp.
-   Bedakan estimasi dan jaminan waktu produksi.
-   Beri tanggal pembaruan hanya jika konten benar-benar diperbarui.

## 11. Aksesibilitas

-   Gunakan landmark HTML: header, nav, main, section, footer.
-   Setiap gambar informatif memiliki alt; gambar dekoratif alt kosong.
-   Semua kontrol dapat digunakan dengan keyboard dan memiliki focus
    state.
-   Label form terhubung dengan input.
-   Dropdown mobile dapat dibuka dengan keyboard/tap.
-   Jangan menyampaikan status hanya melalui warna.
-   Hormati `prefers-reduced-motion`.
-   Kontras teks dan komponen sesuai WCAG 2.2 AA sebagai target.

## 12. Teknologi dan Struktur File

``` text
mug-custom/
├── index.html
├── tentang.html
├── paket/
│   ├── index.html
│   ├── mug-custom-satuan.html
│   ├── mug-custom-grosir.html
│   ├── mug-custom-souvenir.html
│   ├── mug-custom-corporate.html
│   └── mug-custom-foto-desain.html
├── portofolio.html
├── blog/
│   ├── index.html
│   └── artikel-contoh.html
├── kontak.html
├── kebijakan-privasi.html
├── 404.html
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   ├── images/
│   └── icons/
├── robots.txt
└── sitemap.xml
```

Bootstrap 5 dimuat melalui CDN resmi dengan versi yang dipatok dan
integrity/crossorigin bila memakai CDN. Simpan custom CSS di
`assets/css/style.css` dan letakkan setelah CSS Bootstrap. JavaScript
gunakan Bootstrap bundle untuk komponen Bootstrap dan vanilla JS untuk
perilaku tambahan. Jangan menambahkan jQuery.

## 13. Kriteria Penerimaan

-   Semua menu dan dropdown berfungsi di desktop serta mobile.
-   Semua CTA WhatsApp membuka nomor `6282131087971` dengan pesan yang
    relevan.
-   Tidak ada tautan kosong, tombol dekoratif tanpa aksi, atau formulir
    yang berpura-pura terkirim.
-   Setiap halaman memiliki title, description, canonical, OG, dan
    heading unik.
-   Schema JSON-LD valid dan sesuai konten yang terlihat.
-   Sitemap dan robots.txt tersedia.
-   Halaman dapat digunakan pada lebar mobile, tablet, dan desktop.
-   Tidak ada horizontal overflow pada viewport umum.
-   Gambar terkompresi, memiliki ukuran eksplisit, dan alt yang sesuai.
-   Navigasi keyboard, focus state, dan kontras dapat digunakan.
-   Informasi harga, spesifikasi, MOQ, waktu produksi, dan kebijakan
    telah dikonfirmasi pemilik bisnis sebelum publikasi.

## 14. Data yang Harus Dikonfirmasi Sebelum Produksi

1.  Nama brand, domain, logo, tagline, dan akun sosial.
2.  Lokasi usaha dan area layanan/pengiriman.
3.  Jenis mug yang tersedia, bahan, kapasitas, dan warna.
4.  Teknik cetak yang benar-benar digunakan.
5.  Harga, MOQ, variasi kuantitas, biaya desain, dan kemasan.
6.  Waktu produksi dan kapasitas harian/mingguan.
7.  Kebijakan pembayaran, revisi, pembatalan, retur, dan barang rusak.
8.  Foto produk/portofolio dan izin publikasinya.
9.  Jam layanan dan nama/identitas penulis konten.
10. Endpoint formulir jika formulir lead akan digunakan.


## 15. Referensi Resmi dan Catatan Versi

Dokumen ini disusun pada 21 Desember 2026. Pedoman SEO dan fitur mesin pencari dapat berubah; lakukan pemeriksaan ulang sebelum peluncuran.

- Google Search Central — SEO Starter Guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Google Search Central — Core Web Vitals: https://developers.google.com/search/docs/appearance/core-web-vitals
- Google Search Central — General Structured Data Guidelines: https://developers.google.com/search/docs/appearance/structured-data/sd-policies
- Schema.org — https://schema.org/
- Bootstrap Versions — https://getbootstrap.com/docs/versions/
- Bootstrap Blog — https://blog.getbootstrap.com/

**Catatan versi Bootstrap:** Bootstrap 5.3.9 merupakan rilis stabil terbaru yang ditampilkan pada dokumentasi resmi ketika dokumen ini dibuat. Bootstrap 6 masih alpha, jadi jangan gunakan untuk website produksi sebelum rilis stabil dan kompatibilitasnya terverifikasi.
