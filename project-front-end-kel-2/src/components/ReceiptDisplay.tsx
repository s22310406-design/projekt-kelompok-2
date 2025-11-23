import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Receipt } from '../context/PaymentContext';

interface ReceiptDisplayProps {
  receipt: Receipt;
  onClose: () => void;
}

const ReceiptDisplay: React.FC<ReceiptDisplayProps> = ({ receipt, onClose }) => {
  const navigate = useNavigate();
  const receiptRef = useRef<HTMLDivElement>(null);

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleString('id-ID', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white p-4 text-center">
          <div className="text-3xl mb-1">✓</div>
          <h2 className="text-xl font-bold">Pembayaran Berhasil!</h2>
          <p className="text-green-100 text-sm">Terima kasih telah berbelanja</p>
        </div>

        {/* Receipt Content */}
        <div ref={receiptRef} className="p-4 bg-white text-sm" style={{ fontFamily: 'monospace' }}>
          {/* Struk Header */}
          <div className="text-center border-b border-gray-300 pb-2 mb-2">
            <p className="text-base font-bold">KANTIN UNKLAB</p>
            <p className="text-xs text-gray-600">Jl. Kampus Unklab, Manado</p>
            <p className="text-xs text-gray-600">Phone: (0431) XXXX-XXXX</p>
          </div>

          {/* Nomor Meja - Highlighted */}
          <div className="bg-orange-50 border-2 border-orange-500 rounded-lg p-2 mb-3 text-center">
            <p className="text-xs text-gray-600 mb-1">NOMOR MEJA</p>
            <p className="text-3xl font-bold text-orange-600">#{receipt.tableNumber}</p>
          </div>

          {/* Receipt Info */}
          <div className="text-xs space-y-1 mb-3 pb-2 border-b border-gray-300">
            <div className="flex justify-between">
              <span>Receipt No:</span>
              <span className="font-bold text-xs">{receipt.receiptNumber}</span>
            </div>
            <div className="flex justify-between">
              <span>Waktu:</span>
              <span className="text-xs">{formatTime(receipt.timestamp)}</span>
            </div>
            <div className="flex justify-between">
              <span>Metode:</span>
              <span className="font-bold text-xs">{receipt.paymentMethod}</span>
            </div>
          </div>

          {/* Items */}
          <div className="text-xs space-y-1 mb-3 pb-2 border-b border-gray-300">
            {receipt.itemDetails.map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between">
                  <span className="font-bold text-xs">{item.name}</span>
                  <span className="text-xs">x{item.quantity}</span>
                </div>
                <div className="flex justify-between text-gray-600 pl-2">
                  <span className="text-xs">Rp {item.price.toLocaleString('id-ID')} × {item.quantity}</span>
                  <span className="text-xs">Rp {item.subtotal.toLocaleString('id-ID')}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="text-xs space-y-1 mb-3">
            <div className="flex justify-between text-xs">
              <span>Subtotal:</span>
              <span>Rp {receipt.subtotal.toLocaleString('id-ID')}</span>
            </div>
            <div className="flex justify-between text-orange-600 text-xs">
              <span>Pajak (10%):</span>
              <span>Rp {receipt.tax.toLocaleString('id-ID')}</span>
            </div>
            <div className="flex justify-between font-bold text-sm border-t border-gray-300 pt-1">
              <span>TOTAL:</span>
              <span className="text-orange-600">Rp {receipt.total.toLocaleString('id-ID')}</span>
            </div>
          </div>

          {/* Footer Message */}
          <div className="text-center text-xs mt-4 pt-2 border-t border-gray-300 space-y-1">
            <p className="font-bold text-xs">Pesanan Anda sedang disiapkan</p>
            <p className="text-gray-600 text-xs">Pelayan akan membawakan makanan ke meja Anda</p>
            <p className="text-gray-600 text-xs">sesuai nomor meja yang tertera</p>
          </div>

          {/* Decorative Footer */}
          <div className="text-center mt-2 text-xs text-gray-500">
            <p>★ ★ ★</p>
            <p>Terima Kasih</p>
            <p>★ ★ ★</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="p-4 bg-gray-50 border-t border-gray-200 space-y-2">
          <button
            onClick={() => {
              onClose();
              navigate('/');
            }}
            className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold hover:shadow-lg transition-all text-sm"
          >
            Kembali ke Beranda
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReceiptDisplay;
