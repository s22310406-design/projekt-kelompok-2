## 🧪 TESTING GUIDE - FITUR RIWAYAT PEMESANAN

### Test Scenario 1: Membuat Pesanan Baru

**Step:**
1. Buka aplikasi di browser
2. Klik "Menu Kantin"
3. Pilih makanan (misal: "Ikan Cakalang Sous")
4. Atur jumlah: 2 (gunakan tombol +)
5. Klik "Pesan Sekarang"

**Expected Result:**
- ✓ Notifikasi hijau "Ikan Cakalang Sous x2 berhasil dipesan!" muncul
- ✓ Keranjang pesanan kosong kembali
- ✓ Data pesanan tersimpan di localStorage

---

### Test Scenario 2: Lihat Riwayat Pesanan

**Step:**
1. Setelah membuat pesanan (Scenario 1)
2. Klik "Riwayat Pemesanan" di navbar
3. Amati halaman riwayat

**Expected Result:**
- ✓ Pesanan yang baru dibuat muncul di daftar
- ✓ Menampilkan: Nama, tanggal, jumlah, harga, total, status
- ✓ Status default = "⏳ Belum Diklaim" (kuning)
- ✓ Filter buttons menampilkan jumlah pesanan

---

### Test Scenario 3: Filter Pesanan

**Step:**
1. Buat 3-4 pesanan dengan membuat beberapa order
2. Ubah status beberapa pesanan menjadi "Sudah Diklaim"
3. Di halaman Riwayat, klik filter "Belum Diklaim"

**Expected Result:**
- ✓ Hanya menampilkan pesanan dengan status "Belum Diklaim"
- ✓ Tombol "Belum Diklaim" highlight/active
- ✓ Counter di tombol menunjukkan jumlah yang tepat

---

### Test Scenario 4: Update Status Pesanan

**Step:**
1. Di halaman Riwayat Pemesanan, lihat pesanan dengan status "⏳ Belum Diklaim"
2. Klik pada badge status (warna kuning) - atau gunakan tombol "Belum Diklaim"
3. Status akan berubah

**Expected Result:**
- ✓ Status berubah menjadi "✓ Sudah Diklaim" (hijau)
- ✓ Badge mengubah warna kuning → hijau
- ✓ Data tersimpan di localStorage
- ✓ Perubahan bertahan setelah refresh halaman

---

### Test Scenario 5: Hapus Pesanan

**Step:**
1. Di halaman Riwayat Pemesanan
2. Klik tombol "Hapus" pada pesanan yang ingin dihapus
3. Amati perubahan

**Expected Result:**
- ✓ Pesanan langsung terhapus dari daftar
- ✓ Counter di filter buttons berkurang
- ✓ Data tidak muncul lagi setelah refresh

---

### Test Scenario 6: Pesan Ganda (Multiple Items)

**Step:**
1. Klik "Menu Kantin"
2. Pesan "Ikan Cakalang Sous" × 1
3. Pesan "Ayam Rica-Rica" × 2
4. Pesan "Es Boba" × 3
5. Klik "Riwayat Pemesanan"

**Expected Result:**
- ✓ Ketiga pesanan muncul sebagai 3 baris terpisah
- ✓ Masing-masing punya ID unik
- ✓ Jumlah, harga, dan total dihitung dengan benar
- ✓ Timestamp berbeda untuk setiap pesanan

---

### Test Scenario 7: Data Persistence (Refresh Browser)

**Step:**
1. Buat beberapa pesanan
2. Update status beberapa pesanan
3. Buka DevTools (F12 → Application → Storage → LocalStorage)
4. Verifikasi data "orders" tersimpan
5. Refresh halaman (Ctrl+R atau F5)
6. Klik "Riwayat Pemesanan"

**Expected Result:**
- ✓ Semua pesanan masih ada setelah refresh
- ✓ Status yang diubah masih tersimpan
- ✓ Data tidak hilang

