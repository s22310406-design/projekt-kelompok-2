# 📸 VISUAL GUIDE - Fitur Riwayat Pemesanan

## 🎬 Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    APLIKASI KANTIN UNKLAB                   │
├─────────────────────────────────────────────────────────────┤
│                          NAVBAR                             │
│  [Kantin Unklab] [Beranda] [Menu Kantin] [Riwayat] ◄─ BARU │
└─────────────────────────────────────────────────────────────┘
         │                │                    │
         ▼                ▼                    ▼
    ┌─────────┐    ┌──────────────┐    ┌─────────────────┐
    │ BERANDA │    │ MENU KANTIN  │    │ RIWAYAT PESANAN │ ◄─ PAGE BARU
    └─────────┘    └──────────────┘    └─────────────────┘
                         │                    ▲
                         │                    │
                    ┌────▼────────┐           │
                    │ PILIH MENU   │           │
                    ├──────────────┤           │
                    │ Atur Jumlah  │           │
                    ├──────────────┤           │
                    │ Pesan Sekarang          │
                    └───┬──────────┘           │
                        │                     │
                        │ ✅ Simpan           │
                        │ (localStorage)      │
                        │                     │
                        └─────────────────────┘
```

## 🖥️ Halaman 1: NAVBAR (Updated)

```
╔═══════════════════════════════════════════════════════════════════╗
║                    Kantin Unklab                                  ║
║             [Beranda] [Menu Kantin] [Riwayat Pesanan] ← NEW      ║
║                         (orange-red gradient)                     ║
╚═══════════════════════════════════════════════════════════════════╝
```

**Fitur:**
- ✅ Tombol "Riwayat Pesanan" baru di sebelah "Menu Kantin"
- ✅ Styling gradient orange-red sama dengan tombol lain
- ✅ Active state = background putih, highlight
- ✅ Responsive untuk mobile

---

## 🖥️ Halaman 2: RIWAYAT PEMESANAN (PAGE BARU)

### Header Section
```
╔════════════════════════════════════════════════════════════════════╗
║                                                                    ║
║  📋 Riwayat Pemesanan                                             ║
║     Kelola pesanan makanan Anda                                   ║
║                                                                    ║
╚════════════════════════════════════════════════════════════════════╝
```

### Filter Section
```
╔════════════════════════════════════════════════════════════════════╗
║                                                                    ║
║  [Semua (5)]  [Belum Diklaim (3)]  [Sudah Diklaim (2)]           ║
║   ▲ active      ▲ filter button      ▲ filter button            ║
║   (orange)      (hover: border)      (hover: border)             ║
║                                                                    ║
╚════════════════════════════════════════════════════════════════════╝
```

### Order Card (Belum Diklaim)
```
╔════════════════════════════════════════════════════════════════════╗
║ │ Nasi Goreng                    [⏳ Belum Diklaim] ◄─ Clickable  ║
║ │ 📅 21 Nov 2024, 10:30                                           ║
║ ├────────────────────────────────────────────────────────────────┤
║ │ Jumlah: 2 item  │ Harga: Rp 25.000  │ Total: Rp 50.000        ║
║ │ ID: 1-1700600000-0123                                          ║
║ ├────────────────────────────────────────────────────────────────┤
║ │                    [Sudah Diklaim]  [Hapus]                    ║
║ │                    (green button)    (red button)              ║
║ └────────────────────────────────────────────────────────────────┘
```

### Order Card (Sudah Diklaim)
```
╔════════════════════════════════════════════════════════════════════╗
║ │ Ayam Rica-Rica                   [✓ Sudah Diklaim] ◄─ Clickable ║
║ │ 📅 21 Nov 2024, 09:15                                           ║
║ ├────────────────────────────────────────────────────────────────┤
║ │ Jumlah: 1 item  │ Harga: Rp 20.000  │ Total: Rp 20.000        ║
║ │ ID: 5-1700599500-0456                                          ║
║ ├────────────────────────────────────────────────────────────────┤
║ │                    [Belum Diklaim]  [Hapus]                    ║
║ │                    (yellow button)   (red button)              ║
║ └────────────────────────────────────────────────────────────────┘
```

### Empty State (Jika tidak ada pesanan)
```
╔════════════════════════════════════════════════════════════════════╗
║                                                                    ║
║                            📦                                      ║
║                      Belum ada pesanan                            ║
║            Mulai pesan makanan di Menu Kantin sekarang!           ║
║                                                                    ║
╚════════════════════════════════════════════════════════════════════╝
```

---

## 🖥️ Halaman 3: MENU KANTIN (Updated)

### Sebelum (Old)
```
╔════════════════════════════════════════════════════════════════════╗
║ [Menu]                          [Pesanan Anda]                    ║
║ ┌──────────────────┐           ┌──────────────────┐               ║
║ │ [Cari menu...]   │           │ Belum ada pesanan│               ║
║ │                  │           │                  │               ║
║ │ • Ikan Cakalang  │           │ Total: Rp 0      │               ║
║ │ • Ayam Rica-Rica │           │ [Pesan Sekarang] │               ║
║ │ • Nasi Goreng    │           └──────────────────┘               ║
║ │                  │                                              ║
║ └──────────────────┘                                              ║
╚════════════════════════════════════════════════════════════════════╝
```

### Sesudah (New - dengan integration)
```
┌────────────────────────────────────────────────────────────────────┐
│ [Cari menu...]                                                     │
│                                                                    │
│ ┌─────────────────────────────────────────────────────────────┐   │
│ │ • Ikan Cakalang Sous - Rp 20.000                            │   │
│ │   Ikan cakalang dengan bumbu sous yang gurih dan lezat     │   │
│ │   Jumlah: [−] 1 [+]      [+ Pesan] ← UPDATE               │   │
│ ├─────────────────────────────────────────────────────────────┤   │
│ │ • Ayam Rica-Rica - Rp 20.000                               │   │
│ │   Ayam rica-rica dengan rasa pedas dan gurih              │   │
│ │   Jumlah: [−] 1 [+]      [+ Pesan]                        │   │
│ └─────────────────────────────────────────────────────────────┘   │
│                                                                    │
│                    ✅ Order berhasil disimpan! ← Notif            │
└────────────────────────────────────────────────────────────────────┘
```

---

## 🎬 User Journey

### Scenario 1: Buat Pesanan
```
1. Pengguna: Klik "Menu Kantin"
   ↓
