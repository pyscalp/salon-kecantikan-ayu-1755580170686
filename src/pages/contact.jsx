import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'
import Button from '../components/button'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // In a real application, you would send this data to a backend
    console.log('Form submitted:', formData)
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.')
    setFormData({ name: '', email: '', message: '' }) // Clear form
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto px-4 py-16"
    >
      <motion.h1
        className="text-4xl md:text-5xl font-bold text-center text-primary-700 mb-12"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        Hubungi Kami
      </motion.h1>

      <motion.p
        className="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-16"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Kami senang mendengar dari Anda! Jangan ragu untuk menghubungi kami melalui formulir di bawah,
        atau melalui informasi kontak yang tersedia.
      </motion.p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <motion.div
          className="bg-white p-8 rounded-lg shadow-xl"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <h2 className="text-3xl font-semibold text-gray-800 mb-6">Kirim Pesan</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">Nama Lengkap</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary-400"
                placeholder="Nama Anda"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary-400"
                placeholder="email@contoh.com"
                required
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-gray-700 text-sm font-bold mb-2">Pesan Anda</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="6"
                className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary-400"
                placeholder="Tulis pesan Anda di sini..."
                required
              ></textarea>
            </div>
            <Button type="submit" variant="primary" className="w-full">Kirim Pesan</Button>
          </form>
        </motion.div>

        {/* Contact Info & Map */}
        <motion.div
          className="bg-white p-8 rounded-lg shadow-xl flex flex-col justify-between"
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <div>
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">Informasi Kontak</h2>
            <ul className="space-y-6 text-gray-700 text-lg">
              <li className="flex items-center">
                <MapPin size={28} className="text-accent-500 mr-4 flex-shrink-0" />
                <div>
                  <span className="font-semibold">Alamat:</span><br />
                  Jl. Kecantikan No. 123, Blok A-5, Kota Bahagia, 12345
                </div>
              </li>
              <li className="flex items-center">
                <Phone size={28} className="text-accent-500 mr-4 flex-shrink-0" />
                <div>
                  <span className="font-semibold">Telepon:</span><br />
                  (021) 123-4567
                </div>
              </li>
              <li className="flex items-center">
                <Mail size={28} className="text-accent-500 mr-4 flex-shrink-0" />
                <div>
                  <span className="font-semibold">Email:</span><br />
                  info@salonayu.com
                </div>
              </li>
              <li className="flex items-center">
                <Clock size={28} className="text-accent-500 mr-4 flex-shrink-0" />
                <div>
                  <span className="font-semibold">Jam Operasional:</span><br />
                  Senin - Sabtu: 09:00 - 20:00 WIB<br />
                  Minggu: Tutup
                </div>
              </li>
            </ul>
          </div>
          <div className="mt-8">
            <h2 className="text-3xl font-semibold text-gray-800 mb-4">Lokasi Kami</h2>
            <div className="w-full h-64 bg-gray-200 rounded-lg overflow-hidden shadow-inner flex items-center justify-center text-gray-500">
              {/* Placeholder for Google Maps iframe */}
              <p>Peta Lokasi Akan Tampil di Sini</p>
              {/* <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.3023400000003!2d106.8188123147699!3d-6.20876399550478!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e9a9b9b9b9%3A0x2e69f3e9a9b9b9b9!2sJl.%20Kecantikan%20No.%20123!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Salon Kecantikan Ayu"
              ></iframe> */}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default Contact