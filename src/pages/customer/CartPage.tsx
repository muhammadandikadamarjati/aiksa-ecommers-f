import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { useAuthStore } from '../../store/authStore';
import { orderApi } from '../../api/services';
import { formatPrice, EmptyState } from '../../components/ui';
import toast from 'react-hot-toast';

export const CartPage = () => {
  const { items, removeItem, updateQuantity, updateNotes, clearCart, totalPrice } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      toast.error('Silakan login terlebih dahulu.');
      navigate('/login');
      return;
    }

    setLoading(true);
    try {
      const order = await orderApi.create({
        items: items.map((i) => ({
          productId: i.product.id,
          quantity: i.quantity,
          price: i.price,
          customNotes: i.customNotes,
        })),
        notes,
      });

      clearCart();
      toast.success('Pesanan berhasil dibuat!');
      navigate(`/dashboard/orders/${order.id}`);
    } catch {
      toast.error('Gagal membuat pesanan. Coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) return (
    <div className="max-w-2xl mx-auto px-4 py-20">
      <EmptyState
        icon={<ShoppingBag size={64} className="text-gray-200" />}
        title="Keranjang Kosong"
        desc="Belum ada layanan yang ditambahkan. Yuk, mulai pilih layanan AIKSA!"
        action={<Link to="/layanan" className="btn-primary">Lihat Layanan</Link>}
      />
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Keranjang Belanja</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(({ product, quantity, price, customNotes }) => (
            <div key={product.id} className="card p-5">
              <div className="flex gap-4">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl overflow-hidden flex-shrink-0">
                  {product.image
                    ? <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    : <div className="w-full h-full flex items-center justify-center text-blue-200 text-2xl font-bold">A</div>}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-gray-900 text-sm line-clamp-2">{product.name}</h3>
                    <button onClick={() => removeItem(product.id)} className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition flex-shrink-0">
                      <Trash2 size={15} />
                    </button>
                  </div>
                  <p className="text-blue-700 font-semibold text-sm mt-1">{formatPrice(price)}</p>

                  <div className="flex items-center gap-2 mt-3">
                    <button onClick={() => updateQuantity(product.id, quantity - 1)} className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center text-sm hover:bg-gray-50">-</button>
                    <span className="text-sm font-medium w-6 text-center">{quantity}</span>
                    <button onClick={() => updateQuantity(product.id, quantity + 1)} className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center text-sm hover:bg-gray-50">+</button>
                    <span className="text-sm text-gray-500 ml-1">= {formatPrice(price * quantity)}</span>
                  </div>

                  <input
                    type="text"
                    placeholder="Catatan (opsional)"
                    defaultValue={customNotes}
                    onBlur={(e) => updateNotes(product.id, e.target.value)}
                    className="mt-2 w-full text-xs px-3 py-1.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div>
          <div className="card p-6 sticky top-24">
            <h2 className="font-semibold text-gray-900 mb-4">Ringkasan Pesanan</h2>

            <div className="space-y-2 mb-4 text-sm">
              {items.map((i) => (
                <div key={i.product.id} className="flex justify-between text-gray-600">
                  <span className="line-clamp-1 flex-1 pr-2">{i.product.name} x{i.quantity}</span>
                  <span className="flex-shrink-0">{formatPrice(i.price * i.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 pt-4 mb-6">
              <div className="flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span className="text-blue-700">{formatPrice(totalPrice())}</span>
              </div>
            </div>

            <div className="mb-4">
              <label className="label text-xs">Catatan untuk admin (opsional)</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Informasi tambahan..."
                rows={2}
                className="input-field resize-none text-sm"
              />
            </div>

            <button
              onClick={handleCheckout}
              disabled={loading}
              className="btn-primary w-full py-3"
            >
              {loading ? 'Memproses...' : <>Buat Pesanan <ArrowRight size={16} /></>}
            </button>

            <p className="text-xs text-center text-gray-400 mt-3">
              Pembayaran aman via Midtrans
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
