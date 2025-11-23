import { useState, useEffect } from 'react';
import { usePayment } from '../context/PaymentContext';
import { useOrders } from '../context/OrderContext';

interface TableOrder {
  tableNumber: number;
  status: 'using' | 'served' | 'waiting';
  orderCount: number;
  total: number;
  receiptNumber?: string;
  orderTime?: string;
}

const TableManagement = () => {
  const { receipts } = usePayment();
  const { orders } = useOrders();
  const [tables, setTables] = useState<TableOrder[]>([]);
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    // Generate table orders from receipts and orders
    const tableMap = new Map<number, TableOrder>();

    receipts.forEach(receipt => {
      const existing = tableMap.get(receipt.tableNumber) || {
        tableNumber: receipt.tableNumber,
        status: 'using' as const,
        orderCount: 1,
        total: receipt.total,
        receiptNumber: receipt.receiptNumber,
        orderTime: receipt.timestamp
      };
      tableMap.set(receipt.tableNumber, existing);
    });

    // Add table numbers that don't have receipts yet (from orders)
    const usedTables = new Set(receipts.map(r => r.tableNumber));
    const allTableNumbers = Array.from({ length: 20 }, (_, i) => i + 1); // Assume 20 tables

    allTableNumbers.forEach(tableNum => {
      if (!usedTables.has(tableNum)) {
        const tableOrders = orders.filter((o: any) => o.tableNumber === tableNum);
        if (tableOrders.length > 0) {
          const total = tableOrders.reduce((sum: number, o: any) => sum + o.totalPrice, 0);
          tableMap.set(tableNum, {
            tableNumber: tableNum,
            status: 'waiting' as const,
            orderCount: tableOrders.length,
            total
          });
        }
      }
    });

    setTables(Array.from(tableMap.values()).sort((a, b) => a.tableNumber - b.tableNumber));
  }, [receipts, orders]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'using':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'served':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'waiting':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'using':
        return '🍽️ Sedang Digunakan';
      case 'served':
        return '✓ Sudah Diantar';
      case 'waiting':
        return '⏳ Dalam Proses';
      default:
        return status;
    }
  };

  const handleTableClick = (tableOrder: TableOrder | undefined) => {
    if (tableOrder) {
      setNotification('⚠️ Meja sedang digunakan oleh pelanggan lain');
    } else {
      setNotification('✓ Meja kosong, bisa digunakan');
    }
    // Notif hilang setelah 3 detik
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent mb-2">
            Manajemen Meja
          </h1>
          <p className="text-gray-600">Pantau status meja yang tersedia</p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-gray-300">
            <p className="text-sm text-gray-600 mb-1">Meja Tersedia</p>
            <p className="text-3xl font-bold text-gray-600">
              {Array.from({ length: 20 }, (_, i) => i + 1).length - tables.length}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
            <p className="text-sm text-gray-600 mb-1">Meja Sedang Dipakai</p>
            <p className="text-3xl font-bold text-green-600">
              {tables.length}
            </p>
          </div>
        </div>

        {/* Tables Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {Array.from({ length: 20 }, (_, i) => i + 1).map(tableNum => {
            const tableOrder = tables.find(t => t.tableNumber === tableNum);

            return (
              <button
                key={tableNum}
                onClick={() => handleTableClick(tableOrder)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  tableOrder
                    ? `border-gray-300 ${getStatusColor(tableOrder.status)} hover:shadow-lg cursor-pointer`
                    : 'border-gray-200 bg-white text-gray-400 hover:border-gray-300 cursor-pointer'
                }`}
              >
                <p className="text-2xl font-bold mb-2">#{tableNum}</p>
                {tableOrder ? (
                  <p className="text-xs font-semibold">{getStatusLabel(tableOrder.status)}</p>
                ) : (
                  <p className="text-xs">Kosong</p>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Notification */}
      {notification && (
        <div className="fixed bottom-8 right-8 bg-blue-500 text-white px-6 py-4 rounded-lg shadow-lg animate-bounce z-50 text-center font-semibold max-w-xs">
          {notification}
        </div>
      )}
    </div>
  );
};

export default TableManagement;