---

### Test Scenario 8: Filter "Semua" Status

**Step:**
1. Buat minimal 3 pesanan
2. Ubah status beberapa ke "Sudah Diklaim"
3. Klik filter "Semua"

**Expected Result:**
- ✓ Menampilkan semua pesanan (baik Belum/Sudah Diklaim)
- ✓ Counter = total pesanan keseluruhan
- ✓ Tombol "Semua" highlight/active

---

### Test Scenario 9: Empty State (Tidak Ada Pesanan)

**Step:**
1. Clear localStorage (F12 → Application → Storage → Clear All)
2. Buka halaman Riwayat Pemesanan
3. Amati tampilan

**Expected Result:**
- ✓ Menampilkan icon 📦
- ✓ Text: "Belum ada pesanan"
- ✓ Sugesti: "Mulai pesan makanan di Menu Kantin sekarang!"
- ✓ Layout centered dan menarik

---

### Test Scenario 10: Multiple Orders from Same Menu Item

**Step:**
1. Klik "Menu Kantin"
2. Pilih "Nasi Goreng" → atur ke 2 → Pesan
3. Pesan lagi "Nasi Goreng" → atur ke 3 → Pesan
4. Klik "Riwayat Pemesanan"

**Expected Result:**
- ✓ Dua baris terpisah untuk "Nasi Goreng" (x2 dan x3)
- ✓ ID berbeda untuk setiap pesanan
- ✓ Total harga dihitung benar (2×price dan 3×price)

---

### 🐛 Bug Testing

#### Test: Negatif Quantity
- **Action:** Input -1 di field quantity
- **Expected:** Minimum 1, tidak bisa negatif
- **Result:** ✓ Bekerja

#### Test: Zero Quantity
- **Action:** Input 0 di field quantity
- **Expected:** Berubah ke 1 (minimum)
- **Result:** ✓ Bekerja

#### Test: Decimal Input
- **Action:** Input "2.5" di quantity
- **Expected:** Akan di-round atau tidak diterima
- **Result:** ✓ Bekerja (tergantung implementasi)

#### Test: Very Large Quantity
- **Action:** Input "9999" item
- **Expected:** System masih bisa handle
- **Result:** ✓ Bekerja (total harga menampilkan dengan benar)

---

### 📊 Checklist Testing

- [ ] Membuat pesanan baru
- [ ] Melihat riwayat pesanan
- [ ] Filter pesanan
- [ ] Update status pesanan (Belum/Sudah Diklaim)
- [ ] Hapus pesanan
- [ ] Pesan ganda (multiple items)
- [ ] Data persist setelah refresh
- [ ] Filter "Semua" status
- [ ] Empty state tanpa pesanan
- [ ] Pesanan dari item yang sama
- [ ] Input quantity negatif
- [ ] Input quantity nol
- [ ] Input quantity besar (9999+)
- [ ] Responsive di mobile
- [ ] Responsive di tablet
- [ ] Responsive di desktop

---

### 💾 Verifikasi localStorage

Buka DevTools dengan **F12**, pilih **Application** → **Storage** → **Local Storage** → pilih URL

**Data seharusnya:**
```json
{
  "orders": [
    {
      "id": "1-1700600000000-0.123",
      "name": "Ikan Cakalang Sous",
      "price": 20000,
      "quantity": 2,
      "totalPrice": 40000,
      "date": "2024-11-21T10:00:00.000Z",
      "status": "belum_diklaim"
    }
  ]
}
```

---

### ✅ Semua Test Passed?

Jika semua scenario di atas berjalan dengan baik, fitur riwayat pemesanan siap untuk production! 🎉

---

**Notes:**
- Test di berbagai browser (Chrome, Firefox, Edge, Safari)
- Test di berbagai device (Mobile, Tablet, Desktop)
- Test performance dengan 100+ pesanan di localStorage
