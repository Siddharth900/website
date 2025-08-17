'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Birthday Celebration',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
    rating: 5,
    text: 'The birthday cake was absolutely perfect! Not only was it beautiful, but it tasted amazing too. The delivery was on time and the cake arrived in perfect condition. Will definitely order again!',
    cake: 'Chocolate Dream Cake'
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Wedding Reception',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
    rating: 5,
    text: 'Our wedding cake was a masterpiece! The design was exactly what we wanted and the taste was incredible. The team was professional and made our special day even more memorable.',
    cake: 'Custom Wedding Cake'
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Corporate Event',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
    rating: 5,
    text: 'Ordered multiple cakes for our company event and everyone was impressed. The quality was consistent across all orders and the delivery was seamless. Highly recommend!',
    cake: 'Vanilla Celebration'
  },
  {
    id: 4,
    name: 'David Thompson',
    role: 'Anniversary',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
    rating: 5,
    text: 'Surprised my wife with a custom anniversary cake and she loved it! The design was elegant and the flavor was perfect. The customer service was exceptional throughout.',
    cake: 'Red Velvet Delight'
  },
  {
    id: 5,
    name: 'Lisa Wang',
    role: 'Baby Shower',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
    rating: 5,
    text: 'The baby shower cake was adorable and delicious! The custom design was exactly what I envisioned and the delivery was perfect. All my guests were asking where I got it from.',
    cake: 'Strawberry Bliss'
  },
  {
    id: 6,
    name: 'Robert Davis',
    role: 'Graduation Party',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
    rating: 5,
    text: 'Perfect cake for my daughter\'s graduation party! The design was modern and the taste was outstanding. The team was very accommodating with our last-minute changes.',
    cake: 'Custom Graduation Cake'
  }
]

export default function TestimonialsSection() {
  return (
    <section className="section-padding bg-gradient-to-br from-secondary-50 to-cream-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it - hear from our happy customers
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card p-6 relative"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-primary-200" />
              
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                ))}
              </div>

              <p className="text-gray-700 mb-6 italic">
                "{testimonial.text}"
              </p>

              <div className="flex items-center space-x-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                  <div className="text-xs text-primary-600 font-medium">{testimonial.cake}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg">
            <div className="flex items-center justify-center space-x-2 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-8 h-8 text-yellow-500 fill-current" />
              ))}
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Overall Rating: 4.9/5
            </h3>
            <p className="text-xl text-gray-600 mb-8">
              Based on 1,247 customer reviews
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold text-primary-600">98%</div>
                <div className="text-sm text-gray-600">Would Recommend</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary-600">99%</div>
                <div className="text-sm text-gray-600">On-Time Delivery</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary-600">97%</div>
                <div className="text-sm text-gray-600">Quality Satisfaction</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary-600">96%</div>
                <div className="text-sm text-gray-600">Customer Service</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}