import React from 'react'
import { motion } from 'framer-motion'
import { Star, Heart, Check } from 'lucide-react'

const About = () => {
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
        Tentang Salon Kecantikan Ayu
      </motion.h1>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <img
            src="/images/about-us.svg"
            alt="Tentang Salon Ayu"
            className="rounded-lg shadow-xl w-full h-auto object-cover"
          />
        </motion.div>
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <h2 className="text-3xl font-semibold text-gray-800 mb-6">Kisah Kami</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Didirikan dengan semangat untuk memberdayakan kecantikan alami setiap individu, Salon Kecantikan Ayu telah menjadi mercusuar inovasi dan keunggulan dalam industri kecantikan. Sejak awal, kami berkomitmen untuk menciptakan ruang di mana klien dapat merasa nyaman, dimanjakan, dan percaya diri.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Kami percaya bahwa kecantikan sejati berasal dari dalam, dan tugas kami adalah membantu Anda memancarkannya ke luar. Setiap layanan yang kami tawarkan dirancang dengan cermat untuk memenuhi kebutuhan unik Anda, memastikan hasil yang tidak hanya indah tetapi juga sehat dan berkelanjutan.
          </p>
        </motion.div>
      </section>

      <section className="bg-secondary-50 rounded-lg p-8 shadow-inner mb-16">
        <motion.h2
          className="text-3xl font-semibold text-center text-secondary-700 mb-8"
          initial={{ y: -20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Visi & Misi Kami
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            className="bg-white p-6 rounded-lg shadow-md flex items-start space-x-4"
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Star size={32} className="text-accent-500 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Visi</h3>
              <p className="text-gray-600">
                Menjadi salon kecantikan terkemuka yang diakui atas inovasi, kualitas layanan, dan komitmen terhadap kepuasan pelanggan, serta menjadi inspirasi bagi kecantikan holistik.
              </p>
            </div>
          </motion.div>
          <motion.div
            className="bg-white p-6 rounded-lg shadow-md flex items-start space-x-4"
            initial={{ x: 30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Heart size={32} className="text-accent-500 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Misi</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                <li>Menyediakan layanan kecantikan lengkap dengan standar kualitas tertinggi.</li>
                <li>Menggunakan produk premium dan teknologi terkini.</li>
                <li>Membangun tim teknisi berpengalaman dan berdedikasi.</li>
                <li>Menciptakan lingkungan yang nyaman dan ramah bagi setiap klien.</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="text-center">
        <motion.h2
          className="text-3xl font-semibold text-gray-800 mb-8"
          initial={{ y: -20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Mengapa Memilih Kami?
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            className="bg-white p-6 rounded-lg shadow-md"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Check size={40} className="text-primary-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Teknisi Berpengalaman</h3>
            <p className="text-gray-600">Tim kami terdiri dari para ahli kecantikan yang terlatih dan bersertifikat.</p>
          </motion.div>
          <motion.div
            className="bg-white p-6 rounded-lg shadow-md"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Check size={40} className="text-primary-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Layanan Lengkap</h3>
            <p className="text-gray-600">Dari ujung rambut hingga ujung kaki, kami menyediakan semua kebutuhan kecantikan Anda.</p>
          </motion.div>
          <motion.div
            className="bg-white p-6 rounded-lg shadow-md"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Check size={40} className="text-primary-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Lingkungan Nyaman</h3>
            <p className="text-gray-600">Nikmati pengalaman relaksasi di suasana salon yang bersih dan menenangkan.</p>
          </motion.div>
        </div>
      </section>
    </motion.div>
  )
}

export default About