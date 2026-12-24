# Wisma Cendana: Struktur Section & Draf Copy

Turunan langsung dari `design.md`. Warna, tipografi, spacing, motion, dan larangan visual tidak diulang di sini; dokumen ini hanya mengatur urutan bagian, isi, dan kata.

Aturan copy yang mengikat seluruh dokumen ini:

- Tanpa em dash dan tanpa en dash. Rentang ditulis dengan tanda hubung: `12-16 Oktober`.
- Tanpa kata klise. Daftar larangan ada di bagian 10.
- Judul, label, tombol, dan caption tanpa titik di akhir.
- Paragraf penuh memakai titik.
- Semua angka berasal dari data properti. Angka bertanda `*` wajib dikonfirmasi pemilik sebelum rilis.
- Sentence case. Tidak ada ALL CAPS.

---

## 1. Peta Section

Brief menyebut tujuh bagian. `design.md` menyebut sepuluh. Pemetaannya:

| Brief | design.md | Keputusan |
|---|---|---|
| Navbar | Navigasi | Sama |
| Hero | Hero + booking bar | Sama, booking bar masuk hero |
| Tentang / Suasana | Pembuka + Cerita material + Galeri | Digabung jadi satu bagian bernarasi |
| Pilihan Kamar | Kamar | Sama |
| Fasilitas | Pengalaman | Diganti nama sesuai brief, isi tetap baris tanpa ikon |
| Lokasi & Kontak | Lokasi | Ditambah form pertanyaan |
| Footer | Footer | Sama |
| (tidak diminta) | Kutipan tamu | Opsional, slot disiapkan, tidak wajib |

Urutan final:

| # | Bagian | `id` | Tujuan | Aksi |
|---|---|---|---|---|
| 1 | Navbar | `nav` | Navigasi tenang, satu aksi | Pesan |
| 2 | Hero | `hero` | Menyebut apa dan di mana dalam dua baris | Cek ketersediaan |
| 3 | Suasana | `suasana` | Membuktikan rumahnya nyata dan tua | Lihat kamar |
| 4 | Kamar | `kamar` | Tiga pilihan, harga dan ketersediaan jelas | Pesan kamar |
| 5 | Fasilitas | `fasilitas` | Menghapus pertanyaan sebelum tamu bertanya | Tidak ada |
| 6 | Lokasi & Kontak | `lokasi` | Jarak, alamat, dan cara menghubungi | Kirim pertanyaan |
| 7 | Footer | `footer` | Kontak, kebijakan, surat | Kirim |

Satu halaman, satu aksi utama per bagian. Tidak ada dua tombol bersaing di bagian mana pun.

---

## 2. Navbar

**Layout.** Tinggi 72px desktop, 64px mobile. Wordmark kiri, tautan tengah, aksi kanan. Transparan di atas hero, menjadi `--kapur-50` dengan garis rambut setelah 80px scroll.

**Komponen.** Wordmark, empat tautan, pemilih bahasa, satu tombol, satu tombol menu di mobile.

| Elemen | Copy | Catatan |
|---|---|---|
| Wordmark | Wisma Cendana | Sentient 400, 20px |
| Tautan 1 | Kamar | menuju `#kamar` |
| Tautan 2 | Suasana | menuju `#suasana` |
| Tautan 3 | Fasilitas | menuju `#fasilitas` |
| Tautan 4 | Lokasi | menuju `#lokasi` |
| Bahasa | ID / EN | EN belum aktif, `aria-disabled="true"`, tidak disembunyikan |
| Tombol | Pesan | Aksen `--tarum-600`, radius 2px |
| Menu mobile | Menu | `aria-expanded`, `aria-controls` |
| Tutup menu | Tutup | Mengembalikan fokus ke tombol Menu |

**Aturan.** Tautan aktif memakai garis bawah aksen 1px, bukan warna teks berbeda. Tidak ada ikon di navbar. Tidak ada badge.

---

## 3. Hero

**Layout.** Foto penuh bleed, tinggi `100svh` minimum 640px. Subjek di dua pertiga kanan. Blok teks di kiri pada area foto yang dikosongkan. Booking bar menempel di tepi bawah, menembus batas hero 32px.

**Motion.** Tirai kapur membuka 1400ms, lalu tiga baris judul naik dengan stagger 90ms. Sekali saja.

### 3.1 Copy

**H1, dua baris**

```
Dua belas kamar.
Satu kebun cendana.
```

