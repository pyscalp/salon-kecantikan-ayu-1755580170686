import React from 'react'
import { motion } from 'framer-motion'

const Button = ({ children, onClick, variant = 'primary', className = '' }) => {
  const baseClasses = "px-6 py-3 rounded-full font-semibold transition-all duration-300 ease-in-out transform hover:-translate-y-1 hover:shadow-lg"
  let variantClasses = ""

  switch (variant) {
    case 'primary':
      variantClasses = "bg-primary-600 text-white hover:bg-primary-700"
      break
    case 'secondary':
      variantClasses = "bg-secondary-500 text-white hover:bg-secondary-600"
      break
    case 'outline':
      variantClasses = "border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white"
      break
    default:
      variantClasses = "bg-primary-600 text-white hover:bg-primary-700"
  }

  return (
    <motion.button
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${className}`}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.button>
  )
}

export default Button