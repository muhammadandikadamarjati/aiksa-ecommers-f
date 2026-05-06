import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ShoppingCart, ArrowLeft, CheckCircle, Clock, MessageCircle } from 'lucide-react';
import { productApi } from '../../api/services';
import { useCartStore } from '../../store/cartStore';
import { PageLoader, CategoryBadge, PriceDisplay } from '../../components/ui';
import toast from 'react-hot-toast';
import { useState } from 'react';

export const ProductDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const addItem = useCartStore((s) => s.addItem);
  const [qty, setQty] = useState(1);
  const [notes, setNotes] = useState('');

  const { data: product, isLoading, isError } = useQuery({
    queryKey: ['product', slug],
    queryFn: () => productApi.getBySlug(slug!),
  });

  if (isLoading) return <PageLoader />;
  if (isError || !product) return (
    <div className="max-w-7xl mx-auto px-4 py-20 text-center">
      <p className="text-gray-500">Produk tidak ditemukan.</p>
      <Link to="/layanan" className="btn-primary mt-4 inline-flex">Kembali</Link>
    </div>
  );

  const handleAddToCart = () => {
    addItem(product, qty, notes || undefined);
    toast.success('Ditambahkan ke keranjang!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/layanan" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-700 mb-8 transition">
        <ArrowLeft size={16} /> Kembali ke Layanan
      </Link>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Image */}
        <div className="aspect-square bg-gradient-to-br from-blue-50 to-indigo-100 rounded-3xl overflow-hidden">
          {product.image ? (
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-blue-200 text-9xl font-bold">A</div>
          )}
        </div>

        {/* Info */}
        <div>
          <div className="mb-3"><CategoryBadge category={product.category} /></div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
          <div className="text-2xl font-bold text-blue-700 mb-6"><PriceDisplay product={product} /></div>
          <p className="text-gray-500 leading-relaxed mb-8">{product.description}</p>

          {product.duration && (
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-6 bg-gray-50 px-4 py-3 rounded-xl w-fit">
              <Clock size={16} /> Estimasi: <span className="font-medium">{product.duration}</span>
            </div>
          )}

          {/* Features */}
          {product.features.length > 0 && (
            <div className="mb-8">
              <h3 className="font-semibold text-gray-900 mb-4">Yang Termasuk:</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {product.features.map((f: string) => (
                  <div key={f} className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle size={15} className="text-green-500 flex-shrink-0" />
                    {f}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Quantity & Notes */}
          <div className="space-y-4 mb-8">
            <div>
              <label className="label">Jumlah</label>
              <div className="flex items-center gap-3">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 font-medium">-</button>
                <span className="w-12 text-center font-semibold">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 font-medium">+</button>
              </div>
            </div>
            <div>
              <label className="label">Catatan Pesanan (opsional)</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ceritakan kebutuhan spesifik Anda..."
                rows={3}
                className="input-field resize-none"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button onClick={handleAddToCart} className="btn-primary flex-1 py-3">
              <ShoppingCart size={18} /> Tambah ke Keranjang
            </button>
            <a
              href={`https://wa.me/6281234567890?text=Halo AIKSA, saya tertarik dengan layanan: ${product.name}`}
              target="_blank" rel="noreferrer"
              className="btn-secondary py-3 px-4"
            >
              <MessageCircle size={18} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
