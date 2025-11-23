const Home = () => {
  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url('/kantin.jpg')" }}
    >
      {/* Dark Overlay */}
      <div className="min-h-screen bg-black/50">
        <div className="max-w-4xl mx-auto px-4 py-8 pb-24">
          {/* Welcome Card */}
          <div className="bg-white/95 backdrop-blur-sm shadow-2xl p-8 rounded-2xl border-t-4 border-orange-500 mt-12">
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
              Selamat Datang di Kantin Unklab
            </h1>
            <p className="text-gray-700 leading-relaxed mb-6 text-lg">
              Aplikasi pemesanan makanan kantin yang mudah, cepat, dan terpercaya. Pilih menu favorit Anda dan lakukan pemesanan dengan cukup beberapa klik!
            </p>
            
            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-500">
                <p className="font-semibold text-orange-700">Cepat</p>
                <p className="text-sm text-gray-600">Pesan dalam hitungan detik</p>
              </div>
              <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                <p className="font-semibold text-red-700">Variatif</p>
                <p className="text-sm text-gray-600">Menu makanan pilihan setiap hari</p>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
                <p className="font-semibold text-yellow-700">Terjangkau</p>
                <p className="text-sm text-gray-600">Harga yang bersahabat</p>
              </div>
            </div>

            {/* How to Use */}
            <div className="bg-gradient-to-r from-orange-50 to-red-50 border-2 border-orange-200 p-6 rounded-xl">
              <h2 className="text-xl font-bold text-orange-700 mb-4 flex items-center gap-2">
                Cara Menggunakan:
              </h2>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-center gap-3">
                  <span className="bg-orange-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">1</span>
                  <span>Klik menu <strong>"Menu Kantin"</strong> di atas untuk melihat daftar makanan</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="bg-orange-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">2</span>
                  <span>Pilih makanan yang ingin Anda pesan</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="bg-orange-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">3</span>
                  <span>Atur jumlah pesanan sesuai kebutuhan</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="bg-orange-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">4</span>
                  <span>Klik <strong>"Pesan Sekarang"</strong> untuk menyelesaikan pemesanan</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="bg-orange-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">5</span>
                  <span>Klik <strong>"Meja"</strong> untuk melihat ketersediaan meja yang bisa digunakan</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="bg-orange-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">6</span>
                  <span>Klik <strong>"Riwayat"</strong> untuk memeriksa daftar pesanan sebelumnya dan memesan kembali makanan dengan mudah</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
