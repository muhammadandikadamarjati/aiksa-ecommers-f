import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Search, FileText } from 'lucide-react';
import { orderApi } from '../../api/services';
import { Order, OrderStatus } from '../../types';
import { useAdminInvoice } from '../../hooks/useAdminInvoice';
import { Spinner, OrderStatusBadge, PaymentStatusBadge, formatPrice } from '../../components/ui';
import toast from 'react-hot-toast';

const STATUSES: { val: OrderStatus | ''; label: string }[] = [
  { val: '', label: 'Semua' },
  { val: 'PENDING', label: 'Pending' },
  { val: 'AWAITING_PAYMENT', label: 'Belum Bayar' },
  { val: 'PAID', label: 'Dibayar' },
  { val: 'PROCESSING', label: 'Diproses' },
  { val: 'COMPLETED', label: 'Selesai' },
  { val: 'CANCELLED', label: 'Dibatalkan' },
];

const NEXT_STATUS: Partial<Record<OrderStatus, OrderStatus>> = {
  PAID: 'PROCESSING',
  PROCESSING: 'COMPLETED',
};

export const AdminOrdersPage = () => {
  const qc = useQueryClient();
  const [status, setStatus] = useState<OrderStatus | ''>('');
  const [search, setSearch] = useState('');
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const { downloadInvoice, loadingId: invoiceLoadingId } = useAdminInvoice();

  const { data, isLoading } = useQuery({
    queryKey: ['adminOrders', status],
    queryFn: () => orderApi.adminGetAll({ status: status || undefined }),
  });

  const orders: Order[] = data?.orders || [];

  const filtered = orders.filter((o: any) =>
    o.orderNumber?.toLowerCase().includes(search.toLowerCase()) ||
    o.user?.name?.toLowerCase().includes(search.toLowerCase())
  );

  const handleUpdateStatus = async (orderId: string, newStatus: OrderStatus) => {
    setUpdatingId(orderId);
    try {
      await orderApi.updateStatus(orderId, newStatus);
      toast.success('Status pesanan diperbarui!');
      qc.invalidateQueries({ queryKey: ['adminOrders'] });
    } catch {
      toast.error('Gagal memperbarui status.');
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Manajemen Pesanan</h1>
        <p className="text-gray-500 text-sm">{data?.pagination?.total || 0} total pesanan</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari pesanan / nama..." className="input-field pl-9 text-sm w-64" />
        </div>
        <div className="flex gap-1 flex-wrap">
          {STATUSES.map(({ val, label }) => (
            <button key={label} onClick={() => setStatus(val as OrderStatus | '')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                status === val ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
              {label}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? <div className="flex justify-center py-20"><Spinner /></div> : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-50 text-xs text-gray-400 uppercase tracking-wide">
                  <th className="text-left px-6 py-3 font-medium">Nomor</th>
                  <th className="text-left px-6 py-3 font-medium">Customer</th>
                  <th className="text-left px-6 py-3 font-medium">Total</th>
                  <th className="text-left px-6 py-3 font-medium">Pembayaran</th>
                  <th className="text-left px-6 py-3 font-medium">Status</th>
                  <th className="text-left px-6 py-3 font-medium">Tanggal</th>
                  <th className="text-left px-6 py-3 font-medium">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((order: any) => (
                  <tr key={order.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50 transition">
                    <td className="px-6 py-4 text-sm font-medium text-blue-700">{order.orderNumber}</td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium text-gray-900">{order.user?.name}</p>
                      <p className="text-xs text-gray-400">{order.user?.email}</p>
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold">{formatPrice(order.totalAmount)}</td>
                    <td className="px-6 py-4">
                      {order.payment ? <PaymentStatusBadge status={order.payment.status} /> : <span className="text-xs text-gray-400">-</span>}
                    </td>
                    <td className="px-6 py-4"><OrderStatusBadge status={order.status} /></td>
                    <td className="px-6 py-4 text-sm text-gray-400">
                      {new Date(order.createdAt).toLocaleDateString('id-ID')}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        {NEXT_STATUS[order.status as OrderStatus] && (
                          <button
                            onClick={() => handleUpdateStatus(order.id, NEXT_STATUS[order.status as OrderStatus]!)}
                            disabled={updatingId === order.id}
                            className="text-xs bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition font-medium disabled:opacity-50"
                          >
                            {updatingId === order.id ? '...' : `→ ${NEXT_STATUS[order.status as OrderStatus]}`}
                          </button>
                        )}
                        {['PAID','PROCESSING','COMPLETED'].includes(order.status) && (
                          <button
                            onClick={() => downloadInvoice(order.id, order.orderNumber)}
                            disabled={invoiceLoadingId === order.id}
                            title="Unduh Invoice"
                            className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition disabled:opacity-50"
                          >
                            <FileText size={15} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="text-center py-12 text-gray-400 text-sm">Tidak ada pesanan ditemukan.</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
