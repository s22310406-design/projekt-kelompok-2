# Fitur "Pesan Lagi" - Dokumentasi

## Deskripsi
Fitur "Pesan Lagi" memungkinkan customer untuk memesan makanan lagi ke meja yang sama tanpa perlu memasukkan ulang nomor meja.

## Cara Kerja

### Flow Penggunaan:

#### 1. Pemesanan Pertama Kali
- Customer masuk ke **Menu Kantin**
- Memilih makanan yang diinginkan
- Input **Nomor Meja** (1-20)
- Klik **"Pesan Sekarang"**
- Melakukan pembayaran
- Menerima struk dengan nomor meja

#### 2. Pesan Makanan Lagi ke Meja yang Sama
- Customer masuk ke **Riwayat Pemesanan** (menu "Riwayat")
- Melihat daftar pesanan sebelumnya
- Klik tombol **"Pesan Lagi"** pada pesanan yang ingin ditambah
- Otomatis diarahkan ke **Menu Kantin** dengan nomor meja sudah terisi
- Nomor meja tidak perlu diubah (sudah otomatis masuk)
- Dapat memilih menu dan menambah pesanan
- Klik **"Pesan Sekarang"**
- Melakukan pembayaran untuk pesanan tambahan

### Fitur Utama:

✅ **Nomor Meja Otomatis**
- Nomor meja dari pesanan sebelumnya tersimpan
- Saat klik "Pesan Lagi", nomor meja langsung ditampilkan
- Tidak perlu input ulang

✅ **Pesanan Independen**
- Setiap "Pesan Lagi" adalah transaksi terpisah
- Pesanan baru masuk ke meja yang sama
- Pembayaran dilakukan untuk pesanan baru

✅ **Fleksibilitas**
- Customer masih bisa memilih meja lain di Menu Kantin
- Input nomor meja tetap bisa diubah
- Tidak ada batasan berapa kali bisa pesan lagi

## Implementasi Teknis

### File yang Diubah:

#### 1. `src/pages/OrderHistory.tsx`
```tsx
// Tambahan:
- Import useNavigate
- Function handleOrderAgain() untuk navigate ke MarketKantin
- Simpan nomor meja ke localStorage: 'selectedTableNumber'
- Tombol "Pesan Lagi" dengan onClick handler
```

#### 2. `src/pages/MarketKantin.tsx`
```tsx
// Tambahan:
- Baca localStorage 'selectedTableNumber' saat component mount
- Set tableNumber state dari localStorage
- useEffect untuk clear localStorage setelah load
- Nomor meja otomatis terisi tanpa input manual
```

### Data Flow:

```
OrderHistory
   ↓
Klik "Pesan Lagi"
   ↓
handleOrderAgain(tableNumber)
   ↓
localStorage.setItem('selectedTableNumber', tableNumber)
   ↓
navigate('/market-kantin')
   ↓
MarketKantin
   ↓
useEffect: baca localStorage 'selectedTableNumber'
   ↓
setTableNumber(savedTableNumber)
   ↓
Input field nomor meja sudah terisi
   ↓
Hapus data dari localStorage
```

## Contoh Penggunaan:

### Skenario 1: Pesan Lagi ke Meja yang Sama
```
1. Customer pesan Rp 20.000 ke Meja #5 → Bayar
2. Kemudian ingin tambah pesanan lagi
3. Buka Riwayat Pemesanan
4. Klik "Pesan Lagi" pada pesanan Meja #5
5. Otomatis pindah ke Menu Kantin dengan Nomor Meja = 5
6. Pilih menu tambahan
7. Klik "Pesan Sekarang"
8. Pembayaran untuk pesanan tambahan
```

### Skenario 2: Ubah Meja
```
1. Customer klik "Pesan Lagi"
2. Nomor Meja sudah terisi (misal: 5)
3. Customer bisa mengubah input ke meja lain (misal: 7)
4. Pesanan masuk ke Meja #7 (bukan Meja #5)
```

## Testing Checklist:

- [ ] Klik "Pesan Lagi" → nomor meja otomatis terisi
- [ ] Input nomor meja masih bisa diubah
- [ ] Pesanan baru masuk dengan nomor meja yang dipilih
- [ ] localStorage dibersihkan setelah digunakan
- [ ] Multiple "Pesan Lagi" berfungsi dengan baik
- [ ] Pesanan lama tetap tersimpan di Riwayat

## Storage Keys:

- `'selectedTableNumber'` - Tempat penyimpanan nomor meja saat "Pesan Lagi"
- `'tempOrderItems'` - Tempat penyimpanan menu yang dipilih (existing)
- `'orders'` - Tempat penyimpanan semua pesanan (existing)

## Catatan Penting:

⚠️ Data localStorage `'selectedTableNumber'` hanya bersifat sementara
⚠️ Akan otomatis dihapus setelah MarketKantin component mount
⚠️ Tidak mempengaruhi data pesanan lama di Riwayat Pemesanan
⚠️ Customer masih bisa membatalkan meja yang dipilih dengan input manual

---
**Versi**: 1.0.0
**Status**: Production Ready
**Tanggal**: 21 November 2025
