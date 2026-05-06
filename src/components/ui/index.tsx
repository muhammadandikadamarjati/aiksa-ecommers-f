import { ReactNode } from 'react';
import { OrderStatus, PaymentStatus, ProductCategory } from '../../types';

// ─── SPINNER ────────────────────────────────────────────
export const Spinner = ({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) => {
  const s = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' }[size];
  return <div className={`${s} border-4 border-blue-600 border-t-transparent rounded-full animate-spin`} />;
};

export const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <Spinner size="lg" />
  </div>
);

// ─── BADGE ──────────────────────────────────────────────
const orderColors: Record<OrderStatus, string> = {
  PENDING: 'bg-yellow-100 text-yellow-800',
  AWAITING_PAYMENT: 'bg-orange-100 text-orange-800',
  PAID: 'bg-blue-100 text-blue-800',
  PROCESSING: 'bg-indigo-100 text-indigo-800',
  COMPLETED: 'bg-green-100 text-green-800',
  CANCELLED: 'bg-red-100 text-red-800',
};

const orderLabels: Record<OrderStatus, string> = {
  PENDING: 'Menunggu',
  AWAITING_PAYMENT: 'Belum Dibayar',
  PAID: 'Dibayar',
  PROCESSING: 'Diproses',
  COMPLETED: 'Selesai',
  CANCELLED: 'Dibatalkan',
};

const paymentColors: Record<PaymentStatus, string> = {
  PENDING: 'bg-yellow-100 text-yellow-800',
  SUCCESS: 'bg-green-100 text-green-800',
  FAILED: 'bg-red-100 text-red-800',
  EXPIRED: 'bg-gray-100 text-gray-600',
};

export const OrderStatusBadge = ({ status }: { status: OrderStatus }) => (
  <span className={`badge-status ${orderColors[status]}`}>{orderLabels[status]}</span>
);

export const PaymentStatusBadge = ({ status }: { status: PaymentStatus }) => (
  <span className={`badge-status ${paymentColors[status]}`}>{status}</span>
);

const categoryConfig: Record<ProductCategory, { label: string; color: string }> = {
  DIGITAL_HUB: { label: 'Digital Hub', color: 'bg-blue-100 text-blue-800' },
  CREATIVE_STUDIO: { label: 'Creative Studio', color: 'bg-purple-100 text-purple-800' },
  ACADEMIC_SUPPORT: { label: 'Academic Support', color: 'bg-green-100 text-green-800' },
};

export const CategoryBadge = ({ category }: { category: ProductCategory }) => (
  <span className={`badge-status ${categoryConfig[category].color}`}>
    {categoryConfig[category].label}
  </span>
);

// ─── EMPTY STATE ────────────────────────────────────────
export const EmptyState = ({ icon, title, desc, action }: {
  icon?: ReactNode; title: string; desc?: string; action?: ReactNode;
}) => (
  <div className="flex flex-col items-center justify-center py-16 text-center">
    {icon && <div className="text-gray-300 mb-4 text-6xl">{icon}</div>}
    <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
    {desc && <p className="text-sm text-gray-500 mb-6 max-w-xs">{desc}</p>}
    {action}
  </div>
);

// ─── PRICE FORMATTER ────────────────────────────────────
export const formatPrice = (price: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price);

export const PriceDisplay = ({ product }: {
  product: { price: number; minPrice?: number; maxPrice?: number; isPriceRange: boolean };
}) => {
  if (product.isPriceRange && product.minPrice && product.maxPrice) {
    return (
      <span className="font-semibold text-blue-700">
        {formatPrice(product.minPrice)} – {formatPrice(product.maxPrice)}
      </span>
    );
  }
  return <span className="font-semibold text-blue-700">{formatPrice(product.price)}</span>;
};

// ─── CONFIRM MODAL ──────────────────────────────────────
export const ConfirmModal = ({ open, title, desc, onConfirm, onCancel, danger = false }: {
  open: boolean; title: string; desc?: string;
  onConfirm: () => void; onCancel: () => void; danger?: boolean;
}) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="card p-6 max-w-sm w-full">
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        {desc && <p className="text-sm text-gray-500 mb-6">{desc}</p>}
        <div className="flex gap-3 justify-end">
          <button onClick={onCancel} className="btn-secondary text-sm px-4 py-2">Batal</button>
          <button onClick={onConfirm} className={`text-sm px-4 py-2 ${danger ? 'btn-danger' : 'btn-primary'}`}>
            Konfirmasi
          </button>
        </div>
      </div>
    </div>
  );
};
