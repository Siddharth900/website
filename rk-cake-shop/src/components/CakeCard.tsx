'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Star, ShoppingCart, Palette } from 'lucide-react'

interface Cake {
  id: number
  name: string
  description: string
  price: number
  image: string
  category: string
  rating: number
  reviews: number
  isFavorite: boolean
}

interface CakeCardProps {
  cake: Cake
  onCustomize: (cake: Cake) => void
}

export default function CakeCard({ cake, onCustomize }: CakeCardProps) {
  const [isFavorite, setIsFavorite] = useState(cake.isFavorite)
  const [isHovered, setIsHovered] = useState(false)

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsFavorite(!isFavorite)
  }

  const handleCustomize = () => {
    onCustomize(cake)
  }

  return (
    <motion.div
      className="cake-card overflow-hidden group"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      {/* Image Container */}
      <div className="relative h-64 bg-gradient-to-br from-pink-100 to-purple-100 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-2">🎂</div>
            <p className="text-sm text-gray-600">{cake.name}</p>
          </div>
        </div>
        
        {/* Favorite Button */}
        <motion.button
          className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-lg"
          onClick={handleFavorite}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <Heart
            className={`w-5 h-5 transition-colors ${
              isFavorite ? 'text-pink-500 fill-pink-500' : 'text-gray-600'
            }`}
          />
        </motion.button>

        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-purple-600 text-white text-xs font-medium rounded-full">
            {cake.category}
          </span>
        </div>

        {/* Overlay on Hover */}
        <motion.div
          className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
        >
          <div className="flex space-x-2">
            <motion.button
              className="btn-primary text-sm px-4 py-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ShoppingCart className="w-4 h-4 mr-1" />
              Add to Cart
            </motion.button>
            <motion.button
              className="bg-white text-purple-600 px-4 py-2 rounded-full font-semibold text-sm hover:bg-purple-600 hover:text-white transition-all duration-300 flex items-center"
              onClick={handleCustomize}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Palette className="w-4 h-4 mr-1" />
              Customize
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-xl font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
            {cake.name}
          </h3>
        </div>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {cake.description}
        </p>

        {/* Rating */}
        <div className="flex items-center mb-4">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(cake.rating)
                    ? 'text-yellow-400 fill-yellow-400'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600 ml-2">
            {cake.rating} ({cake.reviews} reviews)
          </span>
        </div>

        {/* Price and Actions */}
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-purple-600">
            ${cake.price}
          </div>
          
          <div className="flex space-x-2">
            <motion.button
              className="btn-primary text-sm px-4 py-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ShoppingCart className="w-4 h-4 mr-1" />
              Add
            </motion.button>
            <motion.button
              className="btn-secondary text-sm px-4 py-2"
              onClick={handleCustomize}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Palette className="w-4 h-4 mr-1" />
              Customize
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}