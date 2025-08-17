'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Minus, ShoppingCart, Palette, Calendar, Clock } from 'lucide-react'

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

interface CustomizationModalProps {
  cake: Cake
  isOpen: boolean
  onClose: () => void
}

interface CustomizationOptions {
  size: string
  flavor: string
  frosting: string
  decorations: string[]
  specialInstructions: string
  deliveryDate: string
  deliveryTime: string
  quantity: number
}

export default function CustomizationModal({ cake, isOpen, onClose }: CustomizationModalProps) {
  const [customization, setCustomization] = useState<CustomizationOptions>({
    size: '8-inch',
    flavor: 'Original',
    frosting: 'Buttercream',
    decorations: [],
    specialInstructions: '',
    deliveryDate: '',
    deliveryTime: '14:00',
    quantity: 1
  })

  const [currentStep, setCurrentStep] = useState(1)

  const sizeOptions = [
    { value: '6-inch', label: '6-inch', price: 0 },
    { value: '8-inch', label: '8-inch', price: 5 },
    { value: '10-inch', label: '10-inch', price: 10 },
    { value: '12-inch', label: '12-inch', price: 15 }
  ]

  const flavorOptions = [
    { value: 'Original', label: 'Original', price: 0 },
    { value: 'Chocolate', label: 'Chocolate', price: 3 },
    { value: 'Vanilla', label: 'Vanilla', price: 2 },
    { value: 'Strawberry', label: 'Strawberry', price: 4 },
    { value: 'Red Velvet', label: 'Red Velvet', price: 5 }
  ]

  const frostingOptions = [
    { value: 'Buttercream', label: 'Buttercream', price: 0 },
    { value: 'Cream Cheese', label: 'Cream Cheese', price: 2 },
    { value: 'Chocolate Ganache', label: 'Chocolate Ganache', price: 3 },
    { value: 'Whipped Cream', label: 'Whipped Cream', price: 1 }
  ]

  const decorationOptions = [
    { value: 'Fresh Flowers', label: 'Fresh Flowers', price: 8 },
    { value: 'Edible Gold Leaf', label: 'Edible Gold Leaf', price: 12 },
    { value: 'Chocolate Shavings', label: 'Chocolate Shavings', price: 3 },
    { value: 'Sprinkles', label: 'Sprinkles', price: 2 },
    { value: 'Fruit Topping', label: 'Fruit Topping', price: 5 },
    { value: 'Custom Message', label: 'Custom Message', price: 4 }
  ]

  const calculateTotalPrice = () => {
    const basePrice = cake.price
    const sizePrice = sizeOptions.find(s => s.value === customization.size)?.price || 0
    const flavorPrice = flavorOptions.find(f => f.value === customization.flavor)?.price || 0
    const frostingPrice = frostingOptions.find(f => f.value === customization.frosting)?.price || 0
    const decorationPrice = customization.decorations.reduce((total, dec) => {
      const option = decorationOptions.find(d => d.value === dec)
      return total + (option?.price || 0)
    }, 0)
    
    return (basePrice + sizePrice + flavorPrice + frostingPrice + decorationPrice) * customization.quantity
  }

  const handleDecorationToggle = (decoration: string) => {
    setCustomization(prev => ({
      ...prev,
      decorations: prev.decorations.includes(decoration)
        ? prev.decorations.filter(d => d !== decoration)
        : [...prev.decorations, decoration]
    }))
  }

  const handleAddToCart = () => {
    // Here you would typically add the customized cake to cart
    console.log('Adding customized cake to cart:', { cake, customization, totalPrice: calculateTotalPrice() })
    onClose()
  }

  const steps = [
    { number: 1, title: 'Size & Flavor' },
    { number: 2, title: 'Frosting & Decorations' },
    { number: 3, title: 'Delivery & Review' }
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                  <Palette className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Customize Your Cake</h2>
                  <p className="text-gray-600">{cake.name}</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Progress Steps */}
            <div className="px-6 py-4 bg-gray-50">
              <div className="flex items-center justify-between">
                {steps.map((step, index) => (
                  <div key={step.number} className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      currentStep >= step.number
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-300 text-gray-600'
                    }`}>
                      {step.number}
                    </div>
                    <span className={`ml-2 text-sm font-medium ${
                      currentStep >= step.number ? 'text-purple-600' : 'text-gray-500'
                    }`}>
                      {step.title}
                    </span>
                    {index < steps.length - 1 && (
                      <div className={`w-16 h-0.5 mx-4 ${
                        currentStep > step.number ? 'bg-purple-600' : 'bg-gray-300'
                      }`} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {currentStep === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  {/* Size Selection */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Choose Size</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {sizeOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => setCustomization(prev => ({ ...prev, size: option.value }))}
                          className={`p-4 border-2 rounded-lg text-left transition-all ${
                            customization.size === option.value
                              ? 'border-purple-600 bg-purple-50'
                              : 'border-gray-200 hover:border-purple-300'
                          }`}
                        >
                          <div className="font-medium">{option.label}</div>
                          {option.price > 0 && (
                            <div className="text-sm text-purple-600">+${option.price}</div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Flavor Selection */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Choose Flavor</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {flavorOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => setCustomization(prev => ({ ...prev, flavor: option.value }))}
                          className={`p-4 border-2 rounded-lg text-left transition-all ${
                            customization.flavor === option.value
                              ? 'border-purple-600 bg-purple-50'
                              : 'border-gray-200 hover:border-purple-300'
                          }`}
                        >
                          <div className="font-medium">{option.label}</div>
                          {option.price > 0 && (
                            <div className="text-sm text-purple-600">+${option.price}</div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {currentStep === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  {/* Frosting Selection */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Choose Frosting</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {frostingOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => setCustomization(prev => ({ ...prev, frosting: option.value }))}
                          className={`p-4 border-2 rounded-lg text-left transition-all ${
                            customization.frosting === option.value
                              ? 'border-purple-600 bg-purple-50'
                              : 'border-gray-200 hover:border-purple-300'
                          }`}
                        >
                          <div className="font-medium">{option.label}</div>
                          {option.price > 0 && (
                            <div className="text-sm text-purple-600">+${option.price}</div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Decorations */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Add Decorations (Optional)</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {decorationOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => handleDecorationToggle(option.value)}
                          className={`p-4 border-2 rounded-lg text-left transition-all ${
                            customization.decorations.includes(option.value)
                              ? 'border-purple-600 bg-purple-50'
                              : 'border-gray-200 hover:border-purple-300'
                          }`}
                        >
                          <div className="font-medium">{option.label}</div>
                          <div className="text-sm text-purple-600">+${option.price}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Special Instructions */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Special Instructions</h3>
                    <textarea
                      value={customization.specialInstructions}
                      onChange={(e) => setCustomization(prev => ({ ...prev, specialInstructions: e.target.value }))}
                      placeholder="Any special requests or dietary requirements..."
                      className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                      rows={3}
                    />
                  </div>
                </motion.div>
              )}

              {currentStep === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  {/* Delivery Date & Time */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Delivery Date</h3>
                      <input
                        type="date"
                        value={customization.deliveryDate}
                        onChange={(e) => setCustomization(prev => ({ ...prev, deliveryDate: e.target.value }))}
                        className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Delivery Time</h3>
                      <select
                        value={customization.deliveryTime}
                        onChange={(e) => setCustomization(prev => ({ ...prev, deliveryTime: e.target.value }))}
                        className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      >
                        <option value="10:00">10:00 AM</option>
                        <option value="12:00">12:00 PM</option>
                        <option value="14:00">2:00 PM</option>
                        <option value="16:00">4:00 PM</option>
                        <option value="18:00">6:00 PM</option>
                      </select>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Quantity</h3>
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => setCustomization(prev => ({ ...prev, quantity: Math.max(1, prev.quantity - 1) }))}
                        className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-xl font-semibold w-12 text-center">{customization.quantity}</span>
                      <button
                        onClick={() => setCustomization(prev => ({ ...prev, quantity: prev.quantity + 1 }))}
                        className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Base Cake:</span>
                        <span>${cake.price}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Size ({customization.size}):</span>
                        <span>+${sizeOptions.find(s => s.value === customization.size)?.price || 0}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Flavor ({customization.flavor}):</span>
                        <span>+${flavorOptions.find(f => f.value === customization.flavor)?.price || 0}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Frosting ({customization.frosting}):</span>
                        <span>+${frostingOptions.find(f => f.value === customization.frosting)?.price || 0}</span>
                      </div>
                      {customization.decorations.length > 0 && (
                        <div className="flex justify-between">
                          <span>Decorations:</span>
                          <span>+${customization.decorations.reduce((total, dec) => {
                            const option = decorationOptions.find(d => d.value === dec)
                            return total + (option?.price || 0)
                          }, 0)}</span>
                        </div>
                      )}
                      <div className="border-t pt-2 mt-2">
                        <div className="flex justify-between font-semibold text-lg">
                          <span>Total:</span>
                          <span>${calculateTotalPrice()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between p-6 border-t border-gray-200">
              <div className="text-2xl font-bold text-purple-600">
                ${calculateTotalPrice()}
              </div>
              
              <div className="flex space-x-4">
                {currentStep > 1 && (
                  <button
                    onClick={() => setCurrentStep(currentStep - 1)}
                    className="btn-secondary"
                  >
                    Previous
                  </button>
                )}
                
                {currentStep < 3 ? (
                  <button
                    onClick={() => setCurrentStep(currentStep + 1)}
                    className="btn-primary"
                  >
                    Next
                  </button>
                ) : (
                  <button
                    onClick={handleAddToCart}
                    className="btn-primary flex items-center gap-2"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}