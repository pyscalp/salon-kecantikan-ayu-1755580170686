import React from 'react'
import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-primary-900 text-white py-10 mt-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* About Us */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-secondary-300">Salon Kecantikan Ayu</h3>
          <p className="text-sm text-primary-200">
            Salon kecantikan modern dengan layanan lengkap perawatan wajah, rambut, dan body treatment dengan teknisi berpengalaman.
            Kami hadir untuk memancarkan kecantikan alami Anda.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-secondary-300">Tautan Cepat</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="text-primary-200 hover:text-primary-50 transition-colors duration-200">Beranda</Link></li>
            <li><Link to="/tentang" className="text-primary-200 hover:text-primary-50 transition-colors duration-200">Tentang Kami</Link></li>
            <li><Link to="/layanan" className="text-primary-200 hover:text-primary-50 transition-colors duration-200">Layanan</Link></li>
            <li><Link to="/galeri" className="text-primary-200 hover:text-primary-50 transition-colors duration-200">Galeri</Link></li>
            <li><Link to="/kontak" className="text-primary-200 hover:text-primary-50 transition-colors duration-200">Kontak</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-secondary-300">Hubungi Kami</h3>
          <ul className="space-y-2 text-primary-200">
            <li className="flex items-center">
              <MapPin size={20} className="mr-2 text-accent-300" />
              Jl. Kecantikan No. 123, Kota Bahagia
            </li>
            <li className="flex items-center">
              <Phone size={20} className="mr-2 text-accent-300" />
              (021) 123-4567
            </li>
            <li className="flex items-center">
              <Mail size={20} className="mr-2 text-accent-300" />
              info@salonayu.com
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-700 mt-8 pt-6 text-center text-primary-300 text-sm">
        &copy; {new Date().getFullYear()} Salon Kecantikan Ayu. Hak Cipta Dilindungi.
      </div>
    </footer>
  )
}

export default Footer