import { useEffect, useRef, useCallback } from 'react';
import toast from 'react-hot-toast';
import { Bell, ShoppingBag, CreditCard, CheckCircle } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useQueryClient } from '@tanstack/react-query';

interface SSENotification {
  title: string;
  message: string;
  orderId?: string;
  orderNumber?: string;
}

const ICONS: Record<string, React.ComponentType<{ size: number }>> = {
  new_order: ShoppingBag,
  order_created: ShoppingBag,
  payment_success: CreditCard,
  payment_received: CreditCard,
  order_updated: CheckCircle,
};

export const useNotifications = () => {
  const { isAuthenticated } = useAuthStore();
  const esRef = useRef<EventSource | null>(null);
  const qc = useQueryClient();

  const showNotification = useCallback((event: string, data: SSENotification) => {
    const IconComp = ICONS[event];
    toast.custom(
      (t) => (
        <div
          onClick={() => toast.dismiss(t.id)}
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '10px',
            background: 'white',
            border: '0.5px solid #e5e7eb',
            borderRadius: '12px',
            padding: '12px 14px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
            maxWidth: '320px',
            cursor: 'pointer',
            opacity: t.visible ? 1 : 0,
            transition: 'opacity 0.2s',
          }}
        >
          <div style={{
            width: '32px',
            height: '32px',
            background: '#EFF6FF',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}>
            {IconComp ? <IconComp size={16} /> : <Bell size={16} />}
          </div>
          <div>
            <p style={{ fontWeight: 500, fontSize: '13px', color: '#111827', margin: 0 }}>
              {data.title}
            </p>
            <p style={{ fontSize: '12px', color: '#6b7280', marginTop: '2px', lineHeight: 1.4 }}>
              {data.message}
            </p>
          </div>
        </div>
      ),
      { duration: 5000, position: 'top-right' }
    );
  }, []);

  useEffect(() => {
    if (!isAuthenticated) return;

    const token = localStorage.getItem('accessToken');
    if (!token) return;

    const connect = () => {
      const url = `/api/notifications/subscribe`;
      const es = new EventSource(url + `?token=${token}`);
      esRef.current = es;

      es.addEventListener('new_order', (e) => {
        const data = JSON.parse(e.data);
        showNotification('new_order', data);
        qc.invalidateQueries({ queryKey: ['adminOrders'] });
        qc.invalidateQueries({ queryKey: ['adminDashboard'] });
      });

      es.addEventListener('order_created', (e) => {
        const data = JSON.parse(e.data);
        showNotification('order_created', data);
        qc.invalidateQueries({ queryKey: ['myOrders'] });
      });

      es.addEventListener('payment_success', (e) => {
        const data = JSON.parse(e.data);
        showNotification('payment_success', data);
        qc.invalidateQueries({ queryKey: ['myOrders'] });
        qc.invalidateQueries({ queryKey: ['order'] });
      });

      es.addEventListener('payment_received', (e) => {
        const data = JSON.parse(e.data);
        showNotification('payment_received', data);
        qc.invalidateQueries({ queryKey: ['adminOrders'] });
        qc.invalidateQueries({ queryKey: ['adminPayments'] });
        qc.invalidateQueries({ queryKey: ['adminDashboard'] });
      });

      es.addEventListener('order_updated', (e) => {
        const data = JSON.parse(e.data);
        showNotification('order_updated', data);
        qc.invalidateQueries({ queryKey: ['myOrders'] });
        qc.invalidateQueries({ queryKey: ['order'] });
      });

      es.onerror = () => {
        es.close();
        // Auto-reconnect after 5 seconds
        setTimeout(() => {
          if (isAuthenticated) connect();
        }, 5000);
      };
    };

    connect();

    return () => {
      esRef.current?.close();
    };
  }, [isAuthenticated, showNotification, qc]);
};
