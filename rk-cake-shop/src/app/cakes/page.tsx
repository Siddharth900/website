'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, Grid, List, Star, Heart } from 'lucide-react'
import Header from '@/components/Header'
import CakeCard from '@/components/CakeCard'
import CustomizationModal from '@/components/CustomizationModal'
import Footer from '@/components/Footer'

const allCakes = [
  {
    id: 1,
    name: 'Chocolate Dream',
    description: 'Rich chocolate cake with dark chocolate ganache',
    price: 45.99,
    image: '/api/placeholder/400/300',
    category: 'Chocolate',
    rating: 4.8,
    reviews: 127,
    isFavorite: false,
    tags: ['chocolate', 'ganache', 'rich']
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
    isFavorite: false,
    tags: ['vanilla', 'classic', 'buttercream']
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
    isFavorite: false,
    tags: ['strawberry', 'fruit', 'fresh']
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
    isFavorite: false,
    tags: ['red velvet', 'southern', 'cream cheese']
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
    isFavorite: false,
    tags: ['carrot', 'spiced', 'walnuts']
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
    isFavorite: false,
    tags: ['lemon', 'citrus', 'tangy']
  },
  {
    id: 7,
    name: 'Tiramisu Cake',
    description: 'Coffee-flavored cake with mascarpone cream',
    price: 52.99,
    image: '/api/placeholder/400/300',
    category: 'Specialty',
    rating: 4.9,
    reviews: 134,
    isFavorite: false,
    tags: ['tiramisu', 'coffee', 'mascarpone']
  },
  {
    id: 8,
    name: 'Black Forest',
    description: 'Chocolate cake with cherries and whipped cream',
    price: 46.99,
    image: '/api/placeholder/400/300',
    category: 'Chocolate',
    rating: 4.6,
    reviews: 98,
    isFavorite: false,
    tags: ['chocolate', 'cherries', 'whipped cream']
  },
  {
    id: 9,
    name: 'White Chocolate Raspberry',
    description: 'White chocolate cake with fresh raspberries',
    price: 49.99,
    image: '/api/placeholder/400/300',
    category: 'Fruit',
    rating: 4.7,
    reviews: 112,
    isFavorite: false,
    tags: ['white chocolate', 'raspberry', 'fruit']
  }
]

const categories = ['All', 'Chocolate', 'Vanilla', 'Fruit', 'Specialty', 'Citrus']
const priceRanges = [
  { label: 'All Prices', min: 0, max: 1000 },
  { label: 'Under $40', min: 0, max: 40 },
  { label: '$40 - $50', min: 40, max: 50 },
  { label: 'Over $50', min: 50, max: 1000 }
]

export default function CakesPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedPriceRange, setSelectedPriceRange] = useState(priceRanges[0])
  const [sortBy, setSortBy] = useState('name')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [selectedCake, setSelectedCake] = useState(null)
  const [isCustomizationOpen, setIsCustomizationOpen] = useState(false)
  const [showFilters, setShowFilters] = useState(false)

  const filteredCakes = useMemo(() => {
    return allCakes.filter(cake => {
      const matchesSearch = cake.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           cake.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           cake.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      
      const matchesCategory = selectedCategory === 'All' || cake.category === selectedCategory
      
      const matchesPrice = cake.price >= selectedPriceRange.min && cake.price <= selectedPriceRange.max
      
      return matchesSearch && matchesCategory && matchesPrice
    }).sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price
        case 'price-high':
          return b.price - a.price
        case 'rating':
          return b.rating - a.rating
        case 'name':
        default:
          return a.name.localeCompare(b.name)
      }
    })
  }, [searchTerm, selectedCategory, selectedPriceRange, sortBy])

  const handleCustomize = (cake) => {
    setSelectedCake(cake)
    setIsCustomizationOpen(true)
  }

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-pink-100 via-purple-100 to-pink-50 py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Our Delicious{' '}
              <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                Cake Collection
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our handcrafted cakes made with love and the finest ingredients. 
              From classic favorites to unique creations, we have the perfect cake for every occasion.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="bg-white border-b border-gray-200">
        <div className="container-custom py-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search cakes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            {/* Controls */}
            <div className="flex items-center space-x-4">
              {/* Filter Toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Filter className="w-4 h-4" />
                <span>Filters</span>
              </button>

              {/* View Mode */}
              <div className="flex border border-gray-300 rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 ${viewMode === 'grid' ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 ${viewMode === 'list' ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="name">Sort by Name</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Sort by Rating</option>
              </select>
            </div>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-6 pt-6 border-t border-gray-200"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Categories */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Categories</h3>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                          selectedCategory === category
                            ? 'bg-purple-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Price Range</h3>
                  <div className="flex flex-wrap gap-2">
                    {priceRanges.map((range) => (
                      <button
                        key={range.label}
                        onClick={() => setSelectedPriceRange(range)}
                        className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                          selectedPriceRange.label === range.label
                            ? 'bg-purple-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {range.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Results */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          {/* Results Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {filteredCakes.length} {filteredCakes.length === 1 ? 'Cake' : 'Cakes'} Found
              </h2>
              {searchTerm && (
                <p className="text-gray-600 mt-1">
                  Showing results for "{searchTerm}"
                </p>
              )}
            </div>
          </div>

          {/* Cakes Grid */}
          {filteredCakes.length > 0 ? (
            <div className={`grid gap-8 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
                : 'grid-cols-1'
            }`}>
              {filteredCakes.map((cake, index) => (
                <motion.div
                  key={cake.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <CakeCard cake={cake} onCustomize={handleCustomize} />
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <div className="text-6xl mb-4">🍰</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No cakes found</h3>
              <p className="text-gray-600 mb-6">
                Try adjusting your search terms or filters to find what you're looking for.
              </p>
              <button
                onClick={() => {
                  setSearchTerm('')
                  setSelectedCategory('All')
                  setSelectedPriceRange(priceRanges[0])
                }}
                className="btn-primary"
              >
                Clear Filters
              </button>
            </motion.div>
          )}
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