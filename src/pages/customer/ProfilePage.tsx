import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { User, Lock, Save, Eye, EyeOff } from 'lucide-react';
import { authApi } from '../../api/services';
import api from '../../api/axios';
import { useAuthStore } from '../../store/authStore';
import { Spinner } from '../../components/ui';
import toast from 'react-hot-toast';

export const ProfilePage = () => {
  const { user, fetchMe } = useAuthStore();
  const qc = useQueryClient();
  const [tab, setTab] = useState<'profile' | 'password'>('profile');
  const [saving, setSaving] = useState(false);

  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
  });

  const [passForm, setPassForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showPass, setShowPass] = useState(false);

  const handleProfileSave = async () => {
    if (!profileForm.name.trim()) { toast.error('Nama tidak boleh kosong.'); return; }
    setSaving(true);
    try {
      await authApi.updateProfile(profileForm);
      await fetchMe();
      toast.success('Profil berhasil diperbarui!');
    } catch {
      toast.error('Gagal memperbarui profil.');
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async () => {
    if (passForm.newPassword.length < 8) { toast.error('Password baru minimal 8 karakter.'); return; }
    if (passForm.newPassword !== passForm.confirmPassword) { toast.error('Konfirmasi password tidak cocok.'); return; }
    setSaving(true);
    try {
      await api.put('/auth/password', {
        currentPassword: passForm.currentPassword,
        newPassword: passForm.newPassword,
      });
      toast.success('Password berhasil diubah!');
      setPassForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Gagal mengubah password.');
    } finally {
      setSaving(false);
    }
  };

  if (!user) return <div className="flex justify-center py-20"><Spinner /></div>;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Pengaturan Profil</h1>

      {/* Avatar */}
      <div className="card p-6 mb-6 flex items-center gap-5">
        <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
          {user.name?.[0]?.toUpperCase()}
        </div>
        <div>
          <p className="font-semibold text-gray-900 text-lg">{user.name}</p>
          <p className="text-sm text-gray-500">{user.email}</p>
          <span className={`badge-status mt-1.5 inline-block ${user.role === 'ADMIN' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
            {user.role}
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl mb-6 w-fit">
        {[
          { key: 'profile', label: 'Data Diri', icon: User },
          { key: 'password', label: 'Password', icon: Lock },
        ].map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setTab(key as 'profile' | 'password')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
              tab === key ? 'bg-white text-blue-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Icon size={15} /> {label}
          </button>
        ))}
      </div>

      {/* Profile Tab */}
      {tab === 'profile' && (
        <div className="card p-6 space-y-4">
          <div>
            <label className="label">Nama Lengkap</label>
            <input
              value={profileForm.name}
              onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
              className="input-field"
              placeholder="Nama Anda"
            />
          </div>
          <div>
            <label className="label">Email</label>
            <input value={user.email} disabled className="input-field bg-gray-50 text-gray-400 cursor-not-allowed" />
            <p className="text-xs text-gray-400 mt-1">Email tidak dapat diubah.</p>
          </div>
          <div>
            <label className="label">No. WhatsApp</label>
            <input
              value={profileForm.phone}
              onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
              className="input-field"
              placeholder="08xxxxxxxxxx"
            />
          </div>
          <button onClick={handleProfileSave} disabled={saving} className="btn-primary w-full py-2.5">
            <Save size={16} /> {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
          </button>
        </div>
      )}

      {/* Password Tab */}
      {tab === 'password' && (
        <div className="card p-6 space-y-4">
          <div>
            <label className="label">Password Saat Ini</label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                value={passForm.currentPassword}
                onChange={(e) => setPassForm({ ...passForm, currentPassword: e.target.value })}
                className="input-field pr-10"
                placeholder="Password lama"
              />
              <button type="button" onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
          <div>
            <label className="label">Password Baru</label>
            <input
              type={showPass ? 'text' : 'password'}
              value={passForm.newPassword}
              onChange={(e) => setPassForm({ ...passForm, newPassword: e.target.value })}
              className="input-field"
              placeholder="Minimal 8 karakter"
            />
          </div>
          <div>
            <label className="label">Konfirmasi Password Baru</label>
            <input
              type={showPass ? 'text' : 'password'}
              value={passForm.confirmPassword}
              onChange={(e) => setPassForm({ ...passForm, confirmPassword: e.target.value })}
              className="input-field"
              placeholder="Ulangi password baru"
            />
            {passForm.confirmPassword && passForm.newPassword !== passForm.confirmPassword && (
              <p className="text-xs text-red-500 mt-1">Password tidak cocok.</p>
            )}
          </div>
          <button onClick={handlePasswordChange} disabled={saving} className="btn-primary w-full py-2.5">
            <Lock size={16} /> {saving ? 'Memproses...' : 'Ubah Password'}
          </button>
        </div>
      )}
    </div>
  );
};
