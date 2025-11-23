#!/usr/bin/env bash
# Installation & Setup Guide - Fitur Riwayat Pemesanan

## 📦 CARA INSTALL DAN SETUP

### Prerequisites
✅ Node.js v16+ 
✅ npm atau yarn
✅ Git
✅ VS Code (recommended)

---

## 🚀 LANGKAH 1: Clone Repository

```bash
cd d:\final_frontend
# Atau sesuai direktori Anda
```

---

## 🚀 LANGKAH 2: Install Dependencies

```bash
npm install
```

**Output yang diharapkan:**
```
added XXX packages, and audited XXX packages
```

---

## 🚀 LANGKAH 3: Verify All Files Exist

Pastikan file-file berikut sudah ada:

**Core Files:**
```
✓ src/context/OrderContext.tsx
✓ src/pages/OrderHistory.tsx
✓ src/pages/MarketKantin.tsx (updated)
✓ src/components/Navbar.tsx (updated)
✓ src/App.tsx (updated)
✓ src/styles/order-history.css
✓ src/utils/orderHelpers.ts
```

**Documentation:**
```
✓ QUICK_START.md
✓ DOKUMENTASI_RIWAYAT_PEMESANAN.md
✓ TESTING_GUIDE.md
✓ RINGKASAN_IMPLEMENTASI.md
✓ README_FITUR_BARU.md
✓ VISUAL_GUIDE.md
✓ CHECKLIST_IMPLEMENTASI.md
```

---

## 🚀 LANGKAH 4: Start Development Server

```bash
npm run dev
```

**Output yang diharapkan:**
```
  VITE v7.1.7  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Press h + enter to show help
```

---

## 🚀 LANGKAH 5: Buka Browser

```
http://localhost:5173
```

**Atau sesuai dengan port yang ditampilkan di terminal**

---

## ✅ VERIFICATION CHECKLIST

### Navbar
- [ ] Tombol "Beranda" muncul
- [ ] Tombol "Menu Kantin" muncul
- [ ] Tombol "Riwayat Pemesanan" muncul ← NEW
- [ ] Styling orange-red gradient
- [ ] Responsif untuk mobile

### Menu Kantin
- [ ] Daftar menu muncul
- [ ] Bisa pilih menu
- [ ] Bisa atur quantity
- [ ] Bisa klik "Pesan Sekarang"
- [ ] Pesanan tersimpan dengan notifikasi hijau

### Riwayat Pemesanan
- [ ] Klik tombol "Riwayat Pemesanan" di navbar
- [ ] Halaman riwayat muncul
- [ ] Pesanan yang dibuat tadi muncul di list
- [ ] Filter buttons muncul (Semua, Belum Diklaim, Sudah Diklaim)
- [ ] Detail pesanan lengkap ditampilkan
- [ ] Klik status badge untuk update
- [ ] Tombol hapus berfungsi

---

## 🐛 TROUBLESHOOTING

### Error: Module not found
```
Error: Cannot find module '@/context/OrderContext'
```

**Solusi:**
1. Pastikan path file benar
2. Cek folder structure:
   ```
   src/
   ├── context/
   │   └── OrderContext.tsx ← HARUS ADA
   ```
3. Restart dev server: `npm run dev`

### Error: useOrders must be used within OrderProvider
```
Error: useOrders must be used within OrderProvider
```

**Solusi:**
1. Buka `src/App.tsx`
2. Pastikan ada:
   ```tsx
   <OrderProvider>
     {/* aplikasi */}
   </OrderProvider>
   ```
3. Restart dev server

### Data tidak tersimpan
**Solusi:**
1. Buka DevTools: F12
2. Go to: Application → Storage → LocalStorage
3. Klik "Clear All"
4. Refresh halaman: F5
5. Buat pesanan baru
6. Check localStorage lagi

### Styling tidak muncul
**Solusi:**
1. Pastikan Tailwind CSS sudah installed
2. Restart dev server: `npm run dev`
3. Clear browser cache: Ctrl+Shift+Del
4. Refresh halaman: F5

### Tombol Riwayat tidak muncul di navbar
**Solusi:**
1. Buka `src/components/Navbar.tsx`
2. Cek ada kode:
   ```tsx
   <NavLink to="/order-history" className={linkClass}>
     Riwayat Pemesanan
   </NavLink>
   ```
3. Buka `src/App.tsx`
4. Cek ada route:
   ```tsx
   <Route path="/order-history" element={<OrderHistory />} />
   ```
5. Restart dev server

---

## 📊 Verify Installation

### Via Terminal

```bash
# Check if files exist
cd d:\final_frontend\project-front-end-kel-2

# List context folder
ls src/context/

# Output should show:
# OrderContext.tsx

# List pages
ls src/pages/

# Output should show:
# Home.tsx
# MarketKantin.tsx
# NotFound.tsx
# OrderHistory.tsx ← NEW

# Check npm packages
npm list react
npm list react-router-dom
npm list tailwindcss
```

### Via Browser DevTools

