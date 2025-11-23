# 🍽️ Kantin Unklab - Sistem Pemesanan Makanan

Aplikasi web modern untuk pemesanan makanan kantin yang mudah, cepat, dan terpercaya.

## ✨ Fitur Utama

### 🏠 Beranda (Home)
- Pengenalan aplikasi dengan desain menarik
- Informasi tentang keunggulan Kantin Unklab
- Panduan cara menggunakan aplikasi
- Background image dengan overlay

### 🍜 Menu Kantin
- Daftar lengkap makanan dan minuman
- Search/filter menu berdasarkan nama atau kategori
- Atur jumlah pesanan dengan mudah
- Keranjang pesanan real-time
- Hitung total harga otomatis
- Pesan dengan satu klik

### 📋 **BARU** - Riwayat Pemesanan
- Lihat semua pesanan yang pernah dibuat
- Filter berdasarkan status (Semua, Belum Diklaim, Sudah Diklaim)
- Lihat detail lengkap setiap pesanan:
  - Nama makanan
  - Harga satuan
  - Jumlah item
  - Total harga
  - Tanggal & jam pemesanan
  - ID pesanan unik
- **Update status pesanan** (klik badge atau tombol)
- **Hapus pesanan** dari riwayat
- Data tersimpan otomatis di browser (localStorage)

---

## 🚀 Cara Memulai

### Prerequisites
- Node.js (v16 atau lebih baru)
- npm atau yarn

### Instalasi

```bash
# 1. Clone repository
git clone <repository-url>
cd project-front-end-kel-2

# 2. Install dependencies
npm install

# 3. Jalankan development server
npm run dev

# 4. Buka browser ke localhost
# Biasanya: http://localhost:5173
```

### Build untuk Production

```bash
npm run build
```

---

## 📁 Struktur Folder

```
project-front-end-kel-2/
├── src/
│   ├── context/
│   │   └── OrderContext.tsx          # State management pesanan
│   ├── pages/
│   │   ├── Home.tsx                  # Halaman beranda
│   │   ├── MarketKantin.tsx          # Halaman menu & pesan
│   │   ├── OrderHistory.tsx          # Halaman riwayat pesanan
│   │   └── NotFound.tsx              # Halaman 404
│   ├── components/
│   │   └── Navbar.tsx                # Navigation bar
│   ├── utils/
│   │   └── orderHelpers.ts           # Helper functions
│   ├── styles/
│   │   └── order-history.css         # Custom CSS
│   ├── App.tsx                       # Root component
│   └── main.tsx                      # Entry point
├── public/                           # Static files
├── index.html                        # HTML template
├── tailwind.config.js                # Tailwind config
├── tsconfig.json                     # TypeScript config
├── vite.config.ts                    # Vite config
├── QUICK_START.md                    # Panduan cepat
├── DOKUMENTASI_RIWAYAT_PEMESANAN.md  # Dokumentasi detail
├── TESTING_GUIDE.md                  # Guide testing
└── RINGKASAN_IMPLEMENTASI.md         # Ringkasan lengkap
```

---

## 🎯 Fitur Detail

### Pembuatan Pesanan

**Alur:**
1. Klik "Menu Kantin" di navbar
2. Cari makanan yang diinginkan
3. Atur jumlah pesanan (gunakan tombol +/-)
4. Klik "Pesan Sekarang"
5. ✅ Pesanan otomatis tersimpan ke riwayat

**Data yang tersimpan:**
- ID pesanan unik
- Nama makanan
- Harga satuan
- Jumlah item
- Total harga
- Timestamp pemesanan
- Status: "Belum Diklaim"

### Riwayat Pemesanan

**Fitur:**
- 📊 Lihat semua pesanan dengan detail lengkap
- 🔍 Filter by status (Semua/Belum Diklaim/Sudah Diklaim)
- ✎ Click badge untuk toggle status
- 🗑️ Hapus pesanan tidak perlu
- 📱 Responsive untuk semua device

**Status Pesanan:**
- ⏳ **Belum Diklaim** (kuning) - Pesanan sudah dibuat, belum diambil
- ✓ **Sudah Diklaim** (hijau) - Pesanan sudah diambil pelanggan

