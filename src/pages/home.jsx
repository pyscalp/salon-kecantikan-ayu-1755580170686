import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Button from '../components/button'

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: "url('/images/hero-bg.svg')" }}>
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative z-10 text-white p-6 md:p-12">
          <motion.h1
            className="text-4xl md:text-6xl font-bold mb-4 leading-tight"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Selamat Datang di <span className="text-primary-300">Salon Kecantikan Ayu</span>
          </motion.h1>
          <motion.p
            className="text-lg md:text-2xl mb-8 max-w-2xl mx-auto"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Memancarkan Kecantikan Alami Anda dengan Sentuhan Profesional.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link to="/layanan">
              <Button variant="primary">Lihat Layanan Kami</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* About Us Snippet */}
      <section className="container mx-auto px-4 py-16 text-center">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-gray-800 mb-8"
          initial={{ y: -20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Tentang Salon Kecantikan Ayu
        </motion.h2>
        <motion.p
          className="text-lg text-gray-600 max-w-3xl mx-auto mb-10"
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Salon Kecantikan Ayu adalah destinasi utama Anda untuk perawatan kecantikan modern dan menyeluruh.
          Dengan teknisi berpengalaman dan produk berkualitas tinggi, kami berkomitmen untuk memberikan
          pengalaman relaksasi dan hasil yang memukau untuk wajah, rambut, dan tubuh Anda.
        </motion.p>
        <Link to="/tentang">
          <Button variant="outline">Pelajari Lebih Lanjut</Button>
        </Link>
      </section>

      {/* Featured Services */}
      <section className="bg-primary-50 py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-gray-800 mb-12"
            initial={{ y: -20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Layanan Unggulan Kami
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-lg shadow-md p-6 text-center"
            >
              <img src="/images/wajah.svg" alt="Perawatan Wajah" className="w-24 h-24 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Perawatan Wajah</h3>
              <p className="text-gray-600">Mencerahkan dan meremajakan kulit Anda dengan perawatan wajah terbaik.</p>
            </motion.div>
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-lg shadow-md p-6 text-center"
            >
              <img src="/images/rambut.svg" alt="Perawatan Rambut" className="w-24 h-24 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Perawatan Rambut</h3>
              <p className="text-gray-600">Transformasi rambut Anda dengan potongan, pewarnaan, dan perawatan profesional.</p>
            </motion.div>
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-white rounded-lg shadow-md p-6 text-center"
            >
              <img src="/images/body.svg" alt="Body Treatment" className="w-24 h-24 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Body Treatment</h3>
              <p className="text-gray-600">Manjakan diri Anda dengan pijat relaksasi dan perawatan tubuh yang menyegarkan.</p>
            </motion.div>
          </div>
          <div className="mt-12">
            <Link to="/layanan">
              <Button variant="secondary">Lihat Semua Layanan</Button>
            </Link>
          </div>
        </div>
      </section>
    </motion.div>
  )
}

export default Home