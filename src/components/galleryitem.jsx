import React from 'react'
import { motion } from 'framer-motion'

const GalleryItem = ({ src, alt }) => {
  return (
    <motion.div
      className="relative overflow-hidden rounded-lg shadow-lg group cursor-pointer"
      whileHover={{ scale: 1.05 }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-primary-600 bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <p className="text-white text-lg font-semibold">{alt}</p>
      </div>
    </motion.div>
  )
}

export default GalleryItem