import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import { productApi } from '../../api/services';
import { ProductCard } from '../../components/customer/ProductCard';
import { Spinner, EmptyState } from '../../components/ui';
import { ProductCategory } from '../../types';

const categories: { value: ProductCategory | ''; label: string }[] = [
  { value: '', label: 'Semua Layanan' },
  { value: 'DIGITAL_HUB', label: 'Digital Hub' },
  { value: 'CREATIVE_STUDIO', label: 'Creative Studio' },
  { value: 'ACADEMIC_SUPPORT', label: 'Academic Support' },
];

export const LayananPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const category = (searchParams.get('category') || '') as ProductCategory | '';

  const { data, isLoading } = useQuery({
    queryKey: ['products', category, search],
    queryFn: () => productApi.getAll({ category: category || undefined, search: search || undefined }),
  });

  const setCategory = (val: ProductCategory | '') => {
    const params = new URLSearchParams(searchParams);
    if (val) params.set('category', val);
    else params.delete('category');
    setSearchParams(params);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Layanan AIKSA</h1>
        <p className="text-gray-500">Temukan solusi terbaik untuk kebutuhan teknologi, kreatif, dan akademik Anda.</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari layanan..."
            className="input-field pl-10"
          />
        </div>

        {/* Category tabs */}
        <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-xl">
          <SlidersHorizontal size={14} className="text-gray-400 ml-2" />
          {categories.map(({ value, label }) => (
            <button
              key={label}
              onClick={() => setCategory(value)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition whitespace-nowrap ${
                category === value
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {isLoading ? (
        <div className="flex justify-center py-20"><Spinner size="lg" /></div>
      ) : data?.products?.length === 0 ? (
        <EmptyState
          icon="📦"
          title="Belum ada layanan"
          desc="Layanan untuk kategori ini sedang dalam persiapan."
        />
      ) : (
        <>
          <p className="text-sm text-gray-400 mb-6">{data?.products?.length} layanan ditemukan</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {data?.products?.map((product: any) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};
