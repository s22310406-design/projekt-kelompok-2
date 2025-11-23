import { useState } from 'react';
import { usePayment } from '../context/PaymentContext';

interface PaymentModalProps {
  isOpen: boolean;
  totalAmount: number;
  onClose: () => void;
  onPaymentComplete: (method: 'cash' | 'qris') => void;
  tableNumber: number;
}

const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  totalAmount,
  onClose,
  onPaymentComplete,
  tableNumber
}) => {
  const { paymentMethods } = usePayment();
  const [selectedMethod, setSelectedMethod] = useState<'cash' | 'qris'>('cash');
  const [showQRCode, setShowQRCode] = useState(false);
  const taxAmount = Math.round(totalAmount * 0.1 * 100) / 100;
  const finalTotal = Math.round((totalAmount + taxAmount) * 100) / 100;

  const handlePayment = () => {
    if (selectedMethod === 'qris') {
      setShowQRCode(true);
    } else {
      onPaymentComplete('cash');
    }
  };

  const handleQRScanned = () => {
    onPaymentComplete('qris');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-6">
          <h2 className="text-2xl font-bold mb-2">Pembayaran</h2>
          <p className="text-orange-100">Meja #{tableNumber}</p>
        </div>

        {/* Content */}
        <div className="p-6">
          {!showQRCode ? (
            <>
              {/* Total Amount */}
              <div className="mb-6 bg-gray-50 p-4 rounded-lg">
                <div className="space-y-2 text-sm mb-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal:</span>
                    <span className="font-semibold">Rp {totalAmount.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between text-orange-600">
                    <span>Pajak (10%):</span>
                    <span>Rp {taxAmount.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="border-t-2 border-gray-300 pt-2 flex justify-between font-bold">
                    <span>Total:</span>
                    <span className="text-orange-600">Rp {finalTotal.toLocaleString('id-ID')}</span>
                  </div>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="space-y-3 mb-6">
                <h3 className="font-semibold text-gray-800">Pilih Metode Pembayaran:</h3>
                {paymentMethods.map((method) => (
                  <button
                    key={method.type}
                    onClick={() => setSelectedMethod(method.type)}
                    className={`w-full p-4 rounded-lg border-2 transition-all text-left font-semibold flex items-center gap-3 ${
                      selectedMethod === method.type
                        ? 'border-orange-500 bg-orange-50 text-orange-900'
                        : 'border-gray-300 bg-white text-gray-800 hover:border-gray-400'
                    }`}
                  >
                    <span className="text-3xl">{method.icon}</span>
                    <div>
                      <p>{method.label}</p>
                      {method.type === 'cash' && (
                        <p className="text-xs text-gray-500">Bayar ke kasir</p>
                      )}
                      {method.type === 'qris' && (
                        <p className="text-xs text-gray-500">Scan dengan smartphone</p>
                      )}
                    </div>
                  </button>
                ))}
              </div>

              {/* Info Box */}
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded mb-6">
                <p className="text-sm text-blue-800">
                  💡 Struk pembayaran akan ditampilkan setelah konfirmasi pembayaran.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={onClose}
                  className="flex-1 px-4 py-3 rounded-lg border-2 border-gray-300 text-gray-800 font-semibold hover:bg-gray-50 transition-all"
                >
                  Batal
                </button>
                <button
                  onClick={handlePayment}
                  className="flex-1 px-4 py-3 rounded-lg bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold hover:shadow-lg transition-all"
                >
                  {selectedMethod === 'cash' ? 'Bayar Tunai' : 'Tampilkan QRIS'}
                </button>
              </div>
            </>
          ) : (
            <>
              {/* QR Code Display */}
              <div className="text-center mb-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Scan QRIS Code</h3>
                <div className="bg-gray-100 p-4 rounded-lg mb-4 flex items-center justify-center">
                  {/* Placeholder untuk QR Code */}
                  <div className="w-24 h-24 bg-gray-300 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl mb-1">📱</div>
                      <p className="text-xs text-gray-600">QR Code</p>
                      <p className="text-xs text-gray-500 mt-1">
                        Rp {finalTotal.toLocaleString('id-ID')}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Amount Display */}
                <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-4 mb-4">
                  <p className="text-sm text-yellow-800">Jumlah Pembayaran</p>
                  <p className="text-3xl font-bold text-yellow-900">
                    Rp {finalTotal.toLocaleString('id-ID')}
                  </p>
                </div>

                {/* Instructions */}
                <div className="text-left bg-blue-50 p-4 rounded-lg mb-4 text-sm">
                  <p className="font-semibold text-blue-900 mb-2">📋 Instruksi:</p>
                  <ol className="text-blue-800 space-y-1 list-decimal list-inside">
                    <li>Buka aplikasi e-wallet Anda</li>
                    <li>Pilih fitur scan QRIS</li>
                    <li>Scan QR code di atas</li>
                    <li>Konfirmasi pembayaran</li>
                  </ol>
                </div>

                {/* Info Message */}
                <div className="bg-gray-50 border-l-4 border-gray-400 p-3 mb-6 rounded text-left text-sm text-gray-700">
                  Tunggu hingga pembayaran terconfirmasi di sistem kasir...
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setShowQRCode(false)}
                  className="flex-1 px-4 py-3 rounded-lg border-2 border-gray-300 text-gray-800 font-semibold hover:bg-gray-50 transition-all"
                >
                  Kembali
                </button>
                <button
                  onClick={handleQRScanned}
                  className="flex-1 px-4 py-3 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold hover:shadow-lg transition-all"
                >
                  ✓ Pembayaran Selesai
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
