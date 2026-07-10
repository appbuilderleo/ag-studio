import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Order } from '../types';

interface OrderContextType {
  orders: Order[];
  lastSubmittedOrder: Order | null;
  unreadOrdersCount: number;
  setUnreadOrdersCount: (count: number) => void;
  setLastSubmittedOrder: (order: Order | null) => void;
  handleUpdateOrderStatus: (orderId: string, status: 'Aprovado' | 'Pendente' | 'Recusado' | 'Enviado' | 'Entregue') => Promise<void>;
  handleCompleteCheckout: (newOrder: Order) => Promise<void>;
  loadOrders: () => Promise<void>;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [lastSubmittedOrder, setLastSubmittedOrder] = useState<Order | null>(null);
  
  const [unreadOrdersCount, setUnreadOrdersCount] = useState<number>(() => {
    const saved = localStorage.getItem('ag_studio_unread_orders');
    return saved ? parseInt(saved, 10) : 0;
  });

  const loadOrders = async () => {
    try {
      const res = await fetch('/api/orders');
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      }
    } catch (err) {
      console.error('Failed to load orders', err);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  useEffect(() => {
    localStorage.setItem('ag_studio_unread_orders', unreadOrdersCount.toString());
  }, [unreadOrdersCount]);

  const handleUpdateOrderStatus = async (orderId: string, status: 'Aprovado' | 'Pendente' | 'Recusado' | 'Enviado' | 'Entregue') => {
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(orderId)}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        await loadOrders();
      }
    } catch (err) {
      console.error('Failed to update order status', err);
    }
  };

  const handleCompleteCheckout = async (newOrder: Order) => {
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newOrder)
      });
      if (res.ok) {
        const savedOrder = await res.json();
        setOrders((prev) => [savedOrder, ...prev]);
        setLastSubmittedOrder(savedOrder);
        setUnreadOrdersCount(prev => prev + 1);

        // Call notification API
        await fetch('/api/notify-admin', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ order: savedOrder }),
        });
      }
    } catch (err) {
      console.error('Failed to complete checkout', err);
    }
  };

  return (
    <OrderContext.Provider value={{
      orders,
      lastSubmittedOrder,
      unreadOrdersCount,
      setUnreadOrdersCount,
      setLastSubmittedOrder,
      handleUpdateOrderStatus,
      handleCompleteCheckout,
      loadOrders
    }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return context;
}