2. Sistem: Tampilkan daftar menu
   ↓
3. Pengguna: Pilih "Nasi Goreng", atur qty: 2
   ↓
4. Pengguna: Klik "Pesan Sekarang"
   ↓
5. Sistem: Simpan ke localStorage + OrderContext
   ↓
6. Sistem: Tampilkan notifikasi hijau ✅
   ↓
7. Pengguna: Lihat riwayat pesanan
   ↓
8. Sistem: Tampilkan pesanan di halaman riwayat ✓
```

### Scenario 2: Update Status
```
1. Pengguna: Klik "Riwayat Pesanan"
   ↓
2. Sistem: Tampilkan daftar pesanan
   ↓
3. Pengguna: Klik badge "⏳ Belum Diklaim" (kuning)
   ↓
4. Sistem: Update status → "✓ Sudah Diklaim" (hijau)
   ↓
5. Sistem: Simpan ke localStorage
   ↓
6. Pengguna: Lihat perubahan status ✓
```

### Scenario 3: Filter Pesanan
```
1. Pengguna: Klik filter "Belum Diklaim"
   ↓
2. Sistem: Filter dan tampilkan hanya pesanan belum diklaim
   ↓
3. Pengguna: Klik filter "Sudah Diklaim"
   ↓
4. Sistem: Filter dan tampilkan hanya pesanan sudah diklaim
   ↓
5. Pengguna: Klik filter "Semua"
   ↓
6. Sistem: Tampilkan semua pesanan ✓
```

---

## 🎨 Color Scheme

```
PRIMARY (Active/Orange):      #f97316 (orange-500)
SECONDARY (Red):             #ef4444 (red-500)
SUCCESS (Green/Diklaim):     #22c55e (green-500)
WARNING (Yellow/Belum):      #eab308 (yellow-500)
BACKGROUND:                  #f9fafb (gray-50)
CARD:                        #ffffff (white)
TEXT:                        #1f2937 (gray-800)
MUTED:                       #6b7280 (gray-500)
```

---

## 📱 Responsive Breakpoints

### Mobile (< 640px)
```
┌──────────────────────┐
│   Kantin Unklab      │
│ [Beranda]            │
│ [Menu Kantin]        │
│ [Riwayat Pesanan]    │ ← Stack vertikal
└──────────────────────┘

