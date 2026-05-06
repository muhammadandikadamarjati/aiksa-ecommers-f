import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, Users, ShoppingBag, UserCheck, UserX } from 'lucide-react';
import { adminApi } from '../../api/services';
import { Spinner, formatPrice } from '../../components/ui';

interface UserRow {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'CUSTOMER' | 'ADMIN';
  createdAt: string;
  _count: { orders: number };
}

export const AdminUsersPage = () => {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ['adminUsers', page, search],
    queryFn: () => adminApi.getUsers({ page, search: search || undefined }),
    placeholderData: (prev) => prev,
  });

  const users: UserRow[] = data?.users || [];
  const pagination = data?.pagination;

  const stats = {
    total: pagination?.total || 0,
    customers: users.filter((u) => u.role === 'CUSTOMER').length,
    admins: users.filter((u) => u.role === 'ADMIN').length,
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Manajemen Pengguna</h1>
        <p className="text-gray-500 text-sm mt-1">{pagination?.total || 0} pengguna terdaftar</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total User', val: pagination?.total || 0, icon: Users, color: 'bg-blue-50 text-blue-600' },
          { label: 'Customer', val: stats.customers, icon: UserCheck, color: 'bg-green-50 text-green-600' },
          { label: 'Admin', val: stats.admins, icon: UserX, color: 'bg-purple-50 text-purple-600' },
        ].map(({ label, val, icon: Icon, color }) => (
          <div key={label} className="card p-5">
            <div className={`w-9 h-9 ${color} rounded-xl flex items-center justify-center mb-3`}>
              <Icon size={17} />
            </div>
            <p className="text-2xl font-bold text-gray-900">{val}</p>
            <p className="text-xs text-gray-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="relative mb-5 max-w-xs">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          placeholder="Cari nama atau email..."
          className="input-field pl-9 text-sm"
        />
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
                  <th className="text-left px-6 py-3 font-medium">Pengguna</th>
                  <th className="text-left px-6 py-3 font-medium">No. HP</th>
                  <th className="text-left px-6 py-3 font-medium">Role</th>
                  <th className="text-left px-6 py-3 font-medium">Pesanan</th>
                  <th className="text-left px-6 py-3 font-medium">Bergabung</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50 transition">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
                          {user.name?.[0]?.toUpperCase()}
                        </div>
                        <div>
                          <p className="font-medium text-sm text-gray-900">{user.name}</p>
                          <p className="text-xs text-gray-400">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{user.phone || <span className="text-gray-300">-</span>}</td>
                    <td className="px-6 py-4">
                      <span className={`badge-status ${user.role === 'ADMIN' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-sm text-gray-700">
                        <ShoppingBag size={14} className="text-gray-400" />
                        {user._count.orders} pesanan
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-400">
                      {new Date(user.createdAt).toLocaleDateString('id-ID', {
                        day: 'numeric', month: 'short', year: 'numeric'
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {users.length === 0 && (
              <div className="text-center py-12 text-gray-400 text-sm">Tidak ada pengguna ditemukan.</div>
            )}
          </div>

          {/* Pagination */}
          {pagination && pagination.totalPages > 1 && (
            <div className="flex items-center justify-between px-6 py-4 border-t border-gray-50">
              <p className="text-sm text-gray-400">
                Halaman {pagination.page} dari {pagination.totalPages}
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setPage(page - 1)}
                  disabled={page <= 1}
                  className="btn-secondary text-sm px-3 py-1.5 disabled:opacity-40"
                >
                  ← Sebelumnya
                </button>
                <button
                  onClick={() => setPage(page + 1)}
                  disabled={page >= pagination.totalPages}
                  className="btn-secondary text-sm px-3 py-1.5 disabled:opacity-40"
                >
                  Berikutnya →
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