**Lead, maksimal dua baris di desktop**

```
Rumah Jawa tahun 1930 di tepi sawah Ubud. Jati aslinya masih berdiri,
dinding kapurnya kami buat ulang.
```

**Aksi**

| Peran | Copy | Tujuan |
|---|---|---|
| Utama | Cek ketersediaan | Membuka booking bar, fokus ke field Check-in |
| Sekunder | Lihat kamar | Menuju `#kamar` |

Tidak ada tombol ketiga. Tidak ada tautan "scroll" atau panah ke bawah.

### 3.2 Booking bar

| Field | Label | Nilai awal | Catatan |
|---|---|---|---|
| 1 | Check-in | 12 Okt 2026 | `type="date"`, format tampil `12 Okt 2026` |
| 2 | Check-out | 14 Okt 2026 | Minimum satu malam setelah check-in |
| 3 | Tamu | 2 dewasa | Select, opsi 1 sampai 4 dewasa, 0 sampai 2 anak |
| 4 | Aksi | Cari kamar | Aksen, radius 2px, tinggi 48px |

Helper di bawah bar, 13px muted:

```
Pesan langsung ke resepsionis, tanpa biaya perantara.*
```

`*` kebijakan properti, konfirmasi sebelum rilis.

**Keadaan bar.**

| Keadaan | Copy |
|---|---|
| Check-out lebih awal dari check-in | Tanggal keluar harus setelah tanggal masuk |
| Tanggal penuh | Tanggal ini penuh. Coba 14-16 Oktober, masih ada dua kamar. |
| Field kosong saat submit | Isi tanggal masuk dan tanggal keluar |

### 3.3 Alt foto hero

```
Pendopo kayu jati dengan lantai batu, cahaya sore masuk lewat jalusi, kebun cendana di belakang
```

---

## 4. Suasana

**Layout.** Dua kolom asimetris: teks 5 kolom, foto 6 kolom, sisa 1 kolom kosong. Di bawahnya tiga fakta berderet dengan garis rambut atas, lalu strip tiga foto detail.

**Motion.** Garis canting di bawah judul, sekali. Tirai gambar pada foto utama dan strip.

### 4.1 Copy

**Judul bagian**

```
Rumah 1930 di Sanggingan
```

**Paragraf 1**

```
Bangunan ini dulu rumah keluarga, didirikan 1930 di Sanggingan. Kami tidak
merobohkannya. Empat belas pintu jati aslinya masih dipakai, beberapa di
antaranya sudah tidak rata.
```

**Paragraf 2**

```
Dinding lama diganti kapur baru dengan campuran yang sama, pasir dan batu
apung. Lantainya batu paras yang tetap dingin sampai sore. Yang kami
tambahkan hanya kamar mandi di tiap kamar dan satu dapur di belakang.
```

**Tiga fakta**

| Angka | Label |
|---|---|
| 1930 | Tahun rumah berdiri |
| 12 | Kamar, semuanya punya teras sendiri |
| 40 | Pohon di halaman, termasuk tiga cendana |

Angka `12` memakai warna aksen. Dua angka lain memakai `--kapur-800`. Ini satu dari enam tempat aksen di halaman.

**Strip foto, tiga gambar**

| Caption | Alt |
|---|---|
| Pintu jati nomor 7, engselnya masih asli | Pintu kayu jati dengan engsel kuningan tua dan cat putih yang mengelupas di tepi |
| Kapur baru, campuran pasir dan batu apung | Dinding kapur putih kasar dengan bayangan jalusi jatuh miring |
| Tiga cendana di halaman belakang, ditanam 1974 | Tiga batang pohon cendana tinggi di halaman berumput, cahaya sore dari samping |

**Tautan penutup**

```
Lihat semua kamar
```

---

## 5. Pilihan Kamar

**Layout.** Grid asimetris 12 kolom. Kamar 3 mengambil 7 kolom dengan foto besar. Kamar 7 dan Kamar 11 bertumpuk di 5 kolom. Di mobile, semua bertumpuk dengan urutan 3, 7, 11.

**Komponen per kamar.** Nomor kamar, nama, satu baris ukuran dan kapasitas, dua kalimat deskripsi, harga per malam, status ketersediaan, tautan.

**Motion.** Tirai gambar sekali per foto. Hover hanya mengubah skala gambar 1.02 dan warna tautan.

### 5.1 Copy

**Judul bagian**

```
Tiga dari dua belas
```

**Subjudul**

