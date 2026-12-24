# Wisma Cendana — Design Specification

Landing page untuk hotel butik 12 kamar di Ubud, Gianyar, Bali.
Dokumen ini adalah sumber kebenaran untuk warna, tipografi, spacing, layout, motion, copy, dan larangan visual. Implementasi mengikuti dokumen ini, bukan sebaliknya.

---

## 1. Arah Desain

**Produk.** Wisma Cendana adalah rumah kayu Jawa tahun 1930 yang dipugar menjadi hotel butik 12 kamar di tepi sawah Ubud. Tamu memesan langsung: kamar, sarapan, dan waktu tenang.

**Karakter.** Tenang, tepat, sedikit hangat. Tidak mewah dengan kilau; mewah dengan ruang kosong dan material yang jujur.

**Dunia.** Cendana, kapur, jati, kunyit, dan tarum. Cahaya sore masuk lewat jalusi. Lantai batu yang dingin di telapak kaki. Aroma kayu yang tidak bisa difoto, jadi diganti tekstur dan irama halaman yang lambat.

**Momen.** Dua tempat halaman ini boleh kaya:
1. Hero: satu foto arsitektur penuh — pendopo, jalusi, dan cahaya sore — memenuhi layar dari tepi ke tepi.
2. Grid kamar: satu kamar besar dengan bidikan detail material (ukiran, linen, kuningan) sebagai jangkar visual.

**Signature.** **Garis canting** — garis rambut 1px di bawah setiap judul bagian yang tergambar dari kiri ke kanan sekali saat bagian masuk viewport, berakhir pada titik kecil 4px. Satu detail ini muncul konsisten di seluruh halaman dan tidak di tempat lain.

---

## 2. Referensi Dunia

Ambil komposisi, tempo, dan sikap. Jangan ambil layout, merek, atau aset.

| Referensi | Yang diambil | Yang tidak diambil |
|---|---|---|
| Aman (aman.com) | Foto penuh bleed, chrome hampir tak terlihat, wordmark serif kecil, navigasi menyatu ke gambar | Harga dan struktur resort |
| Rosewood (rosewoodhotels.com) | Irama editorial majalah, cerita panjang, ruang kosong besar | Grid kartu promo |
| Cheval Blanc (chevalblanc.com) | Art direction asimetris, palet sangat terbatas | Tipografi fashion yang terlalu dingin |
| Belmond (belmond.com) | Scroll sinematik, narasi per bagian | Video hero otomatis di semua perangkat |
| Capella (capellahotels.com) | Ketenangan, hierarki tipografi rendah hati | Layout tiga kolom seragam |
| Six Senses (sixsenses.com) | Kejujuran material, copy yang tidak menjual berlebihan | Ikon dan badge fitur |
| Hoshinoya (hoshinoya.com) | Musim, ruang Jepang, kesunyian | Estetika Jepang yang tidak relevan |
| Katamama / Potato Head Bali | Modern tropis, material lokal, keberanian proporsi | Warna jenuh dan pola ramai |
| Singita | Palet alam, fotografi sebagai konten utama | Tema safari |

Prinsip yang diadopsi dari semuanya: **foto adalah konten, UI adalah bingkai.** Semakin sedikit yang terlihat di chrome, semakin mahal terasa.

---

## 3. Color Tokens

Aturan anggaran: **90% piksel netral, maksimum 10% aksen.** Aksen tidak pernah menjadi latar bagian, tidak pernah menjadi warna teks paragraf, dan muncul maksimum 6 tempat per halaman.

### 3.1 Ramp netral — "kapur"

Netral hangat dengan sedikit cast zaitun-abu, diambil dari kapur tembok dan abu kayu. Bukan krem mentega, bukan abu netral tanpa suhu.

| Token | Hex | Pakai |
|---|---|---|
| `--kapur-50` | `#F7F5F0` | Latar halaman |
| `--kapur-100` | `#F1EEE6` | Permukaan terangkat, baris tabel bergantian |
| `--kapur-200` | `#E6E1D5` | Latar media, blok kutipan |
| `--kapur-300` | `#D3CCBC` | Garis pembatas kuat, titik canting |
| `--kapur-400` | `#A9A192` | Border input nonaktif, placeholder |
| `--kapur-500` | `#665F52` | Teks muted (meta, caption, legal). Diuji lolos AA di atas `--kapur-50` sampai `--kapur-200` |
| `--kapur-600` | `#5C564C` | Teks sekunder |
| `--kapur-700` | `#3A362F` | Teks pada tombol netral |
| `--kapur-800` | `#24211C` | Teks utama |
| `--kapur-900` | `#1B1915` | Bagian gelap, footer |

