import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import { useNotifications } from './hooks/useNotifications.tsx';
import { ProtectedRoute, AdminRoute, GuestRoute } from './routes/Guards';
import { Navbar } from './components/customer/Navbar';
import { Footer } from './components/customer/Footer';
import { AdminLayout } from './components/admin/AdminLayout';
import { CustomerDashboardLayout } from './components/customer/CustomerDashboardLayout';
import { HomePage } from './pages/customer/HomePage';
import { LayananPage } from './pages/customer/LayananPage';
import { ProductDetailPage } from './pages/customer/ProductDetailPage';
import { CartPage } from './pages/customer/CartPage';
import { TentangPage } from './pages/customer/TentangPage';
import { KontakPage } from './pages/customer/KontakPage';
import { LoginPage, RegisterPage } from './pages/auth/AuthPages';
import { CustomerDashboard, OrderDetailPage } from './pages/customer/DashboardPages';
import { MyOrdersPage } from './pages/customer/MyOrdersPage';
import { ProfilePage } from './pages/customer/ProfilePage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminProductsPage } from './pages/admin/AdminProductsPage';
import { AdminOrdersPage } from './pages/admin/AdminOrdersPage';
import { AdminUsersPage } from './pages/admin/AdminUsersPage';
import { AdminPaymentsPage } from './pages/admin/AdminPaymentsPage';

const PublicLayout = () => (
  <><Navbar /><main><Outlet /></main><Footer /></>
);
const NavbarOnlyLayout = () => (
  <><Navbar /><main className="min-h-screen bg-gray-50 dark:bg-gray-900"><Outlet /></main></>
);

// Wrapper component so hooks run inside BrowserRouter
function AppInner() {
  const fetchMe = useAuthStore((s) => s.fetchMe);
  useNotifications(); // SSE real-time

  useEffect(() => {
    fetchMe();
    const script = document.createElement('script');
    const isProd = import.meta.env.VITE_MIDTRANS_IS_PRODUCTION === 'true';
    script.src = isProd
      ? 'https://app.midtrans.com/snap/snap.js'
      : 'https://app.sandbox.midtrans.com/snap/snap.js';
    script.setAttribute('data-client-key', import.meta.env.VITE_MIDTRANS_CLIENT_KEY || '');
    document.head.appendChild(script);
    return () => { if (document.head.contains(script)) document.head.removeChild(script); };
  }, [fetchMe]);

  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/layanan" element={<LayananPage />} />
        <Route path="/layanan/:slug" element={<ProductDetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/tentang" element={<TentangPage />} />
        <Route path="/kontak" element={<KontakPage />} />
      </Route>

      <Route element={<GuestRoute />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<CustomerDashboardLayout />}>
          <Route path="/dashboard" element={<CustomerDashboard />} />
          <Route path="/dashboard/orders" element={<MyOrdersPage />} />
          <Route path="/dashboard/profile" element={<ProfilePage />} />
        </Route>
        <Route element={<NavbarOnlyLayout />}>
          <Route path="/dashboard/orders/:id" element={<OrderDetailPage />} />
        </Route>
      </Route>

      <Route element={<AdminRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/products" element={<AdminProductsPage />} />
          <Route path="/admin/orders" element={<AdminOrdersPage />} />
          <Route path="/admin/users" element={<AdminUsersPage />} />
          <Route path="/admin/payments" element={<AdminPaymentsPage />} />
        </Route>
      </Route>

      <Route path="*" element={
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
          <div className="text-center">
            <p className="text-8xl font-bold text-gray-100 dark:text-gray-800 mb-4 select-none">404</p>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Halaman Tidak Ditemukan</h1>
            <p className="text-gray-400 mb-6">Halaman yang kamu cari tidak ada atau sudah dipindahkan.</p>
            <a href="/" className="btn-primary inline-flex">Kembali ke Beranda</a>
          </div>
        </div>
      } />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppInner />
    </BrowserRouter>
  );
}

export default App;
