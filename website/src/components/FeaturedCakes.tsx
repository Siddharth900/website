'use client'

import { motion } from 'framer-motion'
import { ShoppingCart, Star, Heart } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { useState } from 'react'

const featuredCakes = [
  {
    id: '1',
    name: 'Chocolate Dream Cake',
    price: 45.99,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    rating: 4.9,
    reviews: 128,
    description: 'Rich chocolate layers with creamy frosting',
    category: 'Chocolate',
    sizes: ['6"', '8"', '10"', '12"'],
    flavors: ['Chocolate', 'Vanilla', 'Strawberry']
  },
  {
    id: '2',
    name: 'Vanilla Celebration',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    rating: 4.8,
    reviews: 95,
    description: 'Classic vanilla with buttercream frosting',
    category: 'Vanilla',
    sizes: ['6"', '8"', '10"', '12"'],
    flavors: ['Vanilla', 'Chocolate', 'Lemon']
  },
  {
    id: '3',
    name: 'Red Velvet Delight',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    rating: 4.9,
    reviews: 156,
    description: 'Southern classic with cream cheese frosting',
    category: 'Red Velvet',
    sizes: ['6"', '8"', '10"', '12"'],
    flavors: ['Red Velvet', 'Chocolate', 'Vanilla']
  },
  {
    id: '4',
    name: 'Strawberry Bliss',
    price: 42.99,
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    rating: 4.7,
    reviews: 87,
    description: 'Fresh strawberries with whipped cream',
    category: 'Fruit',
    sizes: ['6"', '8"', '10"', '12"'],
    flavors: ['Strawberry', 'Vanilla', 'Chocolate']
  }
]

export default function FeaturedCakes() {
  const addToCart = useCartStore((state) => state.addItem)
  const [selectedCake, setSelectedCake] = useState<string | null>(null)
  const [selectedSize, setSelectedSize] = useState('8"')
  const [selectedFlavor, setSelectedFlavor] = useState('')

  const handleAddToCart = (cake: typeof featuredCakes[0]) => {
    addToCart({
      id: `${cake.id}-${selectedSize}-${selectedFlavor}`,
      name: cake.name,
      price: cake.price,
      quantity: 1,
      image: cake.image,
      size: selectedSize,
      flavor: selectedFlavor
    })
  }

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            Featured Cakes
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our most popular cakes, handcrafted with love and the finest ingredients
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredCakes.map((cake, index) => (
            <motion.div
              key={cake.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card group"
            >
              <div className="relative overflow-hidden rounded-t-xl">
                <img
                  src={cake.image}
                  alt={cake.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <button className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors duration-200">
                  <Heart className="w-5 h-5 text-gray-600 hover:text-red-500" />
                </button>
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                  <span className="text-sm font-semibold text-gray-900">${cake.price}</span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-semibold text-gray-900">{cake.name}</h3>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="text-sm text-gray-600">{cake.rating}</span>
                    <span className="text-sm text-gray-400">({cake.reviews})</span>
                  </div>
                </div>

                <p className="text-gray-600 mb-4">{cake.description}</p>

                <div className="space-y-3 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Size</label>
                    <select
                      value={selectedSize}
                      onChange={(e) => setSelectedSize(e.target.value)}
                      className="input-field text-sm"
                    >
                      {cake.sizes.map((size) => (
                        <option key={size} value={size}>{size}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Flavor</label>
                    <select
                      value={selectedFlavor}
                      onChange={(e) => setSelectedFlavor(e.target.value)}
                      className="input-field text-sm"
                    >
                      <option value="">Select flavor</option>
                      {cake.flavors.map((flavor) => (
                        <option key={flavor} value={flavor}>{flavor}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  onClick={() => handleAddToCart(cake)}
                  disabled={!selectedFlavor}
                  className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a href="/cakes" className="btn-outline inline-flex items-center">
            View All Cakes
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  )
}