### 3.2 Aksen — "tarum"

Indigo tarum, pewarna batik. Satu aksen saja. Bukan terakota, bukan emas, bukan ungu.

| Token | Hex | Pakai |
|---|---|---|
| `--tarum-300` | `#8FA0C4` | Tautan dan garis pada latar gelap |
| `--tarum-500` | `#34456B` | Hover tombol utama |
| `--tarum-600` | `#26344F` | Tombol utama, focus ring, garis nav aktif, titik ketersediaan |
| `--tarum-700` | `#1B263B` | Tekan (pressed), teks aksen di latar terang bila perlu |

### 3.3 Kontras terukur

| Pasangan | Rasio | Status |
|---|---|---|
| `#24211C` pada `#F7F5F0` | 14.7:1 | Lolos AAA |
| `#5C564C` pada `#F7F5F0` | 6.7:1 | Lolos AA |
| `#665F52` pada `#F7F5F0` | 5.8:1 | Lolos AA |
| `#665F52` pada `#E6E1D5` | 4.8:1 | Lolos AA, kasus terketat muted |
| `#26344F` pada `#F7F5F0` | 11.4:1 | Lolos AAA |
| `#FFFFFF` pada `#26344F` | 12.5:1 | Lolos AAA |
| `#F1EEE6` pada `#1B1915` | 15.1:1 | Lolos AAA |
| `#8FA0C4` pada `#1B1915` | 6.7:1 | Lolos AA |

Teks di atas foto wajib memakai scrim netral `rgba(27, 25, 21, 0.42)` dan diuji ulang pada titik tergelap foto.

### 3.4 Di mana aksen boleh muncul

1. Isi tombol utama "Cek ketersediaan".
2. Garis bawah tautan nav yang aktif.
3. Titik 6px penanda "tersedia" pada daftar kamar.
4. Focus ring keyboard.
5. Satu angka penting di bagian pembuka (mis. "12 kamar").
6. Garis atas footer.

Selain enam ini: netral.

### 3.5 Aturan material

Kayu, kuningan, dan tarum hidup di **fotografi**, bukan di CSS. Tidak ada gradient kayu, tidak ada tekstur kuningan sebagai background, tidak ada pola batik sebagai dekorasi. Bila butuh bidang kayu, gunakan foto.

---

## 4. Tipografi

### 4.1 Pasangan

| Peran | Keluarga | Alasan |
|---|---|---|
| Display & judul | **Sentient** (Fontshare, variable, 200–700) | Serif editorial bersudut wedge, rendah kontras, tidak sekeras Playfair dan tidak sehangat Cormorant. Terasa dibuat, bukan diambil dari template. |
| Teks & UI | **Switzer** (Fontshare, variable, 100–900) | Grotesk netral dengan aperture terbuka dan angka rapi. Bersih tanpa menjadi Inter. |
| Angka & meta teknis | Switzer dengan `font-variant-numeric: tabular-nums` | Satu keluarga untuk teks; angka tetap sejajar kolom. |

Hanya dua keluarga. Tidak ada font ketiga.

Fallback bila Fontshare tidak dapat di-host: `Newsreader` untuk display, `Instrument Sans` untuk teks. Jangan jatuh ke `Inter`, `Poppins`, `Montserrat`, `Playfair Display`, atau `Lora`.

Self-host `.woff2` subset latin di `app/fonts/`, muat lewat `next/font/local` di `app/layout.tsx`, `font-display: swap`. Bobot yang di-host: Sentient 300, 400, 500 dan Switzer 400, 500. Variabel CSS dari Next: `--font-sentient` dan `--font-switzer`, dipetakan ke `--font-display` dan `--font-sans` di `app/globals.css`.

### 4.2 Skala

Skala fluid dengan `clamp()`. Angka adalah ukuran minimum (mobile) hingga maksimum (desktop ≥1280px).

