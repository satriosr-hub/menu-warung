# Aneka Jajanan Lestari: web menu

Web menu statis: pelanggan dapat melihat menu dan harga, mencari menu, membuka galeri, melihat lokasi, memakai mode gelap, dan memindai kode QR untuk membukanya di ponsel. Tidak ada keranjang atau pemesanan.

## Isi folder

| Berkas | Fungsi |
| --- | --- |
| `index.html` | Kerangka halaman |
| `style.css` | Tampilan |
| `menu.js` | **Data warung, menu, dan harga (berkas yang paling sering diubah)** |
| `app.js` | Logika: dropdown menu, pencarian, galeri, mode gelap, kode QR |
| `foto/` | Tempat foto warung dan makanan |

## Foto yang perlu diunggah

Taruh foto di folder `foto/` dengan nama berikut. Foto yang belum ada tidak membuat web error; yang tampil hanya kotak "Foto belum tersedia".

**Foto warung (3 foto):**

- `galeri-1.jpg`: tampil di bagian Galeri **dan** menjadi latar bagian paling atas halaman, jadi pilih foto warung tampak depan yang paling bagus.
- `galeri-2.jpg`
- `galeri-3.jpg`

**Foto makanan (opsional):** `seblak.jpg`, `telor-gulung.jpg`, `makaroni-telur.jpg`, `indomie.jpg`, `minuman-sasetan.jpg`, `lemon-tea.jpg`.

Saran: foto mendatar dengan lebar sekitar 1200 px dan ukuran di bawah 300 KB agar cepat dibuka di ponsel. Jika memakai format lain (misalnya `.png`), ubah ekstensinya di `menu.js`.

## Mengubah informasi warung

Buka `menu.js`, bagian `window.SHOP`:

- `name`, `tagline`: nama dan kalimat singkat di bagian atas.
- `address`, `hours`, `mapsUrl`: alamat, jam buka, dan tautan Google Maps (bagian Lokasi).
- `whatsapp`: isi dengan nomor format internasional tanpa tanda plus, misalnya `6281234567890`. Jika diisi, tombol WhatsApp muncul di bagian Lokasi. Jika kosong, tombolnya tidak tampil.
- `about`: paragraf di bagian Tentang.
- `gallery`: daftar foto galeri. Boleh ditambah atau dikurangi.
- `heroPhoto`: foto latar bagian atas. Jika berkasnya belum ada, latar tenda dipakai.

Bagian Galeri, Lokasi, dan Tentang otomatis tidak tampil jika isinya dikosongkan.

## Mengubah menu atau harga

Di `menu.js`, setiap menu adalah satu blok. Contoh menu dengan satu harga:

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

- `min: 5000, from: true` tampil "mulai dari Rp5.000"
- `min: 2000, max: 3000` tampil "Rp2.000–3.000"
- `min: 2500, add: true` tampil "+ Rp2.500" (untuk tambahan seperti telur)
- Untuk menu dengan beberapa pilihan, pakai `variants` (lihat Indomie dan lemon tea di `menu.js`).

Untuk menambah menu, salin satu blok, ganti isinya, lalu beri koma di antara blok. Nilai `category` harus sama dengan salah satu nama di daftar `CATEGORIES` di bagian atas berkas. Kategori baru otomatis muncul di dropdown Menu setelah namanya ditambahkan ke daftar itu.

## Memasang di GitHub Pages

1. Unggah semua isi folder ini ke repository GitHub (berkas harus berada di tingkat paling atas repository).
2. Buka **Settings → Pages** milik repository, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
3. Tunggu 1–2 menit. Alamat web muncul di halaman itu.

Setiap kali berkas diganti di GitHub (unggah ulang atau edit), web otomatis diperbarui dalam 1–2 menit.

## Kode QR

Tombol **Kode QR** di bilah atas membuat QR dari alamat halaman yang sedang dibuka, lalu dapat diunduh sebagai PNG untuk dicetak.

- Buat QR setelah web daring, dengan membuka alamat GitHub Pages-nya.
- Jika nanti memakai domain sendiri, isi `siteUrl` di `menu.js` agar QR selalu memakai alamat itu.
- Setelah dicetak, pindai dulu dengan ponsel sebelum dibagikan.

Pustaka QR dimuat dari internet (cdnjs), begitu pula font judul. Bagian lain web tidak memerlukan internet.
