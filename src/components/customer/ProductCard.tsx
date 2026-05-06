import { Link } from 'react-router-dom';
import { ShoppingCart, Clock, CheckCircle } from 'lucide-react';
import { Product } from '../../types';
import { useCartStore } from '../../store/cartStore';
import { CategoryBadge, PriceDisplay } from '../ui';
import toast from 'react-hot-toast';

interface Props {
  product: Product;
}

export const ProductCard = ({ product }: Props) => {
  const addItem = useCartStore((s) => s.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product);
    toast.success(`${product.name} ditambahkan ke keranjang!`);
  };

  return (
    <Link to={`/layanan/${product.slug}`} className="group block">
      <div className="card overflow-hidden hover:shadow-md hover:-translate-y-1 transition-all duration-200">
        {/* Image */}
        <div className="aspect-video bg-gradient-to-br from-blue-50 to-indigo-100 relative overflow-hidden">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-blue-200 text-5xl font-bold select-none">
              A
            </div>
          )}
          <div className="absolute top-3 left-3">
            <CategoryBadge category={product.category} />
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2 group-hover:text-blue-700 transition">
            {product.name}
          </h3>
          <p className="text-sm text-gray-500 line-clamp-2 mb-3">{product.description}</p>

          {/* Features preview */}
          {product.features.slice(0, 2).map((f) => (
            <div key={f} className="flex items-center gap-1.5 text-xs text-gray-500 mb-1">
              <CheckCircle size={12} className="text-green-500 flex-shrink-0" />
              <span className="line-clamp-1">{f}</span>
            </div>
          ))}
          {product.features.length > 2 && (
            <p className="text-xs text-gray-400 mt-1">+{product.features.length - 2} fitur lainnya</p>
          )}

          <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-400 mb-0.5">Mulai dari</p>
              <PriceDisplay product={product} />
            </div>

            <div className="flex items-center gap-2">
              {product.duration && (
                <div className="flex items-center gap-1 text-xs text-gray-400">
                  <Clock size={12} />
                  <span>{product.duration}</span>
                </div>
              )}
              <button
                onClick={handleAddToCart}
                className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:scale-95 transition"
              >
                <ShoppingCart size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};