| Token | Ukuran | Line-height | Tracking | Pakai |
|---|---|---|---|---|
| `--type-display` | `clamp(2.75rem, 6vw, 5.25rem)` | 0.98 | -0.02em | H1 hero |
| `--type-h1` | `clamp(2.25rem, 4vw, 3.5rem)` | 1.04 | -0.015em | Judul bagian besar |
| `--type-h2` | `clamp(1.75rem, 2.6vw, 2.5rem)` | 1.10 | -0.01em | Judul bagian |
| `--type-h3` | `clamp(1.25rem, 1.6vw, 1.5rem)` | 1.22 | 0 | Nama kamar, subjudul |
| `--type-lead` | `clamp(1.0625rem, 1.4vw, 1.1875rem)` | 1.65 | 0 | Paragraf pembuka |
| `--type-body` | `1.0625rem` (17px) | 1.70 | 0 | Teks isi |
| `--type-small` | `1rem` (16px) | 1.55 | 0 | Caption, catatan, teks isi terkecil |
| `--type-meta` | `0.8125rem` (13px) | 1.40 | 0.01em | Label form dan legal saja |

Bobot: **300** untuk display serif besar, **400** untuk teks, **500** untuk label dan tombol. Tidak ada 600–900. Hierarki dibangun dari ukuran dan warna, bukan ketebalan.

### 4.3 Aturan

- Sentence case di semua tempat, termasuk tombol dan label.
- Tidak ada label ALL CAPS dengan tracking lebar.
- Tidak ada huruf miring untuk penekanan. Kutipan memakai serif ukuran besar, bukan italic.
- Tracking negatif hanya untuk ukuran display ≥ 2.25rem. Teks kecil tidak pernah dirapatkan.
- Panjang baris: body maksimum 68ch, lead maksimum 60ch, judul panjang rata kiri tanpa batas ch.
- Teks isi minimal 16px. Hanya label form dan teks legal yang boleh 13px. Tidak ada teks di bawah 13px.
- Angka uang dan tanggal memakai satu format konsisten: `Rp 1.850.000` dan `12 Okt 2026`. Tidak ada campuran `Rp1,850,000`.
- Tidak ada gradient text, tidak ada text stroke, tidak ada bayangan teks.

---

## 5. Spacing & Grid

### 5.1 Skala 4px

| Token | Nilai | Pakai |
|---|---|---|
| `--space-1` | 4px | Nudge ikon, gap titik |
| `--space-2` | 8px | Gap label–nilai, gap inline |
| `--space-3` | 12px | Padding dalam chip, gap baris rapat |
| `--space-4` | 16px | Padding kontrol, gap paragraf rapat |
| `--space-5` | 24px | Gap antar paragraf, padding kartu mobile |
| `--space-6` | 32px | Padding kartu, gap grid mobile |
| `--space-7` | 48px | Jarak judul ke isi |
| `--space-8` | 64px | Padding bagian mobile |
| `--space-9` | 96px | Padding bagian tablet |
| `--space-10` | 128px | Padding bagian desktop |
| `--space-11` | 160px | Padding bagian hero dan bagian naratif utama |

Semua nilai kelipatan 4. Tidak ada `mt-[13px]`, `py-[11px]`, atau angka ganjil kecuali untuk sentuhan optis 2px pada kontrol kecil.

### 5.2 Irama bagian

| Breakpoint | Padding vertikal bagian | Gutter | Container |
|---|---|---|---|
| < 640px | 64px | 24px | 100% |
| 640–1023px | 96px | 40px | 100% |
| ≥ 1024px | 128px | 64px | 1280px |
| Hero & cerita | 160px | 64px | 1280px |

Media penuh bleed keluar container. Teks tidak pernah keluar container.

### 5.3 Grid

- Desktop: 12 kolom, gap 24px.
- Tablet: 8 kolom, gap 20px.
- Mobile: 4 kolom, gap 16px.
- Grid kamar asimetris: kamar utama 7 kolom, dua kamar kecil 5 kolom bertumpuk.
- Grid galeri: 5 gambar dengan span 5/3/4/4/7 — tidak seragam.

### 5.4 Radius & elevasi

| Token | Nilai |
|---|---|
| `--radius-control` | 2px |
| `--radius-panel` | 4px |
| `--radius-media` | 0 |

