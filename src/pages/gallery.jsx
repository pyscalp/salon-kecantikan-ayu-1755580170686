import React from 'react'
import { motion } from 'framer-motion'
import GalleryItem from '../components/galleryitem'

const Gallery = () => {
  const galleryImages = [
    { src: '/images/gallery1.svg', alt: 'Perawatan Wajah Profesional' },
    { src: '/images/gallery2.svg', alt: 'Potongan Rambut Modern' },
    { src: '/images/gallery3.svg', alt: 'Riasan Pesta Elegan' },
    { src: '/images/gallery4.svg', alt: 'Manicure & Pedicure Cantik' },
    { src: '/images/gallery5.svg', alt: 'Suasana Salon Nyaman' },
    { src: '/images/gallery6.svg', alt: 'Body Treatment Relaksasi' },
  ]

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
        Galeri Kecantikan Kami
      </motion.h1>

      <motion.p
        className="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-16"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Lihatlah hasil karya kami dan suasana nyaman di Salon Kecantikan Ayu.
        Setiap gambar menceritakan kisah tentang kecantikan dan kepuasan pelanggan.
      </motion.p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {galleryImages.map((image, index) => (
          <GalleryItem key={index} src={image.src} alt={image.alt} />
        ))}
      </div>

      <motion.div
        className="mt-16 text-center"
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.3 }}
      >
        <p className="text-xl text-gray-700 mb-6">
          Tertarik untuk melihat lebih banyak atau ingin merasakan langsung?
        </p>
        <Link to="/kontak" className="inline-block bg-primary-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary-700 transition-colors duration-300 shadow-lg">
          Kunjungi Kami
        </Link>
      </motion.div>
    </motion.div>
  )
}

export default Gallery