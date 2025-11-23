import { useState, useEffect } from 'react';
import { useOrders } from '../context/OrderContext';
import { usePayment } from '../context/PaymentContext';
import PaymentModal from '../components/PaymentModal';
import ReceiptDisplay from '../components/ReceiptDisplay';
import MenuItemCard from '../components/MenuItemCard';
import type { Receipt } from '../context/PaymentContext';

interface MenuItem {
  id: number;
  name: string;
  price: number;
  description: string;
  category: string;
  image?: string; // optional image URL or object URL
}

interface OrderItem extends MenuItem {
  quantity: number;
}

const MarketKantin = () => {
  const { addOrder } = useOrders();
  const { initiatePayment, completePayment, receipts } = usePayment();
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');
  
  // State untuk tracking apakah ini "Pesan Lagi"
  const [isOrderAgain, setIsOrderAgain] = useState(false);
  
  // Load table number from localStorage if "Pesan Lagi" was clicked
  const savedTableNumber = localStorage.getItem('selectedTableNumber');
  
  const [tableNumber, setTableNumber] = useState<number | null>(
    savedTableNumber ? parseInt(savedTableNumber) : null
  );
  
  const [tableInputError, setTableInputError] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [currentReceipt, setCurrentReceipt] = useState<Receipt | null>(null);

  // Clear saved table number after loading
  useEffect(() => {
    if (savedTableNumber) {
      setIsOrderAgain(true); // Set flag bahwa ini "Pesan Lagi"
      localStorage.removeItem('selectedTableNumber');
    }
  }, []);

  const defaultMenu: MenuItem[] = [
    {
      id: 1,
      name: "Ikan Cakalang Sous",
      price: 20000,
      description: "Ikan cakalang dengan bumbu sous yang gurih dan lezat",
      image: "/ikan-cakalang-sous.jpg",
      category: "Makanan Utama"
    },
    {
      id: 2,
      name: "Ikan Suir-Suir",
      price: 20000,
      description: "Ikan suir-suir dengan rasa yang lezat",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect fill='%23FF9900' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='24' fill='white' text-anchor='middle' dy='.3em'%3E🐟%3C/text%3E%3C/svg%3E",
      category: "Makanan Utama"
    },
    {
      id: 3,
      name: "Tempe Sous",
      price: 15000,
      description: "Tempe dengan bumbu sous yang gurih",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect fill='%23CC7700' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='24' fill='white' text-anchor='middle' dy='.3em'%3E🍲%3C/text%3E%3C/svg%3E",
      category: "Makanan Utama"
    },
    {
      id: 4,
      name: "Tahu Sous",
      price: 15000,
      description: "Tahu dengan bumbu sous yang lezat",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect fill='%23FFCC99' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='24' fill='white' text-anchor='middle' dy='.3em'%3E🟫%3C/text%3E%3C/svg%3E",
      category: "Makanan Utama"
    },
    {
      id: 5,
      name: "Ayam Rica-Rica",
      price: 20000,
      description: "Ayam rica-rica dengan rasa pedas dan gurih",
      image: "/ayam-rica-rica.jpg",
      category: "Makanan Utama"
    },
    {
      id: 6,
      name: "Pisang Goreng Sepatu",
      price: 10000,
      description: "Pisang goreng tebal dengan coklatnya",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect fill='%23AA6600' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='24' fill='white' text-anchor='middle' dy='.3em'%3E🍌%3C/text%3E%3C/svg%3E",
      category: "Makanan Penutup"
    },
    {
      id: 7,
      name: "Goroho Stik",
      price: 10000,
      description: "Goroho stik yang renyah dan gurih",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect fill='%23996633' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='24' fill='white' text-anchor='middle' dy='.3em'%3E🍖%3C/text%3E%3C/svg%3E",
      category: "Makanan Penutup"
    },
    {
      id: 8,
      name: "Asegar",
      price: 5000,
      description: "Minuman asegar yang segar dan menyegarkan",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect fill='%233399FF' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='24' fill='white' text-anchor='middle' dy='.3em'%3E🧋%3C/text%3E%3C/svg%3E",
      category: "Minuman"
    },
    {
      id: 9,
      name: "Aqua",
      price: 5000,
      description: "Air mineral AQUA yang dingin",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect fill='%2366CCFF' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='24' fill='white' text-anchor='middle' dy='.3em'%3E💧%3C/text%3E%3C/svg%3E",
      category: "Minuman"
    },
    {
      id: 10,
      name: "Nutri Sari Dingin",
      price: 5000,
      description: "Nutri Sari dingin yang menyegarkan",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect fill='%23FF6699' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='24' fill='white' text-anchor='middle' dy='.3em'%3E🥤%3C/text%3E%3C/svg%3E",
      category: "Minuman"
    },
    {
      id: 11,
      name: "Es Boba",
      price: 10000,
      description: "Es boba dengan berbagai pilihan rasa",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect fill='%23663399' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='24' fill='white' text-anchor='middle' dy='.3em'%3E🧋%3C/text%3E%3C/svg%3E",
      category: "Minuman"
    }
  ];

  // Force using defaultMenu directly - ignore old localStorage data
  const [menuItems] = useState<MenuItem[]>(defaultMenu);

  // Search functionality
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Filter menu items based on search query (name or category)
  const filteredMenuItems = menuItems.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // (Form for adding menu removed — using static/public/localStorage menu)

  // Load orderItems from localStorage or initialize empty
  const [orderItems, setOrderItems] = useState<OrderItem[]>(() => {
    const saved = localStorage.getItem('tempOrderItems');
    return saved ? JSON.parse(saved) : [];
  });

  // Save orderItems to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('tempOrderItems', JSON.stringify(orderItems));
  }, [orderItems]);

  const addToOrder = (menuItem: MenuItem) => {
    setOrderItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === menuItem.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === menuItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { ...menuItem, quantity: 1 }];
    });
  };

  // add-menu handlers removed

  const removeFromOrder = (itemId: number) => {
    setOrderItems(prevItems => 
      prevItems.filter(item => item.id !== itemId)
    );
  };

  const updateQuantity = (itemId: number, newQuantity: number) => {
    if (newQuantity < 1) {
      removeFromOrder(itemId);
      return;
    }
    setOrderItems(prevItems =>
      prevItems.map(item =>
        item.id === itemId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const calculateTotal = () => {
    return orderItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const isTableInUse = (tableNum: number | null): boolean => {
    // Jika ini "Pesan Lagi", abaikan validasi (allow pesan ke meja yang sama)
    if (isOrderAgain) {
      return false;
    }
    
    // Untuk pesanan baru, check apakah meja sudah digunakan
    if (!tableNum) return false;
    return receipts.some(receipt => receipt.tableNumber === tableNum);
  };

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url('/kantin.jpg')" }}
    >
      {/* Dark Overlay */}
      <div className="min-h-screen bg-black/40">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Menu Section */}
            <div className="bg-white/95 backdrop-blur-sm shadow-xl rounded-2xl p-6 border-t-4 border-orange-500">
              <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                Menu Kantin
              </h2>
              {/* Search Input */}
              <input
                type="text"
                placeholder="Cari menu atau kategori..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full mb-4 px-4 py-2 border-2 border-orange-300 rounded-lg focus:outline-none focus:border-orange-500 bg-white text-gray-800"
              />
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {filteredMenuItems.length > 0 ? (
                  filteredMenuItems.map((item) => (
                    <MenuItemCard
                      key={item.id}
                      item={item}
                      onAddToOrder={addToOrder}
                    />
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500 text-lg">🔍 Menu tidak ditemukan</p>
                    <p className="text-gray-400 text-sm">Coba cari dengan kata kunci lain</p>
                  </div>
                )}
              </div>
            </div>

            {/* Order Section */}
            <div className="bg-white/95 backdrop-blur-sm shadow-xl rounded-2xl p-6 border-t-4 border-orange-500">
              <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                Pesanan Anda
              </h2>

              {/* Table Number Input */}
              <div className="mb-4 p-4 bg-yellow-50 border-2 border-yellow-300 rounded-lg">
                <label className="block text-sm font-bold text-gray-800 mb-2 flex items-center gap-2">
                  📍 Nomor Meja (1-20)
                  {isOrderAgain && (
                    <span className="bg-green-500 text-white text-xs px-2 py-1 rounded">Pesan Lagi</span>
                  )}
                </label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={tableNumber || ''}
                  onChange={(e) => {
                    setTableNumber(e.target.value ? parseInt(e.target.value) : null);
                    setTableInputError(false);
                  }}
                  placeholder="Masukkan nomor meja Anda"
                  className={`w-full px-4 py-2 rounded-lg border-2 text-lg font-bold text-center focus:outline-none ${
                    tableInputError
                      ? 'border-red-500 bg-red-50'
                      : 'border-yellow-400 bg-white focus:border-yellow-600'
                  }`}
                />
                {tableInputError && (
                  <p className="text-red-600 text-sm mt-2">
                    {isTableInUse(tableNumber) 
                      ? '⚠️ Meja ini sedang digunakan, silakan pilih meja lain'
                      : '⚠️ Silakan masukkan nomor meja yang valid (1-20)'}
                  </p>
                )}
                {isOrderAgain && (
                  <p className="text-green-600 text-sm mt-2">
                    ✓ Pesanan akan ditambahkan ke Meja #{tableNumber}
                  </p>
                )}
              </div>

              {orderItems.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Belum ada pesanan</p>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {orderItems.map((item) => (
                    <div key={item.id} className="bg-gradient-to-r from-orange-50 to-red-50 border-l-4 border-orange-400 p-4 rounded-lg">
                      <div className="flex justify-between items-start gap-3 mb-2">
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-800">{item.name}</h3>
                          <p className="text-gray-600 text-sm">Rp {item.price.toLocaleString()}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2 bg-white/50 rounded-lg p-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="bg-orange-500 text-white px-3 py-1 rounded hover:bg-orange-600 font-bold"
                          >
                            −
                          </button>
                          <span className="font-semibold min-w-8 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="bg-orange-500 text-white px-3 py-1 rounded hover:bg-orange-600 font-bold"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromOrder(item.id)}
                          className="text-red-500 hover:text-red-700 font-bold hover:bg-red-50 px-3 py-1 rounded"
                        >
                          Hapus
                        </button>
                      </div>
                    </div>
                  ))}
                  <div className="border-t-2 border-orange-200 pt-4 mt-4 bg-white/50 p-4 rounded-lg">
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-bold text-gray-800">Total:</span>
                      <span className="font-bold text-lg bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                        Rp {calculateTotal().toLocaleString()}
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        if (!tableNumber || tableNumber < 1 || tableNumber > 20) {
                          setTableInputError(true);
                          return;
                        }
                        
                        // Check if table is already in use
                        if (isTableInUse(tableNumber)) {
                          setTableInputError(true);
                          return;
                        }
                        
                        setTableInputError(false);
                        
                        // Save orders with table number
                        orderItems.forEach((item) => {
                          const newOrder = {
                            id: `${item.id}-${Date.now()}-${Math.random()}`,
                            name: item.name,
                            price: item.price,
                            quantity: item.quantity,
                            totalPrice: item.price * item.quantity,
                            date: new Date().toISOString(),
                            status: 'belum_diklaim' as const,
                            tableNumber: tableNumber,
                            paymentMethod: undefined,
                            receiptNumber: undefined
                          };
                          addOrder(newOrder);
                        });
                        
                        // Initiate payment
                        const totalAmount = calculateTotal();
                        initiatePayment(
                          `${orderItems[0].id}-${Date.now()}`,
                          totalAmount,
                          tableNumber
                        );
                        
                        setShowPaymentModal(true);
                      }}
                      className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold py-2 rounded-lg hover:shadow-lg transform hover:scale-105 transition-all"
                    >
                      Pesan Sekarang
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Notification */}
          {showNotification && (
            <div className="fixed bottom-8 right-8 bg-green-500 text-white px-6 py-4 rounded-lg shadow-lg animate-bounce z-50 text-center">
              ✓ {notificationMessage}
            </div>
          )}

          {/* Payment Modal */}
          <PaymentModal
            isOpen={showPaymentModal}
            totalAmount={calculateTotal()}
            onClose={() => {
              setShowPaymentModal(false);
              setOrderItems([]);
              localStorage.removeItem('tempOrderItems');
              setIsOrderAgain(false); // Reset flag
            }}
            onPaymentComplete={(method) => {
              try {
                const receipt = completePayment(method);
                setCurrentReceipt(receipt);
                setShowPaymentModal(false);
                setShowReceipt(true);
                setOrderItems([]);
                setTableNumber(null);
                setIsOrderAgain(false); // Reset flag
                localStorage.removeItem('tempOrderItems');
              } catch (error) {
                console.error('Payment error:', error);
              }
            }}
            tableNumber={tableNumber || 1}
          />

          {/* Receipt Display */}
          {showReceipt && currentReceipt && (
            <ReceiptDisplay
              receipt={currentReceipt}
              onClose={() => {
                setShowReceipt(false);
                setCurrentReceipt(null);
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default MarketKantin;
