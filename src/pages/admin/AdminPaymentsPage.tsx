import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { TrendingUp, CreditCard, Clock, XCircle } from 'lucide-react';
import api from '../../api/axios';
import { Spinner, PaymentStatusBadge, formatPrice } from '../../components/ui';
import { PaymentStatus } from '../../types';

interface PaymentRow {
  id: string;
  orderId: string;
  transactionId?: string;
  method?: string;
  status: PaymentStatus;
  amount: number;
  paidAt?: string;
  createdAt: string;
  order: {
    orderNumber: string;
    user: { name: string; email: string };
  };
}

const fetchPayments = async (params: { status?: string; page?: number }) => {
  const res = await api.get('/admin/payments', { params });
  return res.data.data;
};

const STATUS_FILTERS: { val: PaymentStatus | ''; label: string }[] = [
  { val: '', label: 'Semua' },
  { val: 'SUCCESS', label: 'Berhasil' },
  { val: 'PENDING', label: 'Menunggu' },
  { val: 'FAILED', label: 'Gagal' },
  { val: 'EXPIRED', label: 'Kedaluwarsa' },
];

const METHOD_ICONS: Record<string, string> = {
  bank_transfer: '🏦',
  qris: '📱',
  gopay: '💚',
  shopeepay: '🟠',
  credit_card: '💳',
  cstore: '🏪',
};

export const AdminPaymentsPage = () => {
  const [status, setStatus] = useState<PaymentStatus | ''>('');
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ['adminPayments', status, page],
    queryFn: () => fetchPayments({ status: status || undefined, page }),
    placeholderData: (prev) => prev,
  });

  const payments: PaymentRow[] = data?.payments || [];
  const pagination = data?.pagination;
  const summary = data?.summary;

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Manajemen Pembayaran</h1>
        <p className="text-gray-500 text-sm mt-1">Pantau semua transaksi via Midtrans</p>
      </div>

      {/* Summary cards */}
      {summary && (
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Total Revenue', val: formatPrice(summary.totalRevenue || 0), icon: TrendingUp, color: 'bg-green-50 text-green-600' },
            { label: 'Transaksi Berhasil', val: summary.successCount || 0, icon: CreditCard, color: 'bg-blue-50 text-blue-600' },
            { label: 'Menunggu Bayar', val: summary.pendingCount || 0, icon: Clock, color: 'bg-orange-50 text-orange-600' },
            { label: 'Gagal/Expired', val: (summary.failedCount || 0) + (summary.expiredCount || 0), icon: XCircle, color: 'bg-red-50 text-red-600' },
          ].map(({ label, val, icon: Icon, color }) => (
            <div key={label} className="card p-5">
              <div className={`w-9 h-9 ${color} rounded-xl flex items-center justify-center mb-3`}>
                <Icon size={17} />
              </div>
              <p className="text-xl font-bold text-gray-900">{val}</p>
              <p className="text-xs text-gray-500 mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      )}

      {/* Status filter */}
      <div className="flex gap-1 flex-wrap mb-5">
        {STATUS_FILTERS.map(({ val, label }) => (
          <button
            key={label}
            onClick={() => { setStatus(val as PaymentStatus | ''); setPage(1); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              status === val ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Table */}
      {isLoading ? (
        <div className="flex justify-center py-20"><Spinner /></div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-50 text-xs text-gray-400 uppercase tracking-wide">
                  <th className="text-left px-6 py-3 font-medium">Transaksi</th>
                  <th className="text-left px-6 py-3 font-medium">Customer</th>
                  <th className="text-left px-6 py-3 font-medium">Metode</th>
                  <th className="text-left px-6 py-3 font-medium">Nominal</th>
                  <th className="text-left px-6 py-3 font-medium">Status</th>
                  <th className="text-left px-6 py-3 font-medium">Tanggal</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((payment) => (
                  <tr key={payment.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50 transition">
                    <td className="px-6 py-4">
                      <p className="font-medium text-sm text-blue-700">{payment.order?.orderNumber}</p>
                      {payment.transactionId && (
                        <p className="text-xs text-gray-400 font-mono">{payment.transactionId.slice(0, 16)}...</p>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium text-gray-900">{payment.order?.user?.name}</p>
                      <p className="text-xs text-gray-400">{payment.order?.user?.email}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-sm text-gray-700">
                        <span>{payment.method ? METHOD_ICONS[payment.method] || '💰' : '—'}</span>
                        <span className="capitalize">{payment.method?.replace('_', ' ') || '-'}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-semibold text-sm text-gray-900">
                        {formatPrice(payment.amount)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <PaymentStatusBadge status={payment.status} />
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-400">
                      {payment.paidAt
                        ? new Date(payment.paidAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
                        : new Date(payment.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })
                      }
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {payments.length === 0 && (
              <div className="text-center py-12 text-gray-400 text-sm">Tidak ada data pembayaran.</div>
            )}
          </div>

          {/* Pagination */}
          {pagination && pagination.totalPages > 1 && (
            <div className="flex items-center justify-between px-6 py-4 border-t border-gray-50">
              <p className="text-sm text-gray-400">Halaman {pagination.page} dari {pagination.totalPages}</p>
              <div className="flex gap-2">
                <button onClick={() => setPage(page - 1)} disabled={page <= 1}
                  className="btn-secondary text-sm px-3 py-1.5 disabled:opacity-40">← Prev</button>
                <button onClick={() => setPage(page + 1)} disabled={page >= pagination.totalPages}
                  className="btn-secondary text-sm px-3 py-1.5 disabled:opacity-40">Next →</button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
