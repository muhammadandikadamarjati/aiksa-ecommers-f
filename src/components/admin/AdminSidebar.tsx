import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingBag, Users, CreditCard, LogOut, X, ExternalLink } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { ThemeToggle } from '../ui/ThemeToggle';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const navItems = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { to: '/admin/products', label: 'Produk', icon: Package },
  { to: '/admin/orders', label: 'Pesanan', icon: ShoppingBag },
  { to: '/admin/users', label: 'Pengguna', icon: Users },
  { to: '/admin/payments', label: 'Pembayaran', icon: CreditCard },
];

interface Props { open: boolean; onClose: () => void; }

export const AdminSidebar = ({ open, onClose }: Props) => {
  const { pathname } = useLocation();
  const { logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out!');
    navigate('/');
  };

  const isActive = (to: string, exact?: boolean) =>
    exact ? pathname === to : pathname.startsWith(to);

  return (
    <>
      {open && (
        <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={onClose} />
      )}
      <aside className={`
        fixed top-0 left-0 h-full w-64
        bg-white dark:bg-gray-900
        border-r border-gray-100 dark:border-gray-800
        z-40 flex flex-col transition-transform duration-200
        ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0
      `}>
        <div className="flex items-center justify-between px-5 h-16 border-b border-gray-100 dark:border-gray-800">
          <Link to="/admin" className="flex items-center gap-2 font-bold text-lg">
            <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center text-white text-xs font-bold">A</div>
            <span className="text-gray-900 dark:text-white">AIKSA Admin</span>
          </Link>
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <button onClick={onClose} className="lg:hidden p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
              <X size={16} />
            </button>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 overflow-y-auto">
          <p className="text-xs font-medium text-gray-400 dark:text-gray-600 uppercase tracking-wider px-3 mb-2">Menu</p>
          <ul className="space-y-1">
            {navItems.map(({ to, label, icon: Icon, exact }) => (
              <li key={to}>
                <Link to={to} onClick={onClose}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                    isActive(to, exact)
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800'
                  }`}>
                  <Icon size={18} />
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800">
            <Link to="/" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-500 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800 transition">
              <ExternalLink size={18} /> Lihat Website
            </Link>
          </div>
        </nav>

        <div className="px-3 py-4 border-t border-gray-100 dark:border-gray-800">
          <button onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition">
            <LogOut size={18} /> Keluar
          </button>
        </div>
      </aside>
    </>
  );
};