Tepi tajam adalah keputusan editorial, bukan kelalaian. Satu-satunya bayangan di halaman: booking bar yang melayang di tepi bawah hero, `0 24px 48px -32px rgba(27, 25, 21, 0.45)`. Tidak ada bayangan pada kartu, tombol, atau gambar.

---

## 6. Layout

### 6.1 Hero

```
┌──────────────────────────────────────────────────────────────┐
│  Wisma Cendana      Kamar  Cerita  Pengalaman  Lokasi   Pesan │
│                                                              │
│                                                              │
│   Dua belas kamar.                                           │
│   Satu kebun cendana.                                        │
│                                                              │
│   Rumah Jawa 1930 di tepi sawah Ubud,                        │
│   dirawat ulang dengan jati dan kapur.                       │
│                                                              │
│   [ Cek ketersediaan ]   Lihat kamar                         │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐  │
│  │ Check-in    Check-out    Tamu        [ Cari kamar ]    │  │
│  └────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────┘
   foto penuh bleed, subjek di kanan, ruang kosong di kiri
```

- Hero setinggi `100svh` (bukan `100vh`) dengan minimum 640px.
- Foto mengisi seluruh area. Subjek (pendopo/jalusi) di dua pertiga kanan. Blok teks di kiri, pada bagian foto yang sengaja dikosongkan, sedikit di atas titik tengah optis.
- Headline maksimum tiga baris, rata kiri.
- Satu aksi utama, satu aksi sekunder berbentuk tautan teks. Tidak ada tombol ketiga.
- Booking bar menempel di tepi bawah, menembus batas hero ke bagian berikutnya sebanyak 32px.

### 6.2 Urutan bagian

1. Navigasi
2. Hero + booking bar
3. Pembuka (satu paragraf + tiga fakta tenang)
4. Kamar (grid asimetris, 3 kamar)
5. Cerita material (teks + satu foto detail)
6. Pengalaman (4 baris berderet, garis rambut, tanpa ikon)
7. Galeri (5 foto, caption saat hover)
8. Lokasi (alamat + jarak jalan kaki)
9. Satu kutipan tamu (serif besar, tanpa avatar)
10. Footer gelap

### 6.3 Navigasi

- Tinggi 72px desktop, 64px mobile.
- Wordmark "Wisma Cendana" dalam Sentient 400, 20px, tracking 0.
- Tautan dalam Switzer 400, 15px, jarak 32px.
- Satu tombol "Pesan" (aksen) di kanan, ditambah tautan tenang "ID / EN".
- Transparan di atas hero, berubah ke `--kapur-50` dengan garis rambut setelah 80px scroll. Transisi 180ms.
- Mobile: semua tautan masuk satu tombol menu. Menu membuka panel penuh `--kapur-50`, bukan dropdown.

### 6.4 Kamar

Setiap kamar: nomor kamar kecil (bukan 01/02/03 dekoratif — ini nomor kamar nyata), nama, satu baris ukuran dan kapasitas, harga per malam, dan tautan "Lihat kamar". Nomor kamar adalah urutan nyata, jadi boleh bernomor.

---

## 7. Motion

Prinsip: gerak menjawab, bukan menghibur. Satu kurva, empat durasi, satu momen masuk.

### 7.1 Token

| Token | Nilai |
|---|---|
| `--ease-settled` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `--ease-quiet` | `cubic-bezier(0.4, 0, 0.2, 1)` |
| `--dur-feedback` | 120ms |
| `--dur-hover` | 180ms |
| `--dur-state` | 320ms |
| `--dur-draw` | 900ms |
| `--dur-reveal` | 1200ms |
| `--dur-settle` | 1400ms |

### 7.2 Empat animasi inti

**1. Kapur terbuka (hero, sekali saat muat).**
Foto hero muncul dengan `clip-path: inset(0 0 0 100%)` → `inset(0)`, 1400ms `--ease-settled`, disertai skala 1.04 → 1. Tidak ada fade opacity pada foto; tirai membuka, bukan muncul.

**2. Baris judul naik (sekali, mengikuti nomor 1).**
Setiap baris headline berada dalam `overflow: hidden`, lalu `translateY(110%)` → `0` selama 900ms, jeda 240ms setelah tirai mulai, stagger 90ms antar baris.