1. Buka aplikasi: http://localhost:5173
2. Buka DevTools: F12
3. Tab **Console**:
   - Tidak ada error merah
   - Bisa lihat warning (normal)

4. Tab **Application → Storage → LocalStorage**:
   - URL aplikasi
   - Key "orders" (akan ada setelah buat pesanan)

---

## 🎯 Test Quick Flow

1. **Buat Pesanan:**
   - Klik "Menu Kantin"
   - Pilih "Ikan Cakalang Sous"
   - Atur qty: 2
   - Klik "Pesan Sekarang"
   - Lihat notifikasi hijau ✓

2. **Lihat Riwayat:**
   - Klik "Riwayat Pemesanan"
   - Lihat pesanan muncul ✓
   - Lihat detail lengkap ✓

3. **Update Status:**
   - Klik badge "⏳ Belum Diklaim"
   - Lihat berubah ke "✓ Sudah Diklaim" ✓

4. **Filter:**
   - Klik "Belum Diklaim"
   - Klik "Sudah Diklaim"
   - Klik "Semua" ✓

5. **Hapus:**
   - Klik tombol "Hapus"
   - Pesanan hilang ✓

---

## 💾 Data in localStorage

Buka DevTools → Application → LocalStorage

**Key:** `orders`

**Value contoh:**
```json
[
  {
    "id": "1-1700600000000-0.123",
    "name": "Ikan Cakalang Sous",
    "price": 20000,
    "quantity": 2,
    "totalPrice": 40000,
    "date": "2024-11-21T10:30:00.000Z",
    "status": "belum_diklaim"
  }
]
```

---

## 🛠️ Development Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Lint code
npm run lint

# Preview production build
npm run preview
```

---

## 📋 File Checklist (Double-check)

Buka file manager dan verifikasi:

- [ ] `src/context/OrderContext.tsx` - Ada & ter-import
- [ ] `src/pages/OrderHistory.tsx` - Ada & ter-import
- [ ] `src/App.tsx` - Ada <OrderProvider> & route /order-history
- [ ] `src/components/Navbar.tsx` - Ada link Riwayat Pesanan
- [ ] `src/pages/MarketKantin.tsx` - Ada useOrders() hook
- [ ] `src/styles/order-history.css` - Ada (CSS file)
- [ ] `src/utils/orderHelpers.ts` - Ada (Utils file)

---

## 🎓 Documentation Reading Order

1. **QUICK_START.md** ← Start here (5 min)
2. **VISUAL_GUIDE.md** ← Understand UI (10 min)
3. **TESTING_GUIDE.md** ← Test features (15 min)
4. **DOKUMENTASI_RIWAYAT_PEMESANAN.md** ← Details (20 min)
5. **RINGKASAN_IMPLEMENTASI.md** ← Full info (15 min)

---

## ✅ SUCCESS INDICATORS

Anda berhasil setup jika:

✅ Dev server jalan tanpa error
✅ Browser bisa buka aplikasi
✅ Navbar punya 3 tombol (Beranda, Menu, Riwayat)
✅ Bisa klik Menu Kantin
✅ Bisa buat pesanan
✅ Bisa lihat riwayat
✅ Bisa update status
✅ Data tersimpan di localStorage
✅ Tidak ada error di console

---

## 🔗 Quick Links

| Resource | File |
|----------|------|
| Quick Setup | QUICK_START.md |
| Visual Guide | VISUAL_GUIDE.md |
| Testing | TESTING_GUIDE.md |
| Full Docs | DOKUMENTASI_RIWAYAT_PEMESANAN.md |
| Complete Summary | RINGKASAN_IMPLEMENTASI.md |
| Features | README_FITUR_BARU.md |

---

## 🆘 Emergency Troubleshooting

### Nothing works!

```bash
# 1. Stop dev server (Ctrl+C)
# 2. Clear node_modules and cache
rm -r node_modules
rm package-lock.json
npm cache clean --force

# 3. Fresh install
npm install

# 4. Start dev server
npm run dev

# 5. Open in browser
# http://localhost:5173
```

### Clear everything!

```bash
# In browser DevTools (F12)
# Application → Storage → Clear Site Data
# OR
# Go to: Settings → Advanced → Clear browsing data → All time

# Then refresh page
```

---

## 📞 Need Help?

1. **Check the docs** - Dokumentasi sudah sangat lengkap
2. **Check console errors** - F12 → Console tab
3. **Check localStorage** - F12 → Application → Storage
4. **Restart dev server** - Ctrl+C, then `npm run dev`
5. **Fresh install** - Follow "Emergency Troubleshooting"

---

## 🎉 Installation Complete!

Jika semua langkah di atas berhasil, Anda siap untuk:

1. ✅ Menggunakan aplikasi
2. ✅ Testing fitur
3. ✅ Customizing lebih lanjut
4. ✅ Deploy ke production

---

**Selamat! Fitur riwayat pemesanan sudah siap digunakan! 🚀**

---

**Last Updated:** 21 November 2024

**Support:** Lihat documentasi di folder root

**Happy Coding! 💻✨**
