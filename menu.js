/*
  DATA WARUNG DAN MENU. Ini satu-satunya file yang perlu diubah untuk mengganti
  informasi warung, menu, dan harga.

  Cara membaca harga:
    min        harga terendah (angka saja, tanpa titik)
    max        harga tertinggi; isi jika harganya berupa kisaran (misalnya 2000 sampai 3000)
    from       true  -> tampil "mulai dari Rp5.000"
    add        true  -> tampil "+ Rp2.500" (untuk tambahan, misalnya telur)
    note       catatan kecil di bawah nama menu (boleh dikosongkan)
    photo      lokasi foto di folder foto/ (jika berkas belum ada, tampil kotak "Foto belum tersedia")
    variants   daftar pilihan beserta harganya (hapus jika menu hanya punya satu harga)
*/

window.SHOP = {
  name: "Aneka Jajanan Lestari",
  tagline: "Seblak, telur gulung, aneka Indomie, dan minuman segar.",

  // Alamat web yang dimasukkan ke QR code.
  // Kosongkan agar otomatis memakai alamat halaman ini saat sudah daring.
  siteUrl: "",

  // Foto latar bagian paling atas. Jika berkas belum ada, latar tenda dipakai.
  heroPhoto: "foto/galeri-1.jpg",

  // Bagian "Tentang"
  about: [
    "Warung Aneka Jajanan Lestari berdiri sejak 2022.",
    "Di sini pelanggan dapat bersantai dan beristirahat sejenak dari pekerjaan sambil menikmati menu kami. Kami hadir sebagai tempat melepas lelah dari kesibukan sehari-hari."
  ],

  // Bagian "Lokasi" (bagian ini disembunyikan jika semua isiannya kosong)
  address: "JPPC+529, Jl. Villa Pamulang, Pd. Petir, Kec. Bojongsari, Kota Depok, Jawa Barat 16340",
  hours: "Pukul 08.00–17.30 WIB",
  mapsUrl: "https://maps.app.goo.gl/qeSGtWTj79t1PkQx8",

  // Nomor WhatsApp dalam format internasional tanpa tanda + (contoh: 6281234567890).
  // Kosongkan jika tidak ada; tombol WhatsApp otomatis tidak tampil.
  whatsapp: "",

  // Bagian "Galeri": tiga foto warung. Ubah atau tambah baris sesuai kebutuhan.
  gallery: [
    { src: "foto/galeri-1.jpg", alt: "Warung Aneka Jajanan Lestari tampak depan" },
    { src: "foto/galeri-2.jpg", alt: "Suasana di dalam warung" },
    { src: "foto/galeri-3.jpg", alt: "Hidangan di warung" }
  ]
};

// Urutan kategori di halaman
window.CATEGORIES = ["Seblak", "Jajanan", "Mie", "Minuman"];

window.MENU = [
  {
    id: "seblak",
    name: "Seblak",
    category: "Seblak",
    note: "",
    price: { min: 10000 },
    photo: "foto/seblak.jpg"
  },
  {
    id: "telor-gulung",
    name: "Telur gulung",
    category: "Jajanan",
    note: "Pembelian minimal Rp5.000; boleh lebih.",
    price: { min: 5000, from: true },
    photo: "foto/telor-gulung.jpg"
  },
  {
    id: "makaroni-telur",
    name: "Makaroni telur",
    category: "Jajanan",
    note: "Pembelian minimal Rp5.000; boleh lebih.",
    price: { min: 5000, from: true },
    photo: "foto/makaroni-telur.jpg"
  },
  {
    id: "indomie",
    name: "Aneka Indomie",
    category: "Mie",
    note: "",
    photo: "foto/indomie.jpg",
    variants: [
      { name: "Mie Sakura", min: 5000 },
      { name: "Indomie semua rasa", min: 7000 },
      { name: "Tambah telur", min: 2500, add: true }
    ]
  },
  {
    id: "minuman-sasetan",
    name: "Aneka minuman saset",
    category: "Minuman",
    note: "",
    photo: "foto/minuman-sasetan.jpg",
    variants: [
      { name: "Jasjus", min: 2000, max: 3000 },
      { name: "Nutrisari", min: 3000, max: 4000 },
      { name: "Pop Ice", min: 5000 },
      { name: "Milo", min: 5000 }
    ]
  },
  {
    id: "lemon-tea",
    name: "Lemon tea",
    category: "Minuman",
    note: "",
    photo: "foto/lemon-tea.jpg",
    variants: [
      { name: "Gelas kaca", min: 4000 },
      { name: "Gelas plastik", min: 5000 }
    ]
  }
];
