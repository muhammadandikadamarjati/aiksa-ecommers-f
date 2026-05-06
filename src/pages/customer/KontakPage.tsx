import { useState } from 'react';
import { MapPin, Phone, Mail, MessageCircle, Clock, Send } from 'lucide-react';
import toast from 'react-hot-toast';

const contactInfo = [
  { icon: Phone, label: 'WhatsApp', val: '+62 812-xxxx-xxxx', href: 'https://wa.me/6281234567890', color: 'bg-green-50 text-green-700' },
  { icon: Mail, label: 'Email', val: 'hello@aiksa.com', href: 'mailto:hello@aiksa.com', color: 'bg-blue-50 text-blue-700' },
  { icon: MapPin, label: 'Lokasi', val: 'Indonesia', href: '#', color: 'bg-red-50 text-red-600' },
  { icon: Clock, label: 'Jam Operasional', val: 'Senin–Sabtu, 08.00–21.00', href: '#', color: 'bg-orange-50 text-orange-600' },
];

export const KontakPage = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    // Simulate send — in production, POST to /api/contact
    await new Promise((r) => setTimeout(r, 1200));
    toast.success('Pesan berhasil dikirim! Kami akan segera menghubungi Anda.');
    setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    setSending(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="text-center mb-14">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Hubungi Kami</h1>
        <p className="text-gray-500 max-w-xl mx-auto">
          Ada pertanyaan, ide, atau ingin berdiskusi tentang kebutuhan Anda? Kami siap membantu!
        </p>
      </div>

      <div className="grid md:grid-cols-5 gap-10">
        {/* Contact Info */}
        <div className="md:col-span-2 space-y-4">
          {contactInfo.map(({ icon: Icon, label, val, href, color }) => (
            <a key={label} href={href}
              className="card p-5 flex items-center gap-4 hover:shadow-sm hover:border-blue-100 transition">
              <div className={`w-11 h-11 ${color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                <Icon size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium">{label}</p>
                <p className="text-sm font-medium text-gray-800 mt-0.5">{val}</p>
              </div>
            </a>
          ))}

          {/* WhatsApp quick */}
          <div className="card p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-green-100">
            <p className="font-semibold text-gray-900 mb-2">Respon Cepat via WhatsApp</p>
            <p className="text-sm text-gray-500 mb-4">Rata-rata kami membalas dalam &lt; 30 menit di jam kerja.</p>
            <a href="https://wa.me/6281234567890?text=Halo AIKSA, saya ingin bertanya tentang layanan Anda."
              target="_blank" rel="noreferrer"
              className="btn-primary w-full py-2.5 justify-center">
              <MessageCircle size={17} /> Chat Sekarang
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="md:col-span-3 card p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Kirim Pesan</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Nama Lengkap</label>
                <input value={form.name} onChange={(e) => set('name', e.target.value)}
                  className="input-field" placeholder="Nama Anda" required />
              </div>
              <div>
                <label className="label">No. WhatsApp</label>
                <input value={form.phone} onChange={(e) => set('phone', e.target.value)}
                  className="input-field" placeholder="08xxxxxxxxxx" />
              </div>
            </div>
            <div>
              <label className="label">Email</label>
              <input type="email" value={form.email} onChange={(e) => set('email', e.target.value)}
                className="input-field" placeholder="email@Anda.com" required />
            </div>
            <div>
              <label className="label">Subjek</label>
              <select value={form.subject} onChange={(e) => set('subject', e.target.value)}
                className="input-field" required>
                <option value="">Pilih subjek...</option>
                <option>Konsultasi Digital Hub</option>
                <option>Pemesanan Creative Studio</option>
                <option>Bantuan Academic Support</option>
                <option>Kerjasama & Kemitraan</option>
                <option>Komplain / Saran</option>
                <option>Lainnya</option>
              </select>
            </div>
            <div>
              <label className="label">Pesan</label>
              <textarea value={form.message} onChange={(e) => set('message', e.target.value)}
                rows={5} className="input-field resize-none"
                placeholder="Ceritakan kebutuhan atau pertanyaan Anda..." required />
            </div>
            <button type="submit" disabled={sending} className="btn-primary w-full py-3">
              <Send size={16} /> {sending ? 'Mengirim...' : 'Kirim Pesan'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
