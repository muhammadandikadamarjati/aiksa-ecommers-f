import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { ShoppingBag, Clock, CheckCircle, CreditCard, ArrowLeft, Download } from 'lucide-react';
import { orderApi, paymentApi } from '../../api/services';
import { useAuthStore } from '../../store/authStore';
import { useInvoice } from '../../hooks/useInvoice';
import { OrderStatusBadge, PaymentStatusBadge, Spinner, EmptyState, formatPrice } from '../../components/ui';
import { Order } from '../../types';
import toast from 'react-hot-toast';
import { useState } from 'react';

// ─── CUSTOMER DASHBOARD ─────────────────────────────────
export const CustomerDashboard = () => {
  const { user } = useAuthStore();
  const { data: orders, isLoading } = useQuery({
    queryKey: ['myOrders'],
    queryFn: orderApi.getMyOrders,
  });

  const stats = {
    total: orders?.length || 0,
    pending: orders?.filter((o: Order) => o.status === 'PENDING' || o.status === 'AWAITING_PAYMENT').length || 0,
    completed: orders?.filter((o: Order) => o.status === 'COMPLETED').length || 0,
  };

  return (
    <div>
      {/* Greeting */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white mb-6">
        <p className="text-blue-200 text-sm mb-1">Selamat datang kembali,</p>
        <h1 className="text-2xl font-bold">{user?.name} 👋</h1>
        <p className="text-blue-100 text-sm mt-1">Kelola pesanan dan akun Anda di sini.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: 'Total Pesanan', val: stats.total, icon: ShoppingBag, color: 'text-blue-600 bg-blue-50 dark:bg-blue-950 dark:text-blue-400' },
          { label: 'Menunggu', val: stats.pending, icon: Clock, color: 'text-orange-600 bg-orange-50 dark:bg-orange-950 dark:text-orange-400' },
          { label: 'Selesai', val: stats.completed, icon: CheckCircle, color: 'text-green-600 bg-green-50 dark:bg-green-950 dark:text-green-400' },
        ].map(({ label, val, icon: Icon, color }) => (
          <div key={label} className="card p-4 text-center">
            <div className={`w-9 h-9 ${color} rounded-xl flex items-center justify-center mx-auto mb-2`}>
              <Icon size={17} />
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{val}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Recent orders */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-semibold text-gray-900 dark:text-white">Pesanan Terbaru</h2>
        <Link to="/dashboard/orders" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">Lihat semua</Link>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12"><Spinner /></div>
      ) : orders?.length === 0 ? (
        <EmptyState
          icon={<ShoppingBag size={48} className="text-gray-200" />}
          title="Belum ada pesanan"
          desc="Yuk mulai pesan layanan AIKSA pertamamu!"
          action={<Link to="/layanan" className="btn-primary">Lihat Layanan</Link>}
        />
      ) : (
        <div className="space-y-3">
          {orders?.slice(0, 5).map((order: Order) => (
            <Link key={order.id} to={`/dashboard/orders/${order.id}`}>
              <div className="card p-4 hover:shadow-sm hover:border-blue-100 dark:hover:border-blue-900 transition cursor-pointer">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white text-sm">{order.orderNumber}</p>
                    <p className="text-xs text-gray-400">{new Date(order.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                  </div>
                  <OrderStatusBadge status={order.status} />
                </div>
                <div className="flex items-center justify-between">
                  <p className="font-bold text-blue-700 dark:text-blue-400">{formatPrice(order.totalAmount)}</p>
                  {order.payment && <PaymentStatusBadge status={order.payment.status} />}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

// ─── ORDER DETAIL + PAYMENT ─────────────────────────────
export const OrderDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const [payLoading, setPayLoading] = useState(false);
  const { downloadInvoice, loading: invoiceLoading } = useInvoice();

  const { data: order, refetch } = useQuery({
    queryKey: ['order', id],
    queryFn: () => orderApi.getById(id!),
    refetchInterval: 10000,
  });

  const handlePay = async () => {
    if (!order) return;
    setPayLoading(true);
    try {
      const { snapToken } = await paymentApi.createSnapToken(order.id);
      (window as any).snap.pay(snapToken, {
        onSuccess: () => { toast.success('Pembayaran berhasil!'); refetch(); },
        onPending: () => { toast('Menunggu pembayaran...'); refetch(); },
        onError: () => toast.error('Pembayaran gagal.'),
        onClose: () => {},
      });
    } catch {
      toast.error('Gagal memuat halaman pembayaran.');
    } finally {
      setPayLoading(false);
    }
  };

  if (!order) return <div className="flex justify-center py-20"><Spinner /></div>;

  const canDownloadInvoice = ['PAID', 'PROCESSING', 'COMPLETED'].includes(order.status);

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <Link to="/dashboard/orders" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-700 dark:text-gray-400 dark:hover:text-blue-400 mb-6 transition">
        <ArrowLeft size={16} /> Kembali ke Pesanan
      </Link>

      <div className="card p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-lg font-bold text-gray-900 dark:text-white">{order.orderNumber}</h1>
            <p className="text-sm text-gray-400 mt-0.5">
              {new Date(order.createdAt).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>
          <OrderStatusBadge status={order.status} />
        </div>

        {/* Items */}
        <div className="mb-6">
          <h3 className="font-semibold text-sm text-gray-700 dark:text-gray-300 mb-3">Detail Pesanan</h3>
          {order.items.map((item) => (
            <div key={item.id} className="flex justify-between items-start py-3 border-b border-gray-50 dark:border-gray-800 last:border-0">
              <div>
                <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{item.product.name}</p>
                {item.customNotes && <p className="text-xs text-gray-400 mt-0.5">Catatan: {item.customNotes}</p>}
                <p className="text-xs text-gray-400">x{item.quantity} × {formatPrice(item.price)}</p>
              </div>
              <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{formatPrice(item.price * item.quantity)}</p>
            </div>
          ))}
          <div className="flex justify-between items-center pt-3 font-bold text-lg">
            <span className="dark:text-white">Total</span>
            <span className="text-blue-700 dark:text-blue-400">{formatPrice(order.totalAmount)}</span>
          </div>
        </div>

        {/* Notes */}
        {order.notes && (
          <div className="bg-yellow-50 dark:bg-yellow-950/40 border border-yellow-100 dark:border-yellow-900 rounded-xl p-4 mb-6">
            <p className="text-xs font-semibold text-yellow-800 dark:text-yellow-400 mb-1">Catatan</p>
            <p className="text-sm text-yellow-700 dark:text-yellow-300">{order.notes}</p>
          </div>
        )}

        {/* Payment info */}
        {order.payment && (
          <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 mb-6">
            <h3 className="font-semibold text-sm text-gray-700 dark:text-gray-300 mb-3">Informasi Pembayaran</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Status</span>
                <PaymentStatusBadge status={order.payment.status} />
              </div>
              {order.payment.method && (
                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-gray-400">Metode</span>
                  <span className="font-medium dark:text-gray-200 capitalize">{order.payment.method.replace('_', ' ')}</span>
                </div>
              )}
              {order.payment.paidAt && (
                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-gray-400">Dibayar</span>
                  <span className="dark:text-gray-200">{new Date(order.payment.paidAt).toLocaleString('id-ID')}</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="space-y-3">
          {/* Pay button */}
          {(order.status === 'PENDING' || order.status === 'AWAITING_PAYMENT') && (
            <button onClick={handlePay} disabled={payLoading} className="btn-primary w-full py-3">
              <CreditCard size={18} />
              {payLoading ? 'Memuat...' : 'Bayar Sekarang'}
            </button>
          )}

          {/* Invoice download */}
          {canDownloadInvoice && (
            <button
              onClick={() => downloadInvoice(order.id, order.orderNumber)}
              disabled={invoiceLoading}
              className="btn-secondary w-full py-3"
            >
              <Download size={18} />
              {invoiceLoading ? 'Memuat invoice...' : 'Unduh Invoice (PDF)'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
