import React, { createContext, useState, useContext } from 'react';
import type { ReactNode } from 'react';

export interface PaymentMethod {
  type: 'cash' | 'qris';
  label: string;
  icon: string;
}

export interface PaymentInfo {
  id: string;
  orderId: string;
  amount: number;
  method: 'cash' | 'qris';
  tableNumber: number;
  timestamp: string;
  status: 'pending' | 'completed' | 'cancelled';
  receiptNumber: string;
}

export interface Receipt {
  receiptNumber: string;
  orderId: string;
  tableNumber: number;
  itemDetails: Array<{
    name: string;
    quantity: number;
    price: number;
    subtotal: number;
  }>;
  subtotal: number;
  tax: number;
  total: number;
  paymentMethod: string;
  timestamp: string;
  status: string;
}

interface PaymentContextType {
  paymentMethods: PaymentMethod[];
  currentPayment: PaymentInfo | null;
  receipts: Receipt[];
  initiatePayment: (orderId: string, amount: number, tableNumber: number) => void;
  completePayment: (method: 'cash' | 'qris') => Receipt;
  cancelPayment: () => void;
  getReceipt: (receiptNumber: string) => Receipt | undefined;
  getAllReceipts: () => Receipt[];
}

const PaymentContext = createContext<PaymentContextType | undefined>(undefined);

export const PaymentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [paymentMethods] = useState<PaymentMethod[]>([
    {
      type: 'cash',
      label: 'Tunai (Cash)',
      icon: '💵'
    },
    {
      type: 'qris',
      label: 'QRIS',
      icon: '📱'
    }
  ]);

  const [currentPayment, setCurrentPayment] = useState<PaymentInfo | null>(null);
  const [receipts, setReceipts] = useState<Receipt[]>(() => {
    const saved = localStorage.getItem('receipts');
    return saved ? JSON.parse(saved) : [];
  });

  const generateReceiptNumber = () => {
    const date = new Date();
    const random = Math.floor(Math.random() * 10000);
    return `RCP${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}${String(random).padStart(4, '0')}`;
  };

  const initiatePayment = (orderId: string, amount: number, tableNumber: number) => {
    const paymentId = `PAY-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newPayment: PaymentInfo = {
      id: paymentId,
      orderId,
      amount,
      method: 'cash',
      tableNumber,
      timestamp: new Date().toISOString(),
      status: 'pending',
      receiptNumber: generateReceiptNumber()
    };
    setCurrentPayment(newPayment);
  };

  const completePayment = (method: 'cash' | 'qris'): Receipt => {
    if (!currentPayment) {
      throw new Error('No active payment');
    }

    // Get order data from localStorage
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const orderData = orders.find((o: any) => o.id === currentPayment.orderId);

    const receipt: Receipt = {
      receiptNumber: currentPayment.receiptNumber,
      orderId: currentPayment.orderId,
      tableNumber: currentPayment.tableNumber,
      itemDetails: orderData ? [{
        name: orderData.name,
        quantity: orderData.quantity,
        price: orderData.price,
        subtotal: orderData.totalPrice
      }] : [],
      subtotal: currentPayment.amount,
      tax: Math.round(currentPayment.amount * 0.1 * 100) / 100,
      total: Math.round(currentPayment.amount * 1.1 * 100) / 100,
      paymentMethod: method === 'cash' ? 'Tunai (Cash)' : 'QRIS',
      timestamp: new Date().toISOString(),
      status: 'completed'
    };

    setReceipts(prev => {
      const updated = [...prev, receipt];
      localStorage.setItem('receipts', JSON.stringify(updated));
      return updated;
    });

    setCurrentPayment(null);
    return receipt;
  };

  const cancelPayment = () => {
    if (currentPayment) {
      setCurrentPayment({
        ...currentPayment,
        status: 'cancelled'
      });
    }
    setCurrentPayment(null);
  };

  const getReceipt = (receiptNumber: string) => {
    return receipts.find(r => r.receiptNumber === receiptNumber);
  };

  const getAllReceipts = () => receipts;

  return (
    <PaymentContext.Provider
      value={{
        paymentMethods,
        currentPayment,
        receipts,
        initiatePayment,
        completePayment,
        cancelPayment,
        getReceipt,
        getAllReceipts
      }}
    >
      {children}
    </PaymentContext.Provider>
  );
};

export const usePayment = () => {
  const context = useContext(PaymentContext);
  if (!context) {
    throw new Error('usePayment must be used within PaymentProvider');
  }
  return context;
};
