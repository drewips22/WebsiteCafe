// ========================================
// KONFIGURASI CAFE - UBAH SESUAI KEBUTUHAN
// ========================================

const CAFE_CONFIG = {
  // Informasi Dasar Cafe
  nama: "Kopi Nusantara",
  tagline: "Secangkir cerita dalam setiap tegukanmu",
  deskripsi: "Tempat dimana kopi berkualitas bertemu dengan suasana yang hangat. Kami menyajikan kopi pilihan dari petani lokal Indonesia dengan cita rasa autentik.",

  // Kontak & Lokasi
  alamat: "Jl. Kopi Nikmat No. 123, Jakarta Selatan",
  telepon: "+62 812-3456-7890",
  whatsapp: "6281234567890", // Format tanpa + dan spasi
  email: "hello@kopinusantara.id",

  // Jam Operasional
  jamOperasional: {
    weekday: "08:00 - 22:00",
    weekend: "09:00 - 23:00"
  },

  // Social Media (kosongkan jika tidak ada)
  socialMedia: {
    instagram: "https://instagram.com/kopinusantara",
    facebook: "https://facebook.com/kopinusantara",
    tiktok: "https://tiktok.com/@kopinusantara"
  },

  // Google Maps Embed URL
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2904034664!2d106.8191613!3d-6.2293867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTMnNDUuOCJTIDEwNsKwNDknMDkuMCJF!5e0!3m2!1sen!2sid!4v1234567890",

  // Tentang Kami
  about: {
    judul: "Cerita Kami",
    paragraf1: "Berawal dari kecintaan terhadap kopi Indonesia, Kopi Nusantara hadir untuk menghadirkan pengalaman ngopi yang berbeda. Kami percaya bahwa secangkir kopi bukan sekadar minuman, melainkan sebuah perjalanan rasa.",
    paragraf2: "Biji kopi kami dipilih langsung dari petani lokal di berbagai daerah Indonesia - dari Aceh Gayo hingga Toraja. Setiap biji disangrai dengan penuh perhatian untuk menghasilkan cita rasa terbaik.",
    filosofi: "Kami berkomitmen untuk mendukung petani kopi lokal dan menyajikan kopi berkualitas dengan harga yang terjangkau."
  }
};

// ========================================
// DATA MENU - MUDAH DITAMBAH/DIUBAH
// ========================================

