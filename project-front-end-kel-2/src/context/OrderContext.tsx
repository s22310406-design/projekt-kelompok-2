import React, { createContext, useState, useContext } from 'react';
import type { ReactNode } from 'react';

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  totalPrice: number;
  date: string;
  status: 'belum_diklaim' | 'sudah_diklaim';
  tableNumber?: number;
  paymentMethod?: 'cash' | 'qris';
  receiptNumber?: string;
}

interface OrderContextType {
  orders: OrderItem[];
  addOrder: (item: OrderItem) => void;
  updateOrderStatus: (id: string, status: 'belum_diklaim' | 'sudah_diklaim') => void;
  deleteOrder: (id: string) => void;
  clearAllOrders: () => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<OrderItem[]>(() => {
    const saved = localStorage.getItem('orders');
    return saved ? JSON.parse(saved) : [];
  });

  const addOrder = (item: OrderItem) => {
    const newOrders = [...orders, item];
    setOrders(newOrders);
    localStorage.setItem('orders', JSON.stringify(newOrders));
  };

  const updateOrderStatus = (id: string, status: 'belum_diklaim' | 'sudah_diklaim') => {
    const updatedOrders = orders.map(order =>
      order.id === id ? { ...order, status } : order
    );
    setOrders(updatedOrders);
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
  };

  const deleteOrder = (id: string) => {
    const updatedOrders = orders.filter(order => order.id !== id);
    setOrders(updatedOrders);
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
  };

  const clearAllOrders = () => {
    setOrders([]);
    localStorage.setItem('orders', JSON.stringify([]));
  };

  return (
    <OrderContext.Provider value={{ orders, addOrder, updateOrderStatus, deleteOrder, clearAllOrders }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within OrderProvider');
  }
  return context;
};
