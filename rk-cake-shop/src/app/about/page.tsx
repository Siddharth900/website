'use client'

import { motion } from 'framer-motion'
import { Heart, Award, Users, Clock, Star, Cake } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const stats = [
  { icon: Cake, number: '1000+', label: 'Cakes Delivered' },
  { icon: Users, number: '500+', label: 'Happy Customers' },
  { icon: Award, number: '5+', label: 'Years Experience' },
  { icon: Star, number: '4.9', label: 'Average Rating' }
]

const values = [
  {
    icon: Heart,
    title: 'Made with Love',
    description: 'Every cake is crafted with passion and care, ensuring the perfect taste and presentation for your special moments.'
  },
  {
    icon: Award,
    title: 'Quality Ingredients',
    description: 'We use only the finest, freshest ingredients to create cakes that not only look amazing but taste incredible too.'
  },
  {
    icon: Clock,
    title: 'Fresh & Timely',
    description: 'All our cakes are made fresh daily and delivered right to your doorstep when you need them most.'
  },
  {
    icon: Users,
    title: 'Customer First',
    description: 'Your satisfaction is our priority. We work closely with you to create the perfect cake for your occasion.'
  }
]

const team = [
  {
    name: 'Sarah Johnson',
    role: 'Head Baker & Founder',
    image: '/api/placeholder/200/200',
    description: 'With over 10 years of baking experience, Sarah brings creativity and expertise to every cake we create.'
  },
  {
    name: 'Michael Chen',
    role: 'Pastry Chef',
    image: '/api/placeholder/200/200',
    description: 'Michael specializes in intricate designs and unique flavor combinations that make our cakes truly special.'
  },
  {
    name: 'Emily Rodriguez',
    role: 'Customer Experience',
    image: '/api/placeholder/200/200',
    description: 'Emily ensures every customer has a delightful experience from order to delivery.'
  }
]

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-pink-100 via-purple-100 to-pink-50 py-20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              Our{' '}
              <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                Story
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              From a small home kitchen to a beloved cake shop, RK Cake Shop has been creating 
              delicious memories for over 5 years. We believe every celebration deserves a perfect cake.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                How It All Started
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  RK Cake Shop began in 2019 when our founder, Sarah Johnson, decided to turn her 
                  passion for baking into something special. What started as baking cakes for friends 
                  and family quickly grew into a beloved local business.
                </p>
                <p>
                  Today, we're proud to serve our community with handcrafted cakes that bring joy 
                  to every celebration. From birthdays to weddings, anniversaries to graduations, 
                  we've been part of countless special moments.
                </p>
                <p>
                  Our commitment to quality, creativity, and customer satisfaction has made us the 
                  go-to destination for delicious cakes in our area. We continue to innovate and 
                  create new flavors while maintaining the traditional techniques that make our 
                  cakes so special.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="w-full h-96 bg-gradient-to-br from-pink-200 to-purple-200 rounded-3xl shadow-2xl">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-8xl mb-4">🎂</div>
                    <p className="text-lg font-semibold text-gray-700">Our Journey</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              These core values guide everything we do and ensure we deliver the best experience to our customers.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-gradient-to-br from-pink-50 to-purple-50 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The passionate people behind every delicious cake we create.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-32 h-32 bg-gradient-to-br from-pink-200 to-purple-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <div className="text-4xl">👨‍🍳</div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-purple-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 leading-relaxed">{member.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-pink-500 to-purple-600">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Ready to Order Your Perfect Cake?
            </h2>
            <p className="text-xl text-pink-100 mb-8 max-w-2xl mx-auto">
              Let us help you create the perfect cake for your next celebration. 
              Browse our collection or contact us for a custom design.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/cakes" className="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                Browse Cakes
              </a>
              <a href="/contact" className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-purple-600 transition-colors">
                Contact Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
      
      <Footer />
    </div>
  )
}