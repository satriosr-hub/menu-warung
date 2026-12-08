# Aneka Jajanan Lestari — web menu

Web menu statis: pelanggan bisa melihat menu dan harga, mencari, memfilter per kategori, memakai mode gelap, dan scan QR code untuk membukanya di HP. Tidak ada keranjang atau pemesanan.

## Isi folder

| File | Fungsi |
| --- | --- |
| `index.html` | Kerangka halaman |
| `style.css` | Tampilan |
| `menu.js` | **Data menu dan harga (file yang paling sering kamu edit)** |
| `app.js` | Logika: filter, pencarian, mode gelap, QR code |
| `foto/` | Taruh foto makanan di sini |

## Ganti menu atau harga

Buka `menu.js`. Setiap menu adalah satu blok. Contoh menu dengan satu harga:

```js
{
  id: "seblak",
  name: "Seblak",
  category: "Seblak",
  price: { min: 10000 },
  photo: "foto/seblak.jpg"
}
```

Aturan harga:

- `min: 5000, from: true` tampil "mulai Rp 5.000"
- `min: 2000, max: 3000` tampil "Rp 2.000–3.000"
- `min: 2500, add: true` tampil "+ Rp 2.500" (untuk tambahan seperti telur)
- Untuk menu dengan beberapa pilihan, pakai `variants` (lihat Indomie dan lemon tea di `menu.js`).

Untuk menambah menu, salin satu blok, ganti isinya, lalu tambahkan koma di antara blok. Kategori harus sama dengan salah satu nama di daftar `CATEGORIES` di bagian atas file. Untuk menambah kategori baru, tambahkan namanya di daftar itu.

## Tambah foto

1. Taruh foto di folder `foto/`.
2. Nama file harus sama dengan yang tertulis di `photo` pada `menu.js`. Nama yang sudah disiapkan:
   - `seblak.jpg`
   - `telor-gulung.jpg`
   - `makaroni-telur.jpg`
   - `indomie.jpg`
   - `minuman-sasetan.jpg`
   - `lemon-tea.jpg`
3. Selama foto belum ada, halaman menampilkan kotak "Foto belum ada".

Saran: pakai foto persegi, lebar sekitar 600 px, ukuran di bawah 200 KB supaya cepat dibuka di HP. Kalau memakai format lain (misalnya `.png` atau `.webp`), ubah juga ekstensinya di `menu.js`.

## Pasang di GitHub Pages

1. Buat repository baru di GitHub, misalnya `menu-warung`.
2. Upload semua isi folder ini (`index.html`, `style.css`, `menu.js`, `app.js`, folder `foto`).
3. Buka **Settings → Pages**. Di bagian **Build and deployment**, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
4. Tunggu 1–2 menit. Alamat webnya muncul di halaman itu, biasanya `https://username.github.io/menu-warung/`.

## QR code

Tombol **QR code** di bagian atas halaman membuat QR dari alamat halaman yang sedang dibuka, lalu bisa diunduh sebagai PNG untuk dicetak dan ditaruh di meja.

- Buat QR setelah web online, dengan membuka alamat GitHub Pages-nya, supaya QR mengarah ke alamat yang benar.
- Kalau nanti memakai domain sendiri, isi `siteUrl` di `menu.js` agar QR selalu memakai alamat itu.
- Setelah dicetak, coba scan dulu dengan HP sebelum dibagikan.

QR code dibuat dengan pustaka qrcodejs yang dimuat dari internet (cdnjs). Bagian lain web tidak butuh internet, kecuali font.