### Data Persistence

Semua pesanan disimpan di **localStorage** browser:
- ✅ Data tetap tersimpan meski browser ditutup
- ✅ Data tidak hilang saat refresh halaman
- ✅ Setiap browser/device punya data terpisah
- ✅ User bisa clear data via browser DevTools

---

## 🛠️ Technology Stack

- **Frontend Framework:** React 19.1
- **Routing:** React Router 7.9
- **Styling:** Tailwind CSS 3.4
- **Language:** TypeScript 5.9
- **Build Tool:** Vite 7.1
- **State Management:** React Context API
- **Storage:** Browser localStorage

---

## 📚 Dokumentasi

Aplikasi ini dilengkapi dengan dokumentasi lengkap:

1. **QUICK_START.md** - Panduan cepat untuk memulai
2. **DOKUMENTASI_RIWAYAT_PEMESANAN.md** - Dokumentasi detail fitur riwayat
3. **TESTING_GUIDE.md** - Skenario testing dan checklist
4. **RINGKASAN_IMPLEMENTASI.md** - Ringkasan implementasi lengkap

Silakan baca dokumentasi untuk memahami cara penggunaan lebih detail!

---

## 🧪 Testing

Jalankan testing sesuai dengan `TESTING_GUIDE.md`:

```bash
# Test scenario sudah disediakan di TESTING_GUIDE.md
# Ikuti setiap step untuk memvalidasi fitur
```

---

## 📱 Responsif Design

Aplikasi fully responsive untuk:
- 📱 Mobile (<640px)
- 📱 Tablet (640px - 1024px)
- 🖥️ Desktop (>1024px)

---

## 🔒 Keamanan & Privacy

- ✅ Data hanya tersimpan di browser lokal (localStorage)
- ✅ Tidak ada data yang dikirim ke server eksternal
- ✅ Setiap browser punya data terpisah
- ✅ User punya kontrol penuh atas datanya

---

## 🎨 UI/UX

- Gradient orange-red theme
- Modern card-based design
- Smooth animations & transitions
- Clear visual hierarchy
- Intuitive navigation
- Fast & responsive interactions

---

## 📊 Scripts Tersedia

```bash
npm run dev          # Jalankan development server
npm run build        # Build untuk production
npm run lint         # Jalankan ESLint
npm run preview      # Preview build production
```

---

## 🚀 Future Enhancements

Fitur yang bisa ditambahkan di masa depan:

- [ ] Backend integration untuk multi-user
- [ ] Export riwayat ke PDF/CSV
- [ ] Notifikasi real-time
- [ ] Rating & review makanan
- [ ] Statistik pemesanan
- [ ] Advanced search & filter
- [ ] Mobile app (React Native)
- [ ] Dark mode
- [ ] Multi-language support

---

## 🐛 Troubleshooting

### Pesanan tidak tersimpan
- Clear browser cache: `Ctrl+Shift+Del`
- Check localStorage: F12 → Application → Storage

### Halaman riwayat tidak muncul
- Restart dev server: `npm run dev`
- Clear cache browser

### Styling tidak appear
- Restart dev server
- Ensure Tailwind CSS properly configured

---

## 💬 Support

Jika ada pertanyaan atau isu:
1. Baca dokumentasi terlebih dahulu
2. Check TESTING_GUIDE.md untuk contoh
3. Verifikasi data di localStorage

---

## 📄 License

Project ini dibuat untuk keperluan akademik dan pembelajaran.

---

## 👥 Contributors

**Kantin Unklab Development Team**

---

## 🎉 Status

✅ **Version 1.0.0 - COMPLETE**

Fitur riwayat pemesanan sudah fully implemented dan ready untuk digunakan!

---

## 📞 Quick Links

- [Quick Start Guide](./QUICK_START.md)
- [Dokumentasi Lengkap](./DOKUMENTASI_RIWAYAT_PEMESANAN.md)
- [Testing Guide](./TESTING_GUIDE.md)
- [Implementation Summary](./RINGKASAN_IMPLEMENTASI.md)

---

**Last Updated:** 21 November 2024

Enjoy! 🍽️✨