**3. Garis canting (signature, sekali per bagian).**
Garis 1px `--kapur-300` di bawah judul bagian: `transform: scaleX(0)` origin kiri → `scaleX(1)`, 900ms `--ease-settled`. Titik 4px di ujung kanan muncul 120ms setelah garis selesai. Dipicu `IntersectionObserver` pada 60% visibilitas, lalu observer dilepas. Tidak pernah berulang.

**4. Tirai gambar (sekali per gambar).**
Gambar ruang dan galeri: `clip-path: inset(0 14% 0 0)` → `inset(0)`, 1200ms, hanya `transform` dan `clip-path`. Tidak ada parallax, tidak ada scroll-jacking.

### 7.3 Interaksi

| Aksi | Gerak |
|---|---|
| Hover tautan | Warna ke `--tarum-600`, 180ms |
| Hover tombol | Latar ke `--tarum-500`, 180ms |
| Tekan tombol | `scale(0.99)`, 120ms |
| Hover gambar kamar | Gambar `scale(1.02)`, 600ms, transform saja |
| Hover caption galeri | Caption naik 8px dan opacity 0 → 1, 180ms |
| Fokus input | Garis bawah mengisi `--tarum-600` kiri ke kanan, 180ms |
| Nav setelah scroll | Latar dan garis rambut, 180ms |
| Menu mobile | Panel fade + naik 12px, 320ms |

Tidak ada `transition-all`. Setiap transisi menyebut properti: `transition-property: color, background-color, border-color, opacity, transform, clip-path`.

### 7.4 Reduced motion

`@media (prefers-reduced-motion: reduce)`: semua `clip-path`, `scale`, dan `translate` dihapus. Garis canting langsung tampil penuh. Durasi 1ms. Halaman tetap terbaca lengkap tanpa animasi.

### 7.5 Video

Hero video hanya jika tersedia footage 8–12 detik tanpa gerak kamera cepat: `muted`, `playsinline`, `loop`, poster wajib. Dimatikan pada `prefers-reduced-motion` dan `save-data`. Default halaman adalah fotografi, bukan video.

---

## 8. Copy

Suara: tenang, spesifik, tanpa menjual. Menulis seperti concierge yang sudah lama bekerja di sana.

**Contoh headline hero**
> Dua belas kamar.
> Satu kebun cendana.

**Contoh lead**
> Rumah Jawa tahun 1930 di tepi sawah Ubud. Jati aslinya kami pertahankan, dinding kapurnya kami buat ulang, dan halamannya kami biarkan lambat.

**Contoh nama kamar**
> Kamar Cendana, 34 m², teras menghadap kebun.

Aturan:

- Tanpa tanda seru.
- Tanpa kata hype: supercharge, seamless, unlock, magis, revolusioner, AI-powered.
- Tanpa klaim tak terverifikasi seperti "dicintai 10.000 tamu" atau "10x lebih cepat". Angka yang dipakai harus berasal dari data properti: jumlah kamar, tahun bangunan, jarak jalan kaki, jam sarapan.
- Judul pendek tanpa titik. Paragraf penuh memakai titik.
- Tombol menyebut hasil: "Cek ketersediaan", "Pesan kamar", "Kirim pertanyaan". Bukan "Submit" atau "Selengkapnya".
- Nama aksi konsisten dari tombol sampai konfirmasi.
- Nama hal memakai bahasa tamu: "Sarapan", bukan "F&B package".
- Empty state dan error memberi arah: "Tanggal ini penuh. Coba 14–16 Oktober, masih ada dua kamar."

---

## 9. Larangan Visual (Anti-AI Slop)

Daftar ini mengikat. Satu pelanggaran berarti revisi.

### Warna
- Tidak ada gradient hue apa pun, termasuk gradient ungu-biru, gradient emas, dan gradient pada tombol.
- Tidak ada gradient text.
- Tidak ada glow, neon border, colored shadow, atau radial wash di belakang konten.
- Tidak ada `#0B0B0B` atau `#111111` sebagai pengganti hitam. Hitam hangat: `#24211C` dan `#1B1915`.
- Tidak ada aksen terakota `#D97757` atau krem `#F4F1EA` persis — dua nilai itu penanda halaman hasil generator.
- Tidak ada permukaan berwarna (latar oranye, hijau, biru). Warna hidup di foto dan aksen.

