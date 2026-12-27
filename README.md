# Portofolio Diego Ray

Landing page portofolio pribadi, tersedia dalam Bahasa Indonesia dan Inggris.

![Tampilan bagian atas situs](assets/img/preview.webp)

## Menjalankan

Situs ini statis, jadi tidak perlu instalasi atau proses build. Jalankan server lokal dari folder repo:

```bash
python3 -m http.server 4321
```

Lalu buka <http://localhost:4321>.

## Teknologi

- HTML, CSS, dan JavaScript
- [Bootstrap 5](https://getbootstrap.com) untuk navigasi dan dasar tata letak
- [jQuery](https://jquery.com) untuk interaksi
- [Swiper](https://swiperjs.com) untuk slide screenshot
- [AOS](https://michalsnik.github.io/aos/) untuk animasi saat scroll

Semua pustaka dan font disimpan di dalam repo, jadi situs tidak bergantung pada CDN.

## Struktur

```
index.html              isi halaman
assets/css/style.css    warna, ukuran, dan tata letak
assets/js/main.js       ganti bahasa, panel kontak, menu, slide
assets/img/             foto dan screenshot
assets/fonts/           font
assets/vendor/          pustaka pihak ketiga
```

## Mengubah isi

**Teks.** Teks Indonesia ada di dalam elemen, terjemahan Inggrisnya di atribut `data-en`. Ubah keduanya:

```html
<h2 data-en="Skills">Keahlian</h2>
```

Untuk gambar, pakai `data-en-src` dan `data-en-alt`.

**Warna dan ukuran.** Variabelnya ada di bagian `:root` pada `style.css`:

| Variabel | Kegunaan |
|---|---|
| `--orange` | warna utama |
| `--peach` | latar bagian atas dan Keahlian |
| `--maroon` | nama, tombol, dan bagian kontak |
| `--gutter` | margin kiri dan kanan |

**Garis waktu Pengalaman.** Panjang tiap garis mengikuti `--m`, yaitu lama dalam bulan:

```html
<li class="now" style="--m: 29">
```

**Tulisan tangan di belakang foto.** `signature.woff2` hanya memuat huruf untuk "Diego Ray". Ganti file fontnya kalau teksnya diubah.

## Kredit

- Desain terinspirasi dari template [Perez](https://www.hiveart.xyz/perez-bootstrap/light-version/index.html). Kode dan tata letaknya ditulis sendiri.
- Font: [Mona Sans](https://github.com/github/mona-sans) dan [Herr Von Muellerhoff](https://fonts.google.com/specimen/Herr+Von+Muellerhoff), keduanya berlisensi SIL Open Font License.
