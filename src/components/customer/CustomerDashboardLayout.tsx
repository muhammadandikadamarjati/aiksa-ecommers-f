import { Outlet, Link, useLocation } from 'react-router-dom';
import { ShoppingBag, User, Home, LayoutDashboard } from 'lucide-react';
import { Navbar } from './Navbar';
import { useAuthStore } from '../../store/authStore';

const sideLinks = [
  { to: '/dashboard', label: 'Ringkasan', icon: LayoutDashboard, exact: true },
  { to: '/dashboard/orders', label: 'Pesanan Saya', icon: ShoppingBag },
  { to: '/dashboard/profile', label: 'Profil', icon: User },
];

export const CustomerDashboardLayout = () => {
  const { pathname } = useLocation();
  const { user } = useAuthStore();
  const isActive = (to: string, exact?: boolean) =>
    exact ? pathname === to : pathname.startsWith(to);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid md:grid-cols-4 gap-6">
          <aside className="md:col-span-1">
            <div className="card p-5 mb-4 text-center">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center mx-auto mb-3 text-white text-xl font-bold">
                {user?.name?.[0]?.toUpperCase()}
              </div>
              <p className="font-semibold text-sm text-gray-900 dark:text-white truncate">{user?.name}</p>
              <p className="text-xs text-gray-400 truncate mt-0.5">{user?.email}</p>
            </div>
            <nav className="card p-2">
              {sideLinks.map(({ to, label, icon: Icon, exact }) => (
                <Link key={to} to={to}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition mb-1 last:mb-0 ${
                    isActive(to, exact)
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800'
                  }`}>
                  <Icon size={17} />{label}
                </Link>
              ))}
              <hr className="my-2 border-gray-100 dark:border-gray-800" />
              <Link to="/" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-500 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800 transition">
                <Home size={17} /> Beranda
              </Link>
            </nav>
          </aside>
          <main className="md:col-span-3">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};