### Tipografi
- Tidak ada `Inter`, `Poppins`, `Montserrat`, `Playfair Display`, `Lora`, atau `Cormorant` sebagai pilihan utama.
- Tidak ada label ALL CAPS dengan letter-spacing lebar di atas setiap judul.
- Tidak ada penekanan satu kata di judul dengan italic, bold, atau warna berbeda.
- Tidak ada huruf miring untuk penekanan.
- Tidak ada bobot 700–900.
- Tidak ada tracking negatif pada teks di bawah 18px.

### Komponen
- Tidak ada sederet kartu identik dengan radius sama dan bayangan abu-abu `rgba(0,0,0,.1)` yang sama.
- Tidak ada `border-radius: 9999px` pada semua elemen.
- Tidak ada badge `New`, `PRO`, `Beta`, `✨`, atau label hype.
- Tidak ada emoji sebagai ikon atau hiasan label.
- Tidak ada ikon di setiap judul kartu. Ikon hanya jika menggantikan kata dan mengurangi kebingungan.
- Tidak ada panah `→` ditempel di ujung teks tombol atau tautan.
- Tidak ada meta string bergabung dengan titik tengah: `Ubud · Bali · 1998`.
- Tidak ada garis pemisah dekoratif yang tidak membawa informasi.
- Tidak ada nomor 01/02/03 kecuali urutan nyata seperti nomor kamar.

### Layout
- Tidak ada hero yang seluruhnya ditumpuk dan ditengahkan tanpa visual.
- Tidak ada tiga kartu fitur seragam di bawah hero.
- Tidak ada bagian yang seluruhnya rata tengah kecuali satu kutipan pendek.
- Tidak ada teks di atas bagian foto yang ramai. Teks hanya di area yang dikosongkan untuk itu.
- Tidak ada pita kosong mati di bawah hero. Komposisi pertama harus utuh.

### Motion
- Tidak ada `animate-pulse`, `animate-ping`, shimmer, atau breathing glow pada elemen yang tidak live.
- Tidak ada parallax, scroll-jacking, cursor follower, atau marquee.
- Tidak ada `hover:scale` pada kartu, tidak ada kartu terangkat saat hover.
- Tidak ada `transition-all`.
- Tidak ada animasi loop tanpa alasan. Satu-satunya loop yang diizinkan adalah video hero opsional.
- Tidak ada animasi yang menggerakkan `width`, `height`, `top`, `left`, `margin`, atau blur besar.

### Visual & Aset
- Tidak ada blob glossy, orb, nebula, kubus mengambang, grid bercahaya, otak holografik, atau robot.
- Tidak ada foto stok dengan staf tersenyum ke kamera, tamu melompat di kolam, atau drone sawah yang sudah dipakai semua villa Bali.
- Tidak ada placeholder berlabel `[Gambar di sini]` atau `123,456`.
- Tidak ada pola batik, ukiran, atau tekstur kayu sebagai background CSS. Material hanya lewat fotografi.

### Copy
- Tidak ada tanda seru.
- Tidak ada "Selamat datang kembali, [nama] 👋".
- Tidak ada klaim tanpa bukti.
- Tidak ada data palsu berbentuk `[X]`.

---

## 10. Art Direction Fotografi

- Cahaya alami sore, 16.00–18.00. Tidak ada flash langsung.
- Palet foto: jati gelap, kapur pucat, kuningan kusam, tarum, hijau sawah yang diredupkan.
- Subjek: arsitektur, material, tekstur, tangan yang bekerja, sarapan di teras, koridor kosong. Manusia boleh ada, tetapi tidak menatap kamera.
- Crop: 3:2 untuk hero dan lebar, 4:5 untuk potret kamar, 1:1 untuk detail material.
- Grading: kontras rendah, highlight lembut, grain halus. Tidak ada filter HDR, tidak ada saturasi tinggi, tidak ada tint ungu.
- Setiap foto punya `alt` deskriptif dalam bahasa Indonesia.

---

## 11. Aksesibilitas & Performa

