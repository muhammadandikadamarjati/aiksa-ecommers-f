import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Pencil, Trash2, Search } from 'lucide-react';
import { productApi } from '../../api/services';
import { Product, ProductCategory } from '../../types';
import { Spinner, CategoryBadge, formatPrice, ConfirmModal } from '../../components/ui';
import toast from 'react-hot-toast';

const CATEGORIES: ProductCategory[] = ['DIGITAL_HUB', 'CREATIVE_STUDIO', 'ACADEMIC_SUPPORT'];
const CATEGORY_LABELS: Record<ProductCategory, string> = {
  DIGITAL_HUB: 'Digital Hub',
  CREATIVE_STUDIO: 'Creative Studio',
  ACADEMIC_SUPPORT: 'Academic Support',
};

const emptyForm = {
  name: '', description: '', price: '', minPrice: '', maxPrice: '',
  isPriceRange: false, category: 'DIGITAL_HUB' as ProductCategory,
  features: '', duration: '', image: null as File | null,
};

export const AdminProductsPage = () => {
  const qc = useQueryClient();
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState<'create' | 'edit' | null>(null);
  const [editTarget, setEditTarget] = useState<Product | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['adminProducts'],
    queryFn: productApi.adminGetAll,
  });

  const filtered = products.filter((p: Product) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const openCreate = () => { setForm(emptyForm); setEditTarget(null); setModal('create'); };
  const openEdit = (p: Product) => {
    setForm({
      name: p.name, description: p.description,
      price: String(p.price), minPrice: String(p.minPrice || ''),
      maxPrice: String(p.maxPrice || ''), isPriceRange: p.isPriceRange,
      category: p.category, features: p.features.join('\n'), duration: p.duration || '',
      image: null,
    });
    setEditTarget(p);
    setModal('edit');
  };

  const handleSubmit = async () => {
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append('name', form.name);
      fd.append('description', form.description);
      fd.append('price', form.price);
      fd.append('category', form.category);
      fd.append('isPriceRange', String(form.isPriceRange));
      if (form.isPriceRange) { fd.append('minPrice', form.minPrice); fd.append('maxPrice', form.maxPrice); }
      fd.append('features', JSON.stringify(form.features.split('\n').filter(Boolean)));
      if (form.duration) fd.append('duration', form.duration);
      if (form.image) fd.append('image', form.image);

      if (modal === 'edit' && editTarget) {
        await productApi.update(editTarget.id, fd);
        toast.success('Produk berhasil diperbarui!');
      } else {
        await productApi.create(fd);
        toast.success('Produk berhasil ditambahkan!');
      }
      qc.invalidateQueries({ queryKey: ['adminProducts'] });
      setModal(null);
    } catch {
      toast.error('Gagal menyimpan produk.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await productApi.delete(deleteId);
      toast.success('Produk dihapus.');
      qc.invalidateQueries({ queryKey: ['adminProducts'] });
    } catch {
      toast.error('Gagal menghapus.');
    } finally {
      setDeleteId(null);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manajemen Produk</h1>
          <p className="text-gray-500 text-sm">{products.length} layanan terdaftar</p>
        </div>
        <button onClick={openCreate} className="btn-primary">
          <Plus size={18} /> Tambah Produk
        </button>
      </div>

      <div className="relative mb-5 max-w-xs">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari produk..." className="input-field pl-9 text-sm" />
      </div>

      {isLoading ? <div className="flex justify-center py-20"><Spinner /></div> : (
        <div className="card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-50 text-xs text-gray-400 uppercase tracking-wide">
                <th className="text-left px-6 py-3 font-medium">Produk</th>
                <th className="text-left px-6 py-3 font-medium">Kategori</th>
                <th className="text-left px-6 py-3 font-medium">Harga</th>
                <th className="text-left px-6 py-3 font-medium">Status</th>
                <th className="text-left px-6 py-3 font-medium">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p: Product) => (
                <tr key={p.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-50 overflow-hidden flex-shrink-0">
                        {p.image ? <img src={p.image} alt="" className="w-full h-full object-cover" />
                          : <div className="w-full h-full flex items-center justify-center text-blue-300 font-bold text-sm">A</div>}
                      </div>
                      <div>
                        <p className="font-medium text-sm text-gray-900 line-clamp-1">{p.name}</p>
                        {p.duration && <p className="text-xs text-gray-400">{p.duration}</p>}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4"><CategoryBadge category={p.category} /></td>
                  <td className="px-6 py-4 text-sm font-medium">{formatPrice(p.minPrice || p.price)}</td>
                  <td className="px-6 py-4">
                    <span className={`badge-status ${p.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {p.isActive ? 'Aktif' : 'Nonaktif'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(p)} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition">
                        <Pencil size={15} />
                      </button>
                      <button onClick={() => setDeleteId(p.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Product Form Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6 overflow-y-auto">
          <div className="card w-full max-w-lg p-6 my-auto">
            <h2 className="text-lg font-semibold mb-5">{modal === 'edit' ? 'Edit Produk' : 'Tambah Produk'}</h2>
            <div className="space-y-4">
              <div>
                <label className="label">Nama Layanan</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="input-field" placeholder="Nama layanan" />
              </div>
              <div>
                <label className="label">Deskripsi</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={3} className="input-field resize-none" placeholder="Deskripsi layanan" />
              </div>
              <div>
                <label className="label">Kategori</label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as ProductCategory })}
                  className="input-field">
                  {CATEGORIES.map((c) => <option key={c} value={c}>{CATEGORY_LABELS[c]}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Harga (Rp)</label>
                <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })}
                  className="input-field" placeholder="0" />
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="isPriceRange" checked={form.isPriceRange}
                  onChange={(e) => setForm({ ...form, isPriceRange: e.target.checked })} />
                <label htmlFor="isPriceRange" className="text-sm text-gray-600">Range harga</label>
              </div>
              {form.isPriceRange && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="label text-xs">Harga Min</label>
                    <input type="number" value={form.minPrice} onChange={(e) => setForm({ ...form, minPrice: e.target.value })}
                      className="input-field" />
                  </div>
                  <div>
                    <label className="label text-xs">Harga Max</label>
                    <input type="number" value={form.maxPrice} onChange={(e) => setForm({ ...form, maxPrice: e.target.value })}
                      className="input-field" />
                  </div>
                </div>
              )}
              <div>
                <label className="label">Fitur (satu per baris)</label>
                <textarea value={form.features} onChange={(e) => setForm({ ...form, features: e.target.value })}
                  rows={4} className="input-field resize-none text-sm" placeholder="Desain Custom&#10;Revisi 3x&#10;..." />
              </div>
              <div>
                <label className="label">Durasi Pengerjaan</label>
                <input value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })}
                  className="input-field" placeholder="3-5 hari kerja" />
              </div>
              <div>
                <label className="label">Gambar</label>
                <input type="file" accept="image/*" onChange={(e) => setForm({ ...form, image: e.target.files?.[0] || null })}
                  className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-50 file:text-blue-700 file:text-sm file:font-medium" />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setModal(null)} className="btn-secondary flex-1">Batal</button>
              <button onClick={handleSubmit} disabled={saving} className="btn-primary flex-1">
                {saving ? 'Menyimpan...' : 'Simpan'}
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmModal
        open={!!deleteId}
        title="Hapus Produk?"
        desc="Produk akan dinonaktifkan dan tidak tampil di katalog."
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
        danger
      />
    </div>
  );
};
