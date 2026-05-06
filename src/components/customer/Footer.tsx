import { Link } from 'react-router-dom';
import { Instagram, MessageCircle, Mail } from 'lucide-react';

export const Footer = () => (
  <footer className="bg-gray-900 dark:bg-gray-950 text-gray-300 mt-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">A</div>
            <span className="text-white font-bold text-xl">AIKSA Company</span>
          </div>
          <p className="text-sm leading-relaxed mb-5 text-gray-400">
            Smart Tech, Real Impact. Kami hadir dengan layanan teknologi, kreatif, dan akademik untuk mendorong pertumbuhan bisnis dan kebutuhan personal Anda.
          </p>
          <div className="flex gap-3">
            <a href="#" className="w-9 h-9 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition"><Instagram size={16} /></a>
            <a href="https://wa.me/6281234567890" className="w-9 h-9 bg-gray-800 hover:bg-green-600 rounded-lg flex items-center justify-center transition"><MessageCircle size={16} /></a>
            <a href="mailto:hello@aiksa.com" className="w-9 h-9 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition"><Mail size={16} /></a>
          </div>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Layanan</h4>
          <ul className="space-y-2 text-sm">
            {['Digital Hub', 'Creative Studio', 'Academic Support', 'Konsultasi IT'].map((s) => (
              <li key={s}><Link to="/layanan" className="hover:text-white transition">{s}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Perusahaan</h4>
          <ul className="space-y-2 text-sm">
            {[{ label: 'Tentang Kami', to: '/tentang' }, { label: 'Layanan', to: '/layanan' }, { label: 'Hubungi Kami', to: '/kontak' }].map((l) => (
              <li key={l.label}><Link to={l.to} className="hover:text-white transition">{l.label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-sm text-gray-500">
        <p>© {new Date().getFullYear()} AIKSA Company. All rights reserved.</p>
        <p>Made with ❤️ in Indonesia</p>
      </div>
    </div>
  </footer>
);