- `lang="id"` pada `<html>`.
- Focus ring: `outline: 2px solid var(--tarum-600); outline-offset: 2px`. Tidak pernah `outline: none` tanpa pengganti.
- Target sentuh minimum 44×44px.
- Kontras teks minimum 4.5:1, teks besar minimum 3:1. Tabel di bagian 3.3 adalah acuan.
- Semua gambar punya `alt`. Gambar dekoratif memakai `alt=""`.
- Form booking memakai `<label>` nyata, bukan placeholder sebagai label.
- Navigasi keyboard penuh; menu mobile mengelola fokus dan `Escape`.
- `prefers-reduced-motion` dihormati di seluruh halaman.
- Format gambar AVIF dengan fallback WebP. Hero LCP ≤ 180KB. `srcset` dan `sizes` wajib.
- JavaScript hanya untuk: toggle menu, IntersectionObserver reveal, validasi form. Target < 10KB.
- Tidak ada layout shift: semua media punya `width`, `height`, atau `aspect-ratio`.

---

## 12. Kontrak Implementasi

```css
:root {
  /* Netral — kapur */
  --kapur-50:  #F7F5F0;
  --kapur-100: #F1EEE6;
  --kapur-200: #E6E1D5;
  --kapur-300: #D3CCBC;
  --kapur-400: #A9A192;
  --kapur-500: #665F52;
  --kapur-600: #5C564C;
  --kapur-700: #3A362F;
  --kapur-800: #24211C;
  --kapur-900: #1B1915;

  /* Aksen — tarum */
  --tarum-300: #8FA0C4;
  --tarum-500: #34456B;
  --tarum-600: #26344F;
  --tarum-700: #1B263B;

  /* Peran */
  --surface: var(--kapur-50);
  --surface-raised: var(--kapur-100);
  --surface-sunken: var(--kapur-200);
  --surface-inverse: var(--kapur-900);
  --text-primary: var(--kapur-800);
  --text-secondary: var(--kapur-600);
  --text-muted: var(--kapur-500);
  --text-inverse: var(--kapur-100);
  --border-hairline: rgba(36, 33, 28, 0.12);
  --border-strong: var(--kapur-300);
  --accent: var(--tarum-600);
  --accent-hover: var(--tarum-500);
  --accent-pressed: var(--tarum-700);
  --accent-on-dark: var(--tarum-300);

  /* Spacing */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 24px;
  --space-6: 32px;
  --space-7: 48px;
  --space-8: 64px;
  --space-9: 96px;
  --space-10: 128px;
  --space-11: 160px;

  /* Radius */
  --radius-control: 2px;
  --radius-panel: 4px;
  --radius-media: 0;

  /* Motion */
  --ease-settled: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-quiet: cubic-bezier(0.4, 0, 0.2, 1);
  --dur-feedback: 120ms;
  --dur-hover: 180ms;
  --dur-state: 320ms;
  --dur-draw: 900ms;
  --dur-reveal: 1200ms;
  --dur-settle: 1400ms;

  /* Tipografi */
  --font-display: "Sentient", "Newsreader", Georgia, serif;
  --font-sans: "Switzer", "Instrument Sans", system-ui, sans-serif;
}
```

---

## 13. Checklist Sebelum Rilis

- [ ] Aksen muncul ≤ 6 tempat, tidak ada bagian berlatar aksen.
- [ ] Semua spacing kelipatan 4.
- [ ] Hanya dua keluarga font, bobot 300–500.
- [ ] Tidak ada gradient, glow, blob, atau gradient text.
- [ ] Tidak ada emoji di antarmuka.
- [ ] Tidak ada label ALL CAPS bertracking lebar.
- [ ] Tidak ada kartu seragam dengan bayangan sama.
- [ ] Satu aksi utama dan maksimal satu aksi sekunder di hero.
- [ ] Hero terisi penuh tanpa pita kosong.
- [ ] Garis canting muncul sekali per bagian, tidak berulang.
- [ ] Tidak ada parallax, scroll-jacking, atau `transition-all`.
- [ ] `prefers-reduced-motion` diuji dan halaman tetap utuh.
- [ ] Semua pasangan teks lolos 4.5:1.
- [ ] Focus ring terlihat di semua kontrol.
- [ ] `lang="id"`, semua gambar punya `alt`.
- [ ] Tidak ada klaim angka tanpa sumber properti.
- [ ] Jika nama "Wisma Cendana" diganti hotel lain, halaman ini masih cocok? Jika ya, dorong arah lebih jauh di copy, foto, dan garis canting.
