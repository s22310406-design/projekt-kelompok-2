/**
 * CARA MENAMBAHKAN GAMBAR KE MENU ITEMS
 * 
 * Ada beberapa cara untuk menambahkan gambar ke menu:
 * 
 * 1. CARA PALING MUDAH - Copy file ke public/images/
 *    - Simpan gambar ikan cakalang sous ke: public/images/ikan-cakalang-sous.jpg
 *    - Path sudah ada di menu: "/images/ikan-cakalang-sous.jpg"
 *    - Gambar akan langsung muncul setelah refresh halaman
 * 
 * 2. MENGGUNAKAN DATA URL (Embed gambar langsung di code)
 *    - Convert gambar ke base64 menggunakan: https://www.base64-image.de/
 *    - Copy base64 string
 *    - Update menu array di MarketKantin.tsx:
 *      image: "data:image/jpeg;base64,/9j/4AAQSkZJRg..."
 * 
 * 3. MENGGUNAKAN EXTERNAL URL
 *    - Copy URL gambar dari internet
 *    - Update menu array:
 *      image: "https://example.com/image.jpg"
 * 
 * UNTUK GAMBAR IKAN CAKALANG SOUS YANG SUDAH DIKIRIM:
 * - File sudah siap di komputer Anda
 * - Tinggal copy ke: d:\final_frontend\project-front-end-kel-2\public\images\ikan-cakalang-sous.jpg
 * - Atau convert ke base64 dan embed di kode
 * 
 * STRUKTUR FOLDER:
 * public/
 *   ├── images/
 *   │   ├── ikan-cakalang-sous.jpg  (← Simpan gambar di sini)
 *   │   ├── ikan-suir-suir.jpg
 *   │   ├── tempe-sous.jpg
 *   │   └── ... (gambar menu lainnya)
 *   └── kantin.jpg
 * 
 * SETELAH MENAMBAHKAN GAMBAR:
 * 1. Refresh halaman browser (Ctrl+R atau Cmd+R)
 * 2. Jika tidak muncul, hard refresh (Ctrl+F5 atau Cmd+Shift+R)
 * 3. Jika masih tidak muncul, restart dev server:
 *    npm run dev
 */

// Component MenuItemCard di src/components/MenuItemCard.tsx
// sudah siap menampilkan gambar dari:
// - File URLs (/images/...)
// - Data URLs (data:image/jpeg;base64,...)
// - External URLs (https://...)
// - Akan menampilkan placeholder 🍽️ jika gambar gagal dimuat

export const imageSetupInstructions = `
Untuk menambahkan gambar Ikan Cakalang Sous:

1. Simpan gambar ke folder: public/images/ikan-cakalang-sous.jpg
2. Refresh halaman
3. Gambar akan muncul otomatis di menu

Jika file gambar berformat .jpg atau .png, pastikan:
- Nama file: ikan-cakalang-sous.jpg (dengan tanda hubung, bukan spasi)
- Lokasi: d:\\final_frontend\\project-front-end-kel-2\\public\\images\\
- Format: .jpg atau .png
`;
