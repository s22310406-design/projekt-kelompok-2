# Dokumentasi Fitur Riwayat Pemesanan

## 📋 Ringkasan Fitur

Fitur riwayat pemesanan memungkinkan pengguna untuk:
- Melihat semua pesanan yang telah dibuat
- Melacak status pesanan (Belum Diklaim / Sudah Diklaim)
- Menghapus pesanan dari riwayat
- Filter pesanan berdasarkan status

## 📁 File yang Dibuat/Diubah

### 1. **src/context/OrderContext.tsx** (BARU)
Context untuk mengelola state pesanan di seluruh aplikasi.

**Fungsi utama:**
- `addOrder()` - Menambah pesanan baru
- `updateOrderStatus()` - Mengubah status pesanan
- `deleteOrder()` - Menghapus pesanan
- `clearAllOrders()` - Menghapus semua pesanan

**Data disimpan di localStorage** agar tetap tersimpan meski browser ditutup.

### 2. **src/pages/OrderHistory.tsx** (BARU)
Halaman untuk menampilkan riwayat pesanan dengan fitur:
- Filter status (Semua, Belum Diklaim, Sudah Diklaim)
- Klik pada status untuk mengubahnya
- Tombol untuk menghapus pesanan
- Display detail pesanan lengkap

### 3. **src/pages/MarketKantin.tsx** (DIUBAH)
- Menambahkan import `useOrders` dari OrderContext
- Tombol "Pesan Sekarang" sekarang menyimpan pesanan ke riwayat
- Notifikasi konfirmasi pesanan tersimpan

### 4. **src/components/Navbar.tsx** (DIUBAH)
- Menambahkan tombol baru "Riwayat Pemesanan" di navbar

### 5. **src/App.tsx** (DIUBAH)
- Membungkus aplikasi dengan `<OrderProvider>`
- Menambahkan route `/order-history` untuk OrderHistory
- Import file OrderContext.tsx

## 🎯 Cara Menggunakan

### Langkah 1: Pesan Makanan
1. Klik tombol "Menu Kantin" di navbar
2. Pilih makanan yang diinginkan
3. Atur jumlah pesanan menggunakan tombol +/-
4. Klik "Pesan Sekarang"
5. Pesanan akan tersimpan di riwayat

### Langkah 2: Lihat Riwayat Pemesanan
1. Klik tombol "Riwayat Pemesanan" di navbar
2. Lihat semua pesanan yang telah dibuat
3. Gunakan filter untuk melihat pesanan tertentu

### Langkah 3: Update Status Pesanan
1. Di halaman Riwayat Pemesanan, klik pada status pesanan (badge kuning/hijau)
2. Atau gunakan tombol "Belum Diklaim" / "Sudah Diklaim"
3. Status akan langsung terupdate

### Langkah 4: Hapus Pesanan
1. Klik tombol "Hapus" pada pesanan yang ingin dihapus
2. Pesanan akan dihapus dari riwayat

## 💾 Penyimpanan Data

Data pesanan disimpan di **localStorage** browser, sehingga:
- ✓ Data tetap tersimpan meski browser ditutup
- ✓ Data tidak hilang saat refresh halaman
- ✓ Setiap browser memiliki data sendiri

## 🎨 Fitur UI/UX

### Navbar
- Tombol "Riwayat Pemesanan" baru di sebelah "Menu Kantin"
- Responsif untuk mobile

### Halaman Riwayat Pemesanan
- Filter dengan 3 kategori (Semua, Belum Diklaim, Sudah Diklaim)
- Setiap pesanan menampilkan:
  - Nama makanan
  - Tanggal dan jam pemesanan
  - Jumlah item
  - Harga satuan
  - Total harga
  - ID pesanan unik
  - Status pesanan (dapat diklik)
- Tombol untuk mengubah status dan menghapus
- Empty state yang menarik jika belum ada pesanan

### Menu Kantin
- Notifikasi hijau di bawah saat pesanan berhasil disimpan
- Pesanan otomatis dihapus setelah "Pesan Sekarang" diklik

## 🔄 Flow Aplikasi

```
Home Page
    ↓
Menu Kantin → Pilih makanan → Atur jumlah → Klik "Pesan Sekarang"
    ↓
Data tersimpan di localStorage + OrderContext
    ↓
Riwayat Pemesanan → Lihat semua pesanan → Update status / Hapus
```

## 📦 Structure Direktori

```
src/
├── context/
│   └── OrderContext.tsx (BARU)
├── pages/
│   ├── Home.tsx
│   ├── MarketKantin.tsx (DIUBAH)
│   ├── OrderHistory.tsx (BARU)
│   └── NotFound.tsx
├── components/
│   └── Navbar.tsx (DIUBAH)
└── App.tsx (DIUBAH)
```

## 🚀 Cara Menjalankan

1. Pastikan semua file sudah ter-update
2. Jalankan development server:
   ```bash
   npm run dev
   ```
3. Akses aplikasi di browser
4. Mulai gunakan fitur riwayat pemesanan!

## 💡 Tips Pengembangan Lebih Lanjut

Anda bisa menambahkan fitur:
- Export riwayat pesanan ke PDF/Excel
- Integrasi dengan backend API
- Notifikasi real-time untuk status pesanan
- Filter berdasarkan tanggal
- Pencarian pesanan
- Rating/review makanan

---

**Dibuat dengan ❤️ untuk Kantin Unklab**
