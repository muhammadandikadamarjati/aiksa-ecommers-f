import { useQuery } from '@tanstack/react-query';
import { ShoppingBag, Users, Package, TrendingUp, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { adminApi } from '../../api/services';
import { OrderStatusBadge, Spinner, formatPrice } from '../../components/ui';
import { Order } from '../../types';

export const AdminDashboardPage = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['adminDashboard'],
    queryFn: adminApi.getDashboard,
    refetchInterval: 30000,
  });

  if (isLoading) return (
    <div className="flex justify-center py-20"><Spinner size="lg" /></div>
  );

  const { stats, recentOrders } = data;

  const statCards = [
    { label: 'Total Pesanan', val: stats.totalOrders, icon: ShoppingBag, color: 'bg-blue-50 text-blue-600', sub: `${stats.monthlyOrders} bulan ini` },
    { label: 'Total Pengguna', val: stats.totalUsers, icon: Users, color: 'bg-purple-50 text-purple-600', sub: 'Customer aktif' },
    { label: 'Produk Aktif', val: stats.totalProducts, icon: Package, color: 'bg-green-50 text-green-600', sub: 'Layanan tersedia' },
    { label: 'Total Revenue', val: formatPrice(stats.totalRevenue), icon: TrendingUp, color: 'bg-orange-50 text-orange-600', sub: `${formatPrice(stats.monthlyRevenue)} bulan ini`, isPrice: true },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Admin</h1>
        <p className="text-gray-500 text-sm mt-1">Ringkasan aktivitas AIKSA Company</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-10">
        {statCards.map(({ label, val, icon: Icon, color, sub }) => (
          <div key={label} className="card p-6 dark:bg-gray-900">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center`}>
                <Icon size={18} />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900 mb-1">{val}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
            <p className="text-xs text-gray-400 mt-1">{sub}</p>
          </div>
        ))}
      </div>

      {/* Recent orders */}
      <div className="card">
        <div className="flex items-center justify-between p-6 border-b border-gray-50 dark:border-gray-800">
          <h2 className="font-semibold text-gray-900 dark:text-white">Pesanan Terbaru</h2>
          <Link to="/admin/orders" className="text-sm text-blue-600 hover:underline flex items-center gap-1">
            Lihat semua <ArrowUpRight size={14} />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-50 text-xs text-gray-400 uppercase tracking-wide">
                <th className="text-left px-6 py-3 font-medium">Order</th>
                <th className="text-left px-6 py-3 font-medium">Customer</th>
                <th className="text-left px-6 py-3 font-medium">Total</th>
                <th className="text-left px-6 py-3 font-medium">Status</th>
                <th className="text-left px-6 py-3 font-medium">Tanggal</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders?.map((order: Order & { user: { name: string } }) => (
                <tr key={order.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-800 transition">
                  <td className="px-6 py-4">
                    <Link to={`/admin/orders/${order.id}`} className="font-medium text-sm text-blue-700 hover:underline">
                      {order.orderNumber}
                    </Link>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{order.user?.name}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-900 dark:text-white">{formatPrice(order.totalAmount)}</td>
                  <td className="px-6 py-4"><OrderStatusBadge status={order.status} /></td>
                  <td className="px-6 py-4 text-sm text-gray-400">
                    {new Date(order.createdAt).toLocaleDateString('id-ID')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
