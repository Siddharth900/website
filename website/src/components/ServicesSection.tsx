'use client'

import { motion } from 'framer-motion'
import { Truck, Palette, Clock, Star, Phone, Calendar } from 'lucide-react'

const services = [
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Same-day delivery available for orders placed before 2 PM. Free delivery on orders over $50.',
    features: ['Same-day delivery', 'Free delivery over $50', 'Real-time tracking', 'Careful handling']
  },
  {
    icon: Palette,
    title: 'Custom Designs',
    description: 'Bring your vision to life with our custom cake design service. Perfect for special occasions.',
    features: ['Personalized designs', 'Theme-based cakes', 'Color matching', 'Special decorations']
  },
  {
    icon: Clock,
    title: 'Express Orders',
    description: 'Need a cake in a hurry? Our express service ensures you get your cake when you need it.',
    features: ['2-hour delivery', 'Emergency orders', 'Last-minute requests', 'Premium service']
  },
  {
    icon: Star,
    title: 'Wedding Cakes',
    description: 'Make your special day unforgettable with our stunning wedding cake designs.',
    features: ['Elegant designs', 'Tasting sessions', 'Delivery setup', 'Coordination service']
  },
  {
    icon: Phone,
    title: '24/7 Support',
    description: 'Our customer service team is always here to help with your orders and questions.',
    features: ['Live chat support', 'Phone assistance', 'Email support', 'Order tracking']
  },
  {
    icon: Calendar,
    title: 'Event Planning',
    description: 'Let us help you plan the perfect cake for your event with our consultation service.',
    features: ['Event consultation', 'Menu planning', 'Quantity recommendations', 'Setup assistance']
  }
]

export default function ServicesSection() {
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
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From quick delivery to custom designs, we offer everything you need to make your celebration perfect
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card p-8 group hover:bg-gradient-to-br hover:from-primary-50 hover:to-secondary-50 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-8 md:p-12 text-center text-white"
        >
          <h3 className="text-3xl md:text-4xl font-serif font-bold mb-4">
            Need Something Special?
          </h3>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Contact us for custom orders, bulk orders, or any special requirements. 
            We're here to make your vision come to life!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/custom" className="bg-white text-primary-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors duration-200">
              Custom Order
            </a>
            <a href="/contact" className="border-2 border-white text-white font-semibold py-3 px-8 rounded-lg hover:bg-white hover:text-primary-600 transition-colors duration-200">
              Contact Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}