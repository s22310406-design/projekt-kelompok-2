/**
 * Helper Functions untuk Riwayat Pemesanan
 * File ini berisi utility functions yang bisa digunakan untuk extend features
 */

import type { OrderItem } from '../context/OrderContext';

/**
 * Format rupiah currency
 */
export const formatRupiah = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount);
};

/**
 * Format tanggal ke format Indonesia
 */
export const formatDate = (date: string): string => {
  return new Date(date).toLocaleString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * Hitung total dari semua pesanan
 */
export const calculateTotalAmount = (orders: OrderItem[]): number => {
  return orders.reduce((sum, order) => sum + order.totalPrice, 0);
};

/**
 * Hitung total jumlah item dari semua pesanan
 */
export const calculateTotalItems = (orders: OrderItem[]): number => {
  return orders.reduce((sum, order) => sum + order.quantity, 0);
};

/**
 * Hitung statistik pesanan
 */
export const getOrderStatistics = (orders: OrderItem[]) => {
  return {
    totalOrders: orders.length,
    totalAmount: calculateTotalAmount(orders),
    totalItems: calculateTotalItems(orders),
    claimedOrders: orders.filter(o => o.status === 'sudah_diklaim').length,
    unclaimedOrders: orders.filter(o => o.status === 'belum_diklaim').length,
    averageOrderPrice: orders.length > 0 ? calculateTotalAmount(orders) / orders.length : 0,
  };
};

/**
 * Cari pesanan berdasarkan nama
 */
export const searchOrders = (orders: OrderItem[], query: string): OrderItem[] => {
  return orders.filter(order =>
    order.name.toLowerCase().includes(query.toLowerCase())
  );
};

/**
 * Filter pesanan berdasarkan date range
 */
export const filterOrdersByDateRange = (
  orders: OrderItem[],
  startDate: Date,
  endDate: Date
): OrderItem[] => {
  return orders.filter(order => {
    const orderDate = new Date(order.date);
    return orderDate >= startDate && orderDate <= endDate;
  });
};

/**
 * Filter pesanan berdasarkan price range
 */
export const filterOrdersByPriceRange = (
  orders: OrderItem[],
  minPrice: number,
  maxPrice: number
): OrderItem[] => {
  return orders.filter(
    order => order.totalPrice >= minPrice && order.totalPrice <= maxPrice
  );
};

/**
 * Sort pesanan berdasarkan field
 */
export const sortOrders = (
  orders: OrderItem[],
  sortBy: 'date' | 'price' | 'name',
  order: 'asc' | 'desc' = 'desc'
): OrderItem[] => {
  const sorted = [...orders];
  
  sorted.sort((a, b) => {
    let compareValue = 0;
    
    switch (sortBy) {
      case 'date':
        compareValue = new Date(a.date).getTime() - new Date(b.date).getTime();
        break;
      case 'price':
        compareValue = a.totalPrice - b.totalPrice;
        break;
      case 'name':
        compareValue = a.name.localeCompare(b.name);
        break;
    }
    
    return order === 'asc' ? compareValue : -compareValue;
  });
  
  return sorted;
};

/**
 * Get top ordered items
 */
export const getTopOrderedItems = (orders: OrderItem[], limit: number = 5) => {
  const itemCounts: { [key: string]: number } = {};
  
  orders.forEach(order => {
    itemCounts[order.name] = (itemCounts[order.name] || 0) + order.quantity;
  });
  
  return Object.entries(itemCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, limit)
    .map(([name, count]) => ({ name, count }));
};

/**
 * Export orders to CSV
 */
export const exportToCSV = (orders: OrderItem[]): string => {
  const headers = ['ID', 'Nama Makanan', 'Harga', 'Jumlah', 'Total', 'Tanggal', 'Status'];
  const rows = orders.map(order => [
    order.id,
    order.name,
    order.price,
    order.quantity,
    order.totalPrice,
    order.date,
    order.status,
  ]);
  
  const csv = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(',')),
  ].join('\n');
  
  return csv;
};

/**
 * Download CSV file
 */
export const downloadCSV = (orders: OrderItem[], filename: string = 'riwayat-pesanan.csv') => {
  const csv = exportToCSV(orders);
  const element = document.createElement('a');
  element.setAttribute('href', `data:text/csv;charset=utf-8,${encodeURIComponent(csv)}`);
  element.setAttribute('download', filename);
  element.style.display = 'none';
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
};

/**
 * Validate order item
 */
export const isValidOrder = (order: unknown): order is OrderItem => {
  if (typeof order !== 'object' || order === null) return false;
  
  const o = order as Record<string, unknown>;
  return (
    typeof o.id === 'string' &&
    typeof o.name === 'string' &&
    typeof o.price === 'number' &&
    typeof o.quantity === 'number' &&
    typeof o.totalPrice === 'number' &&
    typeof o.date === 'string' &&
    (o.status === 'belum_diklaim' || o.status === 'sudah_diklaim')
  );
};

/**
 * Generate unique ID untuk pesanan
 */
export const generateOrderId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Get order status label dengan emoji
 */
export const getStatusLabel = (status: string): string => {
  return status === 'sudah_diklaim' ? '✓ Sudah Diklaim' : '⏳ Belum Diklaim';
};

/**
 * Get status color classes
 */
export const getStatusColor = (status: string): string => {
  return status === 'sudah_diklaim'
    ? 'bg-green-100 text-green-800 border-green-300'
    : 'bg-yellow-100 text-yellow-800 border-yellow-300';
};

/**
 * Duplicate order (untuk reorder)
 */
export const duplicateOrder = (order: OrderItem): OrderItem => {
  return {
    ...order,
    id: generateOrderId(),
    date: new Date().toISOString(),
    status: 'belum_diklaim',
  };
};

/**
 * Batch update order status
 */
export const batchUpdateStatus = (
  orders: OrderItem[],
  orderIds: string[],
  newStatus: 'belum_diklaim' | 'sudah_diklaim'
): OrderItem[] => {
  return orders.map(order =>
    orderIds.includes(order.id) ? { ...order, status: newStatus } : order
  );
};

/**
 * Batch delete orders
 */
export const batchDeleteOrders = (orders: OrderItem[], orderIds: string[]): OrderItem[] => {
  return orders.filter(order => !orderIds.includes(order.id));
};

/**
 * Clear old orders (older than X days)
 */
export const clearOldOrders = (orders: OrderItem[], days: number = 30): OrderItem[] => {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - days);
  
  return orders.filter(order => new Date(order.date) >= cutoffDate);
};

export default {
  formatRupiah,
  formatDate,
  calculateTotalAmount,
  calculateTotalItems,
  getOrderStatistics,
  searchOrders,
  filterOrdersByDateRange,
  filterOrdersByPriceRange,
  sortOrders,
  getTopOrderedItems,
  exportToCSV,
  downloadCSV,
  isValidOrder,
  generateOrderId,
  getStatusLabel,
  getStatusColor,
  duplicateOrder,
  batchUpdateStatus,
  batchDeleteOrders,
  clearOldOrders,
};
