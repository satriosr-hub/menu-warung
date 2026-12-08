/*
  DATA MENU — ini satu-satunya file yang perlu kamu edit untuk ganti menu dan harga.

  Cara baca harga:
    min        harga terendah (angka saja, tanpa titik)
    max        harga tertinggi, isi kalau harganya berupa kisaran (contoh 2000 sampai 3000)
    from       true  -> tampil "mulai Rp 5.000"
    add        true  -> tampil "+ Rp 2.500" (untuk tambahan, misalnya telur)
    note       catatan kecil di bawah nama menu (boleh dikosongkan)
    photo      lokasi foto di folder foto/ (kalau file belum ada, otomatis tampil kotak "Foto belum ada")
    variants   daftar pilihan dengan harga masing-masing (boleh dihapus kalau menu hanya punya satu harga)
*/

window.SHOP = {
  name: "Aneka Jajanan Lestari",
  tagline: "Seblak, telor gulung, aneka Indomie, dan minuman segar.",
  // Alamat web yang dimasukkan ke QR code.
  // Kosongkan supaya otomatis memakai alamat halaman ini saat sudah online.
  siteUrl: ""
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
    name: "Telor gulung",
    category: "Jajanan",
    note: "Beli minimal Rp 5.000, boleh lebih.",
    price: { min: 5000, from: true },
    photo: "foto/telor-gulung.jpg"
  },
  {
    id: "makaroni-telur",
    name: "Makaroni telur",
    category: "Jajanan",
    note: "Beli minimal Rp 5.000, boleh lebih.",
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
    name: "Aneka minuman sasetan",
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
      { name: "Cup plastik", min: 5000 }
    ]
  }
];
