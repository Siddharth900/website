'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ShoppingCart, Heart, Star, Truck, Clock, Shield } from 'lucide-react'
import Header from '@/components/Header'
import CakeCard from '@/components/CakeCard'
import CustomizationModal from '@/components/CustomizationModal'
import Footer from '@/components/Footer'

const featuredCakes = [
  {
    id: 1,
    name: 'Chocolate Dream',
    description: 'Rich chocolate cake with dark chocolate ganache',
    price: 45.99,
    image: '/api/placeholder/400/300',
    category: 'Chocolate',
    rating: 4.8,
    reviews: 127,
    isFavorite: false
  },
  {
    id: 2,
    name: 'Vanilla Delight',
    description: 'Classic vanilla cake with buttercream frosting',
    price: 38.99,
    image: '/api/placeholder/400/300',
    category: 'Vanilla',
    rating: 4.6,
    reviews: 89,
    isFavorite: false
  },
  {
    id: 3,
    name: 'Strawberry Bliss',
    description: 'Fresh strawberry cake with cream cheese frosting',
    price: 42.99,
    image: '/api/placeholder/400/300',
    category: 'Fruit',
    rating: 4.9,
    reviews: 156,
    isFavorite: false
  },
  {
    id: 4,
    name: 'Red Velvet Supreme',
    description: 'Southern classic with cream cheese frosting',
    price: 48.99,
    image: '/api/placeholder/400/300',
    category: 'Specialty',
    rating: 4.7,
    reviews: 203,
    isFavorite: false
  },
  {
    id: 5,
    name: 'Carrot Cake',
    description: 'Spiced carrot cake with walnuts and cream cheese',
    price: 41.99,
    image: '/api/placeholder/400/300',
    category: 'Specialty',
    rating: 4.5,
    reviews: 78,
    isFavorite: false
  },
  {
    id: 6,
    name: 'Lemon Zest',
    description: 'Tangy lemon cake with citrus glaze',
    price: 39.99,
    image: '/api/placeholder/400/300',
    category: 'Citrus',
    rating: 4.4,
    reviews: 92,
    isFavorite: false
  }
]

const features = [
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Fresh cakes delivered to your doorstep within 2 hours'
  },
  {
    icon: Clock,
    title: 'Same Day Orders',
    description: 'Order by 2 PM for same-day delivery'
  },
  {
    icon: Shield,
    title: 'Quality Guarantee',
    description: '100% satisfaction guarantee on all our cakes'
  }
]

export default function Home() {
  const [selectedCake, setSelectedCake] = useState(null)
  const [isCustomizationOpen, setIsCustomizationOpen] = useState(false)

  const handleCustomize = (cake) => {
    setSelectedCake(cake)
    setIsCustomizationOpen(true)
  }

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-pink-100 via-purple-100 to-pink-50">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23fdf2f8" fill-opacity="0.4"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30"></div>
        
        <div className="container-custom section-padding relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Fresh, Delicious{' '}
                <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                  Cakes
                </span>{' '}
                Delivered
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Celebrate every moment with our handcrafted cakes. From birthdays to weddings, 
                we create the perfect cake for your special occasions with fresh, high-quality ingredients.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="btn-primary flex items-center justify-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  Order Now
                </button>
                <button className="btn-secondary">
                  View Menu
                </button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative">
                <div className="w-full h-96 bg-gradient-to-br from-pink-200 to-purple-200 rounded-3xl shadow-2xl animate-float">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-8xl mb-4">🎂</div>
                      <p className="text-lg font-semibold text-gray-700">Beautiful Cakes</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-400 rounded-full animate-sparkle flex items-center justify-center">
                  <Star className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-pink-400 rounded-full animate-sparkle flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose RK Cake Shop?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We're committed to delivering the freshest, most delicious cakes with exceptional service
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-6 rounded-2xl bg-gradient-to-br from-pink-50 to-purple-50 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cakes Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Cakes</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our most popular cakes, handcrafted with love and the finest ingredients
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCakes.map((cake, index) => (
              <motion.div
                key={cake.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <CakeCard cake={cake} onCustomize={handleCustomize} />
              </motion.div>
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12"
          >
            <button className="btn-primary">
              View All Cakes
            </button>
          </motion.div>
        </div>
      </section>

      {/* Customization Modal */}
      {selectedCake && (
        <CustomizationModal
          cake={selectedCake}
          isOpen={isCustomizationOpen}
          onClose={() => setIsCustomizationOpen(false)}
        />
      )}
      
      <Footer />
    </div>
  )
}
