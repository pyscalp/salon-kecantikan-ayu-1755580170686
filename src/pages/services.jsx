import React from 'react'
import { motion } from 'framer-motion'
import ServiceCard from '../components/servicecard'
import { User, Globe, Home, Star, Heart, Check, X, Menu, Search, ShoppingCart, Package, Truck, CreditCard, Users, Building, Camera, Image, Play, Pause, Download, Upload, Edit, Trash, Plus, Minus, ArrowRight, ArrowLeft, ArrowUp, ArrowDown, ChevronRight, ChevronLeft, ChevronUp, ChevronDown, Mail, Phone, MapPin, Clock } from 'lucide-react'

const Services = () => {
  const services = [
    {
      icon: User, // Using User as a generic beauty icon
      title: 'Perawatan Wajah',
      description: 'Mulai dari facial detoksifikasi, perawatan anti-aging, hingga pencerahan kulit. Kami menggunakan produk premium untuk kulit sehat bercahaya.'
    },
    {
      icon: Home, // Using Home as a generic beauty icon
      title: 'Perawatan Rambut',
      description: 'Potongan rambut trendi, pewarnaan profesional, creambath, hair spa, hingga keratin treatment untuk rambut sehat dan berkilau.'
    },
    {
      icon: Heart, // Using Heart for body treatment
      title: 'Body Treatment',
      description: 'Manjakan diri Anda dengan pijat relaksasi, lulur, body mask, hingga spa lengkap untuk menyegarkan tubuh dan pikiran.'
    },
    {
      icon: Star, // Using Star for makeup
      title: 'Make Up & Rias',
      description: 'Layanan make up untuk berbagai acara, mulai dari natural look hingga riasan pesta. Percayakan penampilan Anda pada kami.'
    },
    {
      icon: Check, // Using Check for nail care
      title: 'Perawatan Kuku',
      description: 'Manicure, pedicure, gel polish, hingga nail art yang cantik dan tahan lama. Kuku Anda akan terlihat sempurna.'
    },
    {
      icon: Clock, // Using Clock for waxing
      title: 'Waxing & Hair Removal',
      description: 'Layanan waxing profesional untuk kulit halus bebas bulu. Aman dan nyaman untuk semua jenis kulit.'
    },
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
        Layanan Kami
      </motion.h1>

      <motion.p
        className="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-16"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Salon Kecantikan Ayu menawarkan berbagai layanan lengkap untuk memanjakan dan mempercantik diri Anda.
        Dengan teknisi berpengalaman dan produk berkualitas, kami siap memberikan hasil terbaik.
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <ServiceCard
            key={index}
            icon={service.icon}
            title={service.title}
            description={service.description}
          />
        ))}
      </div>

      <motion.div
        className="mt-16 text-center bg-secondary-50 p-8 rounded-lg shadow-md"
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.3 }}
      >
        <h2 className="text-3xl font-bold text-secondary-700 mb-4">Siap untuk Transformasi?</h2>
        <p className="text-gray-700 text-lg mb-6">
          Jadwalkan janji temu Anda sekarang dan rasakan pengalaman kecantikan yang tak terlupakan di Salon Kecantikan Ayu.
        </p>
        <Link to="/kontak" className="inline-block bg-accent-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-accent-700 transition-colors duration-300 shadow-lg">
          Hubungi Kami
        </Link>
      </motion.div>
    </motion.div>
  )
}

export default Services