import { Link } from 'react-router-dom';
import { Zap, Palette, GraduationCap, Target, Heart, Award, ArrowRight } from 'lucide-react';

const values = [
  { icon: Target, title: 'Berorientasi Hasil', desc: 'Setiap proyek kami kerjakan dengan target kualitas dan ketepatan waktu yang jelas.' },
  { icon: Heart, title: 'Pelayanan Tulus', desc: 'Kami percaya hubungan jangka panjang dengan klien dibangun dari kepercayaan dan kejujuran.' },
  { icon: Award, title: 'Standar Profesional', desc: 'Kualitas kerja kami selalu mengikuti standar industri terkini di setiap layanan yang kami tawarkan.' },
];

const team = [
  { name: 'AIKSA Founder', role: 'CEO & Co-Founder', bg: 'from-blue-400 to-indigo-500' },
  { name: 'Tech Lead', role: 'Head of Digital Hub', bg: 'from-indigo-400 to-purple-500' },
  { name: 'Creative Head', role: 'Head of Creative Studio', bg: 'from-purple-400 to-pink-500' },
  { name: 'Academic Lead', role: 'Head of Academic Support', bg: 'from-green-400 to-teal-500' },
];

export const TentangPage = () => (
  <div>
    {/* Hero */}
    <section className="bg-gradient-to-br from-gray-900 to-blue-950 text-white py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-blue-300 font-medium text-sm uppercase tracking-wider mb-4">Tentang Kami</p>
        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
          Kami Hadir untuk Wujudkan<br />Impian Digital Anda
        </h1>
        <p className="text-gray-300 text-lg leading-relaxed max-w-2xl mx-auto">
          AIKSA Company adalah perusahaan jasa berbasis teknologi yang lahir dari semangat untuk memberikan dampak nyata bagi individu, mahasiswa, dan pelaku bisnis di Indonesia.
        </p>
      </div>
    </section>

    {/* Vision Mission */}
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
      <div className="grid md:grid-cols-2 gap-10">
        <div className="card p-8">
          <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mb-5">
            <Target size={22} className="text-blue-700" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Visi</h2>
          <p className="text-gray-500 leading-relaxed">
            Menjadi ekosistem layanan digital, kreatif, dan akademik paling terpercaya di Indonesia yang mendorong pertumbuhan nyata bagi setiap klien yang kami layani.
          </p>
        </div>
        <div className="card p-8">
          <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center mb-5">
            <Heart size={22} className="text-green-700" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Misi</h2>
          <ul className="space-y-3 text-gray-500 text-sm">
            {[
              'Menyediakan solusi teknologi digital yang terjangkau dan berkualitas tinggi',
              'Menghadirkan produk kreatif yang berkesan dan bernilai tinggi',
              'Mendukung perjalanan akademik mahasiswa dengan layanan profesional',
              'Membangun hubungan jangka panjang berbasis kepercayaan dengan klien',
            ].map((m) => (
              <li key={m} className="flex gap-2">
                <span className="text-blue-500 mt-0.5">→</span>
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    {/* Services Overview */}
    <section className="bg-gray-50 py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">3 Pilar Layanan AIKSA</h2>
          <p className="text-gray-500 max-w-xl mx-auto">Setiap pilar dirancang untuk memenuhi kebutuhan yang berbeda, namun dijalankan dengan standar yang sama.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: Zap, title: 'Digital Hub', color: 'bg-blue-50', iconColor: 'text-blue-700',
              items: ['Website & Landing Page', 'Konsultasi IT', 'Pembuatan Aplikasi', 'Social Media Management'],
            },
            {
              icon: Palette, title: 'Creative Studio', color: 'bg-purple-50', iconColor: 'text-purple-700',
              items: ['Hampers & Parcel Kustom', 'Cetak Undangan Premium', 'Desain Grafis', 'Cetak Foto & Frame'],
            },
            {
              icon: GraduationCap, title: 'Academic Support', color: 'bg-green-50', iconColor: 'text-green-700',
              items: ['Asistensi Riset', 'Pengetikan Dokumen', 'Proofreading', 'Pembuatan Presentasi'],
            },
          ].map(({ icon: Icon, title, color, iconColor, items }) => (
            <div key={title} className={`${color} rounded-3xl p-8`}>
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-5 shadow-sm">
                <Icon size={22} className={iconColor} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{title}</h3>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item} className="text-sm text-gray-600 flex gap-2">
                    <span className="text-gray-400">•</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
      <div className="text-center mb-14">
        <h2 className="text-3xl font-bold text-gray-900 mb-3">Nilai yang Kami Pegang</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {values.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="card p-7 text-center">
            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
              <Icon size={24} className="text-blue-700" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Team */}
    <section className="bg-gray-50 py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Tim AIKSA</h2>
          <p className="text-gray-500">Orang-orang berdedikasi di balik setiap layanan kami.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {team.map(({ name, role, bg }) => (
            <div key={name} className="card p-6 text-center">
              <div className={`w-16 h-16 bg-gradient-to-br ${bg} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                <span className="text-white text-2xl font-bold">{name[0]}</span>
              </div>
              <p className="font-semibold text-gray-900 text-sm">{name}</p>
              <p className="text-xs text-gray-500 mt-1">{role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-20 text-center">
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Siap Bekerja Sama?</h2>
      <p className="text-gray-500 mb-8">Hubungi kami sekarang dan mulai perjalanan kolaborasi yang bermakna bersama AIKSA.</p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Link to="/layanan" className="btn-primary px-8 py-3">
          Lihat Layanan <ArrowRight size={16} />
        </Link>
        <a href="https://wa.me/6281234567890" className="btn-secondary px-8 py-3">
          WhatsApp Kami
        </a>
      </div>
    </section>
  </div>
);
