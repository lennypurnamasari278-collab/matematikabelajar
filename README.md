# Matematika Belajar

Website pembelajaran matematika berbahasa Indonesia untuk siswa SMA/SMK dan mahasiswa tahun pertama jurusan TI. Dibuat dengan HTML, CSS, dan JavaScript murni (tanpa backend).

## Isi
- 6 bab: Barisan dan Deret; Trigonometri dan Sistem Koordinat; Matriks; Logika Matematika; Penerapan Matematika dalam TI; Aplikasi Matematika.
- Bab 1-5: tujuan pembelajaran, sub-materi dengan definisi, **bentuk umum** (kotak rumus), contoh soal bertahap (mudah, sedang, sulit) dengan pembahasan langkah demi langkah, ringkasan, kuis akhir bab, dan daftar pustaka.
- **Kuis:** 5 soal pilihan ganda per bab (bab 1-5), diletakkan di akhir materi, total 25 soal. Nilai langsung muncul setelah "Kirim Jawaban" (skor, nilai 0-100, status per soal, kunci, dan pembahasan). Urutan soal dan opsi diacak setiap kuis diulang. Nilai tiap bab disimpan di `localStorage` dan ditampilkan di halaman bab dan Beranda.
- Bab 6 berisi kartu aplikasi (tanpa kuis).
- Peraga interaktif: lingkaran satuan dan grafik sin/cos (Bab 2), kalkulator matriks (Bab 3), pembuat tabel kebenaran (Bab 4), konverter bilangan dan penyorotan kode (Bab 5).
- Mode terang/gelap, navigasi keyboard, tautan "Lewati ke konten", dan tampilan responsif.

## Menjalankan
1. Ekstrak zip, lalu buka `index.html` langsung di browser, atau
2. jalankan server lokal di folder proyek: `python -m http.server 8000`, lalu buka http://localhost:8000.

Kuis memakai `data/kuis-bundle.js` sehingga tetap jalan saat dibuka lewat `file://`.

## Struktur
```
index.html            Beranda (kartu materi, progres, status kuis)
referensi.html        Daftar pustaka seluruh bab
materi/               Satu halaman per bab (bab1-... sampai bab6-aplikasi.html)
css/style.css         Gaya, termasuk tema terang/gelap
js/app.js             Navbar, tema, progres, ringkasan nilai, KaTeX
js/kuis.js            Komponen kuis (acak soal/opsi, nilai langsung, localStorage)
js/trigonometri.js    Peraga lingkaran satuan dan grafik (Bab 2)
js/matriks.js         Kalkulator matriks (Bab 3)
js/logika.js          Pembuat tabel kebenaran (Bab 4)
js/konverter.js       Konverter bilangan (Bab 5)
js/highlight.js       Penyorotan sintaks Python/JavaScript (Bab 5)
lib/katex/            Tempat file KaTeX (lihat di bawah)
data/                 Soal kuis: bab{N}-kuis.json dan kuis-bundle.js (hasil build)
tools/                bangun-bundle.js dan uji-kuis.js
```

## KaTeX (rumus matematika)
Rumus dirender dengan KaTeX. Agar bisa **offline penuh**, unduh KaTeX (mis. versi 0.16.11) dan taruh di `lib/katex/` dengan susunan:
```
lib/katex/katex.min.js
lib/katex/katex.min.css
lib/katex/fonts/            (semua file font)
lib/katex/contrib/auto-render.min.js
```
Cara cepat dengan Node: `npm pack katex@0.16.11`, ekstrak, lalu salin isi `package/dist/` ke `lib/katex/`. Jika file lokal tidak ada, halaman otomatis memakai CDN (jsDelivr), sehingga rumus tetap tampil selama ada internet.

## Mengubah atau menambah soal kuis
1. Edit `data/bab{N}-kuis.json`. Format: `judul` dan `soal` berisi 5 butir dengan tingkat berurutan Mudah, Mudah, Sedang, Sedang, Sulit. Tiap butir punya `tanya`, `opsi` (4 pilihan), `kunci` (indeks opsi benar), `pembahasan` (langkah-langkah), dan salah satu dari `cek` atau `uji`:
   - `cek`: ekspresi JavaScript bernilai angka untuk soal berjawaban angka.
   - `uji`: ekspresi JavaScript yang mengembalikan array indeks opsi yang benar (cocok untuk soal non-angka, dihitung dengan mencoba semua kombinasi).
2. Jalankan `node tools/uji-kuis.js` untuk menghitung ulang semua kunci. Skrip gagal jika ada kunci yang salah atau ambigu.
3. Jalankan `node tools/bangun-bundle.js` agar `data/kuis-bundle.js` diperbarui (kode `cek` dan `uji` tidak ikut dibundel).

Nilai kuis disimpan dengan kunci `mb2_b{N}` di `localStorage`.

## Pengecekan yang sudah dilakukan
- `node tools/uji-kuis.js`: 25 soal dihitung ulang, kunci unik dan benar.
- Uji browser otomatis (Chromium): semua halaman, kelima kuis (jawaban benar menghasilkan nilai 100 dan jawaban salah menghasilkan nilai 0 meski urutan diacak), peraga interaktif, dan lebar tampilan ponsel (390 px).
- Pemeriksaan struktur HTML dan tautan internal.

## Catatan penting
- **Verifikasi isi:** Materi dan soal ditulis dengan kata-kata sendiri. Buku hanya dicantumkan sebagai rujukan, dan nomor edisi atau halaman belum diisi. Isi harus diverifikasi ulang terhadap buku yang kamu pakai.
- **Tautan Bab 6:** Semua tautan memakai alamat situs resmi yang bersangkutan dan dibuka di tab baru (`target="_blank" rel="noopener noreferrer"`). Periksa ulang secara berkala, karena alamat, fitur, dan harga aplikasi dapat berubah.
- **Contoh RSA** memakai bilangan sangat kecil hanya untuk belajar, bukan untuk pengamanan data sungguhan.
- Nilai kuis disimpan di browser tiap pengguna (`localStorage`), tidak dikirim ke server, dan tidak terbagi antar perangkat.
