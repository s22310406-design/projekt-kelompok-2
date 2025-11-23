import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOrders } from '../context/OrderContext';

const OrderHistory = () => {
  const navigate = useNavigate();
  const { orders, deleteOrder } = useOrders();
  const [filterStatus, setFilterStatus] = useState<'semua' | 'belum_diklaim' | 'sudah_diklaim'>('semua');

  const filteredOrders = filterStatus === 'semua' 
    ? orders 
    : orders.filter(order => order.status === filterStatus);

  const handleOrderAgain = (tableNumber: number | undefined) => {
    if (tableNumber) {
      // Simpan nomor meja ke localStorage untuk digunakan di MarketKantin
      localStorage.setItem('selectedTableNumber', tableNumber.toString());
      navigate('/market-kantin');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 pb-16">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent mb-2">
            Riwayat Pemesanan
          </h1>
          <p className="text-gray-600">Kelola pesanan makanan Anda</p>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-3 mb-6 flex-wrap">
          <button
            onClick={() => setFilterStatus('semua')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              filterStatus === 'semua'
                ? 'bg-orange-500 text-white shadow-lg'
                : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-orange-500'
            }`}
          >
            Semua ({orders.length})
          </button>
        </div>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <div className="text-6xl mb-4">📦</div>
            <p className="text-2xl font-semibold text-gray-800 mb-2">Belum ada pesanan</p>
            <p className="text-gray-500">Mulai pesan makanan di Menu Kantin sekarang!</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {filteredOrders.map((order) => (
              <div key={order.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden border-l-4 border-orange-500">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4 flex-wrap gap-2">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-800 mb-1">{order.name}</h3>
                      <p className="text-sm text-gray-500">
                        📅 {new Date(order.date).toLocaleString('id-ID', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4 pb-4 border-b-2 border-gray-100">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Jumlah</p>
                      <p className="text-lg font-bold text-orange-600">{order.quantity} item</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Harga Satuan</p>
                      <p className="text-lg font-bold text-gray-800">Rp {order.price.toLocaleString('id-ID')}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Total Harga</p>
                      <p className="text-lg font-bold text-green-600">Rp {order.totalPrice.toLocaleString('id-ID')}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Nomor Meja</p>
                      <p className="text-lg font-bold text-blue-600">
                        {order.tableNumber ? `Meja #${order.tableNumber}` : '-'}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">ID Pesanan</p>
                      <p className="text-sm font-mono text-gray-600">{order.id}</p>
                    </div>
                  </div>

                  <div className="flex gap-2 justify-end">
                    <button
                      onClick={() => handleOrderAgain(order.tableNumber)}
                      className="px-4 py-2 rounded-lg font-semibold bg-green-500 hover:bg-green-600 text-white transition-all"
                    >
                      Pesan Lagi
                    </button>
                    <button
                      onClick={() => deleteOrder(order.id)}
                      className="px-4 py-2 rounded-lg font-semibold bg-red-500 hover:bg-red-600 text-white transition-all"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistory;