```
Setiap kamar punya kamar mandi sendiri dan teras yang menghadap ke luar.
```

---

**Kamar 3**

```
Kamar 3, Cendana
34 m², tempat tidur king, teras menghadap kebun

Kamarnya di sayap timur, bekas ruang tamu keluarga. Jendela besar
menghadap kebun dan tiga pohon cendana.

Rp 1.850.000 per malam, termasuk sarapan untuk dua orang
Tersedia 12-16 Oktober
Pesan kamar 3
```

---

**Kamar 7**

```
Kamar 7, Jati
28 m², tempat tidur queen, jalusi menghadap kolam

Di sisi kolam, dengan jalusi kayu yang bisa dibuka penuh. Pagi hari
cahayanya masuk dari timur, sore dari barat.

Rp 1.450.000 per malam, termasuk sarapan untuk dua orang
Tersedia 14-18 Oktober
Pesan kamar 7
```

---

**Kamar 11**

```
Kamar 11, Loteng
42 m², tempat tidur king, dua jendela atap

Bekas loteng penyimpanan, sekarang kamar paling luas di rumah ini. Dua
jendela atap untuk melihat bintang, tirai tebal kalau ingin gelap total.

Rp 2.400.000 per malam, termasuk sarapan untuk dua orang
Tersisa satu untuk 12-14 Oktober
Pesan kamar 11
```

---

**Status ketersediaan**

| Keadaan | Teks | Penanda |
|---|---|---|
| Ada kamar | Tersedia 12-16 Oktober | Titik aksen 6px |
| Sisa satu | Tersisa satu untuk 12-14 Oktober | Titik aksen 6px |
| Penuh | Penuh untuk tanggal ini | Tanpa titik, teks muted |
| Tanggal belum dipilih | Pilih tanggal untuk melihat ketersediaan | Tanpa titik |

**Alt foto kamar**

| Kamar | Alt |
|---|---|
| 3 | Kamar dengan tempat tidur king, seprai linen putih, jendela besar menghadap kebun |
| 7 | Kamar dengan jalusi kayu terbuka, kolam terlihat di luar, lantai batu paras |
| 11 | Loteng dengan dua jendela atap, balok kayu jati terlihat di langit-langit |

---

## 6. Fasilitas

**Layout.** Dua kelompok baris. Setiap baris: nama di kolom kiri, keterangan di kolom tengah, waktu atau harga di kolom kanan. Garis rambut 1px antar baris. Tanpa ikon, tanpa kartu, tanpa bayangan.

**Motion.** Garis canting sekali di bawah judul. Baris tidak beranimasi saat scroll.

### 6.1 Copy

**Judul bagian**

```
Fasilitas
```

**Subjudul**

```
Empat hal sudah termasuk. Dua bisa dipesan sebelum datang.
```

### Sudah termasuk

| Nama | Keterangan | Waktu |
|---|---|---|
| Sarapan | Nasi campur, telur, buah potong, dan kopi Bali. Bisa di teras kamar atau di pendopo. | 07.00-10.00 |
| Kolam | Panjang 12 meter, kedalaman 1,4 meter. Handuk ada di sebelah kanan tangga. | 06.00-22.00 |
| Sepeda | Empat sepeda, dua ukuran. Ke Pasar Ubud sekitar 18 menit. | Sepanjang hari |
| Perpustakaan | Rak di ruang depan. Buku tentang Bali dan arsitektur, sisanya novel yang ditinggal tamu. | Sepanjang hari |

### Bisa dipesan

| Nama | Keterangan | Harga |
|---|---|---|
| Pijat di kamar | Enam puluh menit, minyak kelapa dan kayu manis. Pesan sehari sebelumnya. | Rp 250.000 |
| Antar jemput bandara | Bandara Ngurah Rai, 38 km, sekitar 75 menit. Mobil pendingin, satu kali jalan. | Rp 350.000 |

**Catatan kaki**

```
Resepsionis buka 07.00-22.00. Di luar jam itu, telepon tetap dijawab.
```

Tidak ada ikon di baris mana pun. Tidak ada label "termasuk" berulang.

---

## 7. Lokasi & Kontak

**Layout.** Kiri: alamat dan jarak jalan kaki. Kanan: form pertanyaan. Peta statis selebar container di bawah keduanya, dengan tautan ke Google Maps. Form memakai label nyata di atas field.

**Motion.** Garis canting sekali. Fokus field mengisi garis bawah aksen 180ms.

### 7.1 Copy