[Order Card]
[Order Card]
[Order Card]
```

### Tablet (640px - 1024px)
```
┌────────────────────────────────────┐
│        Kantin Unklab               │
│ [Beranda] [Menu] [Riwayat]        │ ← Horizontal
└────────────────────────────────────┘

[Order Card] [Order Card]
[Order Card] [Order Card]
```

### Desktop (> 1024px)
```
┌─────────────────────────────────────────────┐
│           Kantin Unklab                     │
│ [Beranda] [Menu Kantin] [Riwayat Pesanan]  │
└─────────────────────────────────────────────┘

[Order Card] [Order Card] [Order Card]
[Order Card] [Order Card] [Order Card]
```

---

## 📊 Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    REACT APP (App.tsx)                      │
│                   <OrderProvider>                           │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │       OrderContext (State Management)               │   │
│  │  ├─ orders: OrderItem[]                            │   │
│  │  ├─ addOrder(item)                                 │   │
│  │  ├─ updateOrderStatus(id, status)                  │   │
│  │  ├─ deleteOrder(id)                                │   │
│  │  └─ clearAllOrders()                               │   │
│  └──────────────────────────────────────────────────────┘   │
│           │                    │                            │
│           ▼                    ▼                            │
│    ┌────────────────┐   ┌────────────────┐               │
│    │ localStorage   │   │ React State    │               │
│    │   (Persist)    │   │   (In Memory)  │               │
│    └────────────────┘   └────────────────┘               │
│           │                    │                            │
│           └────────┬───────────┘                            │
│                    ▼                                        │
│      ┌─────────────────────────┐                           │
│      │   useOrders() Hook      │                           │
│      │   (Access data)         │                           │
│      └─────────────────────────┘                           │
│           │           │                                    │
│           ▼           ▼                                    │
│    ┌─────────────┐ ┌──────────────────┐                   │
│    │ MarketKantin│ │ OrderHistory     │                   │
│    │  (Add Order)│ │ (View/Update)    │                   │
│    └─────────────┘ └──────────────────┘                   │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔄 Component Interaction

```
                    ┌─────────────┐
                    │   Navbar    │
                    └──────┬──────┘
                           │ router
                ┌──────────┼──────────┐
                ▼          ▼          ▼
            ┌────────┐ ┌────────┐ ┌──────────────┐
            │ Home   │ │ Market │ │ OrderHistory │◄─ NEW
            └────────┘ │ Kantin │ └──────────────┘
                       └────┬───┘        ▲
                            │           │
                    useOrders()      useOrders()
                            │           │
                            └─────┬─────┘
                                  │
                         ┌────────▼────────┐
                         │  OrderContext   │
                         │ localStorage    │
                         └─────────────────┘
```

---

## ✨ Animasi & Effects

### Card Entrance
```
┌─────────────────────────────┐
│ [Slide-in from bottom]      │ ← 0.3s ease-out
│ [Fade-in opacity]           │
└─────────────────────────────┘
```

### Status Badge Hover
```
Before:  [⏳ Belum Diklaim]
         │
         ├─ Scale: 1.0
         ├─ Shadow: none
         └─ Cursor: pointer
         
After:   [⏳ Belum Diklaim]
         │
         ├─ Scale: 1.05 ← Zoom
         ├─ Shadow: 0 4px 12px rgba(0,0,0,0.15)
         └─ Smooth transition: 0.3s
```

### Toast Notification
```
┌──────────────────────────────────┐
│ ✅ Pesanan berhasil disimpan!   │ ← Bounce animation
│ [Fixed bottom-right]            │
│ [Auto-hide after 3s]            │
└──────────────────────────────────┘
```

---

## 📋 Summary

**File Structure yang Divisualisasikan:**
```
Navbar (Updated)
    ├── Beranda → Home.tsx
    ├── Menu Kantin → MarketKantin.tsx (Updated)
    └── Riwayat Pesanan → OrderHistory.tsx (NEW)
         ↑
         └── Context: OrderContext.tsx (NEW)
              ├── localStorage integration
              ├── State management
              └── Data persistence
```

---

**Dibuat dengan ❤️ untuk Kantin Unklab**