const MENU_DATA = [
  // COFFEE
  {
    id: 1,
    kategori: "coffee",
    nama: "Espresso",
    harga: 18000,
    deskripsi: "Shot espresso murni dengan crema yang sempurna",
    popular: true,
    gambar: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&q=80"
  },
  {
    id: 2,
    kategori: "coffee",
    nama: "Americano",
    harga: 22000,
    deskripsi: "Espresso dengan air panas, bold dan refreshing",
    popular: false,
    gambar: "https://images.unsplash.com/photo-1551030173-122aabc4489c?w=400&q=80"
  },
  {
    id: 3,
    kategori: "coffee",
    nama: "Cappuccino",
    harga: 28000,
    deskripsi: "Espresso dengan susu steam dan foam yang creamy",
    popular: true,
    gambar: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80"
  },
  {
    id: 4,
    kategori: "coffee",
    nama: "Caffe Latte",
    harga: 28000,
    deskripsi: "Espresso dengan susu steam yang lembut",
    popular: false,
    gambar: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=400&q=80"
  },
  {
    id: 5,
    kategori: "coffee",
    nama: "Kopi Susu Nusantara",
    harga: 25000,
    deskripsi: "Signature drink kami dengan gula aren dan susu segar",
    popular: true,
    gambar: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80"
  },
  {
    id: 6,
    kategori: "coffee",
    nama: "V60 Single Origin",
    harga: 35000,
    deskripsi: "Pour over dengan biji pilihan, tersedia Aceh Gayo & Toraja",
    popular: false,
    gambar: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80"
  },

  // NON-COFFEE
  {
    id: 7,
    kategori: "non-coffee",
    nama: "Matcha Latte",
    harga: 30000,
    deskripsi: "Green tea premium dari Jepang dengan susu",
    popular: true,
    gambar: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400&q=80"
  },
  {
    id: 8,
    kategori: "non-coffee",
    nama: "Chocolate",
    harga: 28000,
    deskripsi: "Cokelat premium dengan susu hangat atau dingin",
    popular: false,
    gambar: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400&q=80"
  },
  {
    id: 9,
    kategori: "non-coffee",
    nama: "Taro Latte",
    harga: 28000,
    deskripsi: "Minuman taro yang creamy dan manis",
    popular: false,
    gambar: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=400&q=80"
  },
  {
    id: 10,
    kategori: "non-coffee",
    nama: "Fresh Orange",
    harga: 25000,
    deskripsi: "Jus jeruk segar tanpa tambahan gula",
    popular: false,
    gambar: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&q=80"
  },
  {
    id: 11,
    kategori: "non-coffee",
    nama: "Lemon Tea",
    harga: 20000,
    deskripsi: "Teh dengan perasan lemon segar",
    popular: false,
    gambar: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80"
  },

  // FOOD
  {
    id: 12,
    kategori: "food",
    nama: "Nasi Goreng Kampung",
    harga: 35000,
    deskripsi: "Nasi goreng dengan bumbu tradisional, telur dan kerupuk",
    popular: true,
    gambar: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=80"
  },
  {
    id: 13,
    kategori: "food",
    nama: "Chicken Sandwich",
    harga: 38000,
    deskripsi: "Sandwich dengan ayam panggang, sayuran segar dan saus spesial",
    popular: false,
    gambar: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&q=80"
  },
  {
    id: 14,
    kategori: "food",
    nama: "Spaghetti Aglio Olio",
    harga: 42000,
    deskripsi: "Pasta dengan bawang putih, cabai dan olive oil",
    popular: false,
    gambar: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&q=80"
  },
  {
    id: 15,
    kategori: "food",
    nama: "French Fries",
    harga: 25000,
    deskripsi: "Kentang goreng crispy dengan saus pilihan",
    popular: true,
    gambar: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80"
  },
  {
    id: 16,
    kategori: "food",
    nama: "Roti Bakar",
    harga: 22000,
    deskripsi: "Roti panggang dengan selai cokelat atau keju",
    popular: false,
    gambar: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=400&q=80"
  },

  // DESSERT
  {
    id: 17,
    kategori: "dessert",
    nama: "Tiramisu",
    harga: 35000,
    deskripsi: "Dessert Italia klasik dengan mascarpone dan kopi",
    popular: true,
    gambar: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80"
  },
  {
    id: 18,
    kategori: "dessert",
    nama: "Cheesecake",
    harga: 32000,
    deskripsi: "New York cheesecake yang creamy dan lembut",
    popular: false,
    gambar: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=400&q=80"
  },
  {
    id: 19,
    kategori: "dessert",
    nama: "Brownies",
    harga: 28000,
    deskripsi: "Brownies cokelat dengan topping vanilla ice cream",
    popular: true,
    gambar: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=400&q=80"
  },
  {
    id: 20,
    kategori: "dessert",
    nama: "Croissant",
    harga: 25000,
    deskripsi: "Croissant butter yang flaky dan renyah",
    popular: false,
    gambar: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80"
  }
];

// ========================================
// DATA TESTIMONI
// ========================================

const TESTIMONIALS_DATA = [
  {
    id: 1,
    nama: "Sarah Putri",
    teks: "Kopi Susu Nusantara-nya juara banget! Tempatnya cozy, cocok buat kerja atau ngobrol santai.",
    rating: 5
  },
  {
    id: 2,
    nama: "Budi Santoso",
    teks: "V60 single origin-nya recommended! Bisa coba berbagai biji kopi Indonesia dengan harga terjangkau.",
    rating: 5
  },
  {
    id: 3,
    nama: "Anisa Rahman",
    teks: "Suasananya warm banget, WiFi kenceng, dan staff-nya ramah. Jadi langganan deh!",
    rating: 5
  }
];

// ========================================
// DATA GALERI (Path ke gambar)
// ========================================

const GALLERY_DATA = [
  {
    id: 1,
    src: "assets/gallery-1.jpg",
    alt: "Interior cafe dengan suasana hangat"
  },
  {
    id: 2,
    src: "assets/gallery-2.jpg",
    alt: "Barista sedang meracik kopi"
  },
  {
    id: 3,
    src: "assets/gallery-3.jpg",
    alt: "Signature drink Kopi Nusantara"
  },
  {
    id: 4,
    src: "assets/gallery-4.jpg",
    alt: "Area outdoor cafe"
  },
  {
    id: 5,
    src: "assets/gallery-5.jpg",
    alt: "Koleksi biji kopi pilihan"
  },
  {
    id: 6,
    src: "assets/gallery-6.jpg",
    alt: "Latte art cantik"
  }
];

// Export untuk digunakan di main.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CAFE_CONFIG, MENU_DATA, TESTIMONIALS_DATA, GALLERY_DATA };
}
