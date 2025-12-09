import { CartItem, PaymentMethod } from '../types';

interface QueuedOrder {
  id: string;
  items: CartItem[];
  total: number;
  method: PaymentMethod;
  timestamp: number;
}

const STORAGE_KEY = 'yoogoo_offline_orders';

export const offlineService = {
  queueOrder: (items: CartItem[], total: number, method: PaymentMethod) => {
    const queue: QueuedOrder[] = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    const newOrder: QueuedOrder = {
      id: `offline_${Date.now()}`,
      items,
      total,
      method,
      timestamp: Date.now(),
    };
    queue.push(newOrder);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(queue));
    console.log('Order queued offline:', newOrder.id);
  },

  getQueue: (): QueuedOrder[] => {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  },

  clearQueue: () => {
    localStorage.removeItem(STORAGE_KEY);
  },

  syncOrders: async () => {
    const queue = offlineService.getQueue();
    if (queue.length === 0) return 0;

    console.log(`Syncing ${queue.length} offline orders...`);
    
    // In a real app, loop through and POST to API
    // await Promise.all(queue.map(order => api.submitOrder(order)));
    
    // Simulate sync delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    offlineService.clearQueue();
    return queue.length;
  }
};