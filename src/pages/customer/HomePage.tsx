import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Palette, GraduationCap, Star, CheckCircle, MessageCircle } from 'lucide-react';

const services = [
  {
    icon: Zap,
    title: 'Digital Hub',
    desc: 'Website profesional, konsultasi IT, dan solusi teknologi digital untuk bisnis Anda.',
    color: 'bg-blue-50 text-blue-700',
    iconBg: 'bg-blue-100',
    href: '/layanan?category=DIGITAL_HUB',
  },
  {
    icon: Palette,
    title: 'Creative Studio',
    desc: 'Hampers kustom, cetak undangan premium, dan layanan kreatif berkesan.',
    color: 'bg-purple-50 text-purple-700',
    iconBg: 'bg-purple-100',
    href: '/layanan?category=CREATIVE_STUDIO',
  },
  {
    icon: GraduationCap,
    title: 'Academic Support',
    desc: 'Bantuan riset, pengetikan, dan dukungan akademik berkualitas tinggi.',
    color: 'bg-green-50 text-green-700',
    iconBg: 'bg-green-100',
    href: '/layanan?category=ACADEMIC_SUPPORT',
  },
];

const testimonials = [
  { name: 'Andi Pratama', role: 'CEO StartupKu', text: 'Website yang dibuat AIKSA sangat profesional dan pengerjaan cepat. Highly recommended!', rating: 5 },
  { name: 'Siti Rahayu', role: 'Mahasiswi S2', text: 'Terima kasih bantuan akademiknya, laporan saya jadi jauh lebih rapi dan terstruktur.', rating: 5 },
  { name: 'Budi Santoso', role: 'Event Organizer', text: 'Hampers dari AIKSA selalu jadi pilihan untuk event korporat kami. Kualitas top!', rating: 5 },
];

export const HomePage = () => (
  <div>
    {/* Hero */}
    <section className="bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-sm mb-8">
            <Star size={14} className="text-yellow-300" />
            <span>Dipercaya oleh 200+ klien di seluruh Indonesia</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Smart Tech,<br />
            <span className="text-blue-200">Real Impact.</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 mb-10 leading-relaxed max-w-2xl">
            AIKSA Company hadir sebagai mitra terpercaya untuk kebutuhan teknologi, kreatif, dan akademik Anda — dari website profesional hingga hampers kustom premium.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/layanan" className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-7 py-3.5 rounded-2xl hover:bg-blue-50 transition active:scale-95">
              Lihat Layanan <ArrowRight size={18} />
            </Link>
            <a href="https://wa.me/6281234567890" className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold px-7 py-3.5 rounded-2xl hover:bg-white/20 transition">
              <MessageCircle size={18} /> WhatsApp Kami
            </a>
          </div>
        </div>
      </div>
    </section>

    {/* Stats */}
    <section className="bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { val: '200+', label: 'Klien Puas' },
            { val: '3', label: 'Kategori Layanan' },
            { val: '98%', label: 'Kepuasan Klien' },
            { val: '2+', label: 'Tahun Berpengalaman' },
          ].map((s) => (
            <div key={s.label}>
              <p className="text-3xl font-bold text-blue-700 mb-1">{s.val}</p>
              <p className="text-sm text-gray-500">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Services */}
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Layanan Kami</h2>
        <p className="text-gray-500 max-w-xl mx-auto">Tiga pilar layanan unggulan AIKSA yang dirancang untuk memenuhi berbagai kebutuhan Anda.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map(({ icon: Icon, title, desc, iconBg, href }) => (
          <Link key={title} to={href} className="card p-8 hover:shadow-md hover:-translate-y-1 transition-all duration-200 group">
            <div className={`w-12 h-12 ${iconBg} rounded-2xl flex items-center justify-center mb-5`}>
              <Icon size={22} className="text-gray-700" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-blue-700 transition">{title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-5">{desc}</p>
            <span className="inline-flex items-center gap-1 text-sm font-medium text-blue-700">
              Lihat Layanan <ArrowRight size={15} />
            </span>
          </Link>
        ))}
      </div>
    </section>

    {/* Why AIKSA */}
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Mengapa Memilih AIKSA?</h2>
            <p className="text-gray-500 mb-8">Kami tidak hanya memberikan layanan — kami memberikan solusi yang benar-benar berdampak.</p>
            {[
              'Tim berpengalaman & profesional',
              'Harga transparan, tidak ada biaya tersembunyi',
              'Pengerjaan tepat waktu sesuai deadline',
              'Revisi hingga klien puas',
              'Dukungan purna jual responsif',
              'Pembayaran aman via Midtrans',
            ].map((f) => (
              <div key={f} className="flex items-center gap-3 mb-3">
                <CheckCircle size={18} className="text-blue-600 flex-shrink-0" />
                <span className="text-gray-700">{f}</span>
              </div>
            ))}
            <Link to="/layanan" className="btn-primary mt-6 inline-flex">
              Mulai Pesan <ArrowRight size={16} />
            </Link>
          </div>
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-10 text-white">
            <h3 className="text-2xl font-bold mb-6">Siap Memulai?</h3>
            <p className="text-blue-100 mb-6">Hubungi kami sekarang untuk konsultasi gratis dan dapatkan penawaran terbaik.</p>
            <a href="https://wa.me/6281234567890"
              className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-6 py-3 rounded-xl hover:bg-blue-50 transition">
              <MessageCircle size={18} /> Chat via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Kata Klien Kami</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <div key={t.name} className="card p-6">
            <div className="flex gap-0.5 mb-4">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-5 italic">"{t.text}"</p>
            <div>
              <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
              <p className="text-xs text-gray-400">{t.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);