**Judul bagian**

```
Sanggingan, Ubud
```

**Alamat**

```
Wisma Cendana
Jalan Raya Sanggingan, Ubud
Gianyar, Bali 80571
```

**Jarak**

| Tujuan | Jarak | Waktu |
|---|---|---|
| Museum Neka | 600 m | 8 menit jalan kaki |
| Pasar Ubud | 1,4 km | 18 menit jalan kaki |
| Monkey Forest | 2,1 km | 26 menit jalan kaki |
| Bandara Ngurah Rai | 38 km | 75 menit berkendara |

**Kontak**

| Saluran | Isi |
|---|---|
| Telepon | +62 361 000 000 |
| WhatsApp | +62 812 0000 0000 |
| Email | kamar@wismacendana.example |
| Resepsionis | 07.00-22.00 WITA |

Catatan: kontak di atas masih dummy. Ganti dengan kontak resmi sebelum rilis.

**Jam**

| Hal | Waktu |
|---|---|
| Check-in | mulai 14.00 |
| Check-out | sampai 12.00 |
| Sarapan | 07.00-10.00 |

**Form pertanyaan**

| Elemen | Copy |
|---|---|
| Judul form | Kirim pertanyaan |
| Helper | Kami balas dalam satu hari kerja. |
| Label 1 | Nama |
| Label 2 | Email |
| Label 3 | Tanggal menginap |
| Label 4 | Pertanyaan |
| Placeholder pertanyaan | Misalnya: apakah kamar 3 bisa untuk tiga orang |
| Tombol | Kirim pertanyaan |
| Sukses | Pertanyaan terkirim. Kami balas ke email dalam satu hari kerja. |
| Error email | Email belum benar. Periksa lagi. |
| Error nama | Isi nama supaya kami tahu harus memanggil siapa. |
| Error kosong | Isi pertanyaan dulu sebelum dikirim. |

Placeholder hanya untuk contoh isi, bukan pengganti label. Tidak ada field yang wajib ditandai dengan tanda bintang. Semua wajib, dan itu ditulis di helper: "Semua kolom wajib diisi."

**Tautan peta**

```
Buka di Google Maps
```

Alt peta statis:

```
Peta jalan Sanggingan, Ubud, dengan penanda Wisma Cendana di sisi barat Jalan Raya Sanggingan
```

---

## 8. Footer

**Layout.** Latar `--kapur-900`, teks `--kapur-100`, garis atas 1px aksen. Empat kolom: identitas, tautan, kontak, surat. Baris legal di bawah dengan garis rambut.

### 8.1 Copy

**Identitas**

```
Wisma Cendana
Dua belas kamar di Sanggingan, Ubud.
```

**Kolom Menginap**

```
Kamar
Suasana
Fasilitas
Lokasi
```

**Kolom Hubungi**

```
+62 361 000 000
kamar@wismacendana.example
WhatsApp
Instagram
```

**Kolom Surat**

```
Surat dari Wisma
Empat kali setahun. Tentang panen, perbaikan, dan kamar yang kosong.
[ Email Anda ]
[ Kirim ]
```

Sukses: `Terkirim. Sampai ketemu di surat berikutnya.`
Error: `Email belum benar. Periksa lagi.`

**Baris legal**

```
© 2026 Wisma Cendana
Kebijakan privasi
Syarat pemesanan
ID / EN
```

Tidak ada kolom "Perusahaan" berisi tautan kosong. Tidak ada ikon sosial berderet. Instagram cukup satu tautan teks.

---

## 9. Mikrocopy Lintas Halaman

| Tempat | Copy |
|---|---|
| `title` halaman | Wisma Cendana, 12 kamar di Sanggingan, Ubud |
| `meta description` | Hotel butik 12 kamar di rumah Jawa tahun 1930, Jalan Raya Sanggingan, Ubud. Pesan langsung ke resepsionis. |
| Tombol lewati navigasi | Lewati ke konten |
| Label navigasi | Navigasi utama |
| Konfirmasi pesanan | Pesanan diterima. Resepsionis mengirim detail pembayaran hari ini. |
| Halaman 404 | Halaman ini tidak ada. Kembali ke beranda, atau lihat kamar yang tersedia. |
| Gambar gagal dimuat | Foto gagal dimuat |

---

## 10. Kata yang Dilarang

Ganti dengan fakta. Bukan dengan sinonim yang sama klisenya.

| Jangan | Pakai |
|---|---|
| menghadirkan, mempersembahkan | (hapus, langsung ke subjek) |
| memukau, menawan, memikat | (hapus, tunjukkan fotonya) |
| tak terlupakan, pengalaman berkesan | sebut apa yang terjadi: "sarapan di teras pukul tujuh" |
| oase, surga tersembunyi, permata tersembunyi | sebut lokasi: "Sanggingan, 1,4 km dari Pasar Ubud" |
| perpaduan sempurna, harmoni, keseimbangan | sebut material: "jati, kapur, batu paras" |
| menyatu dengan alam | sebut jarak dan pemandangan: "teras menghadap kebun" |
| manjakan diri, relaksasi total, lepas penat | sebut layanan: "pijat 60 menit, Rp 250.000" |
| autentik, eksklusif, premium, mewah | sebut angka dan tahun: "rumah 1930, 12 kamar" |
| selami, jelajahi, nikmati | sebut aksi: "jalan 18 menit ke Pasar Ubud" |
| dirancang dengan cermat, dikurasi | sebut siapa dan kapan: "dipugar 2019 oleh arsitek Yogyakarta"* |
| seamless, unlock, AI-powered, supercharge | (hapus) |
| hidden gem | (hapus) |
| Selamat datang di Wisma Cendana | langsung ke isi |

Tanda baca terlarang: tanda seru, em dash, dan en dash.

---

## 11. Konsistensi Aksi

Satu tindakan, satu nama, dari tombol sampai konfirmasi.

| Langkah | Copy | Catatan |
|---|---|---|
| Navbar | Pesan | Membuka booking bar |
| Hero | Cek ketersediaan | Membuka booking bar, fokus ke Check-in |
| Booking bar | Cari kamar | Menampilkan kamar yang tersedia |
| Kartu kamar | Pesan kamar 3 | Membuka ringkasan pesanan |
| Ringkasan | Lanjutkan ke pembayaran | Bukan "Submit" |
| Konfirmasi | Pesanan diterima | Bukan "Berhasil" |

---

## 12. Batas Panjang

Batas ini menjaga tipografi dari `design.md` tetap utuh.

| Elemen | Maksimum |
|---|---|
| Baris H1 | 26 karakter |
| Judul bagian | 32 karakter |
| Subjudul | 90 karakter |
| Lead hero | 160 karakter |
| Deskripsi kamar | 190 karakter, dua kalimat |
| Keterangan fasilitas | 110 karakter |
| Caption foto | 60 karakter |
| Label tombol | 22 karakter |

---

## 13. Angka yang Wajib Dikonfirmasi

Semua angka di dokumen ini adalah draf yang masuk akal, bukan hasil survei. Konfirmasi sebelum rilis:

- Tahun 1930, tahun 1974, dan tahun pemugaran.
- Jumlah pintu jati, jumlah pohon, dan luas halaman.
- Tarif tiga kamar dan tarif antar jemput.
- Jarak dan waktu tempuh ke empat tujuan.
- Nomor telepon, WhatsApp, dan email.
- Jam resepsionis, kolam, dan sarapan.
- Kebijakan "tanpa biaya perantara".
- Nama fotografer untuk kredit footer, bila ada.

Angka yang salah lebih merusak daripada tidak ada angka. Bila satu angka belum pasti, hapus kalimatnya, jangan dibulatkan.

---

## 14. Checklist Copy

- [ ] Tidak ada em dash, en dash, atau tanda seru.
- [ ] Tidak ada kata dari tabel bagian 10.
- [ ] Setiap judul di bawah 32 karakter.
- [ ] Tidak ada klaim tanpa angka atau tanpa sumber properti.
- [ ] Harga memakai satu format: `Rp 1.850.000`.
- [ ] Tanggal memakai satu format: `12 Okt 2026`.
- [ ] Waktu memakai satu format: `07.00-10.00`.
- [ ] Satu aksi utama per bagian, maksimal satu aksi sekunder.
- [ ] Nama aksi konsisten dari tombol sampai konfirmasi.
- [ ] Setiap gambar punya alt deskriptif dalam bahasa Indonesia.
- [ ] Form memakai label nyata, bukan placeholder.
- [ ] Keadaan kosong, error, dan sukses punya copy yang memberi arah.
- [ ] Jika "Wisma Cendana" diganti nama hotel lain, copy ini masih cocok? Jika ya, tambahkan angka, tahun, dan nama tempat sampai tidak bisa dipakai hotel lain.
