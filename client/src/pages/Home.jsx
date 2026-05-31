import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiCheck } from 'react-icons/fi'

export default function Home() {
  const features = [
    { title: 'Raw & Unfiltered', desc: 'Pure honey without any processing' },
    { title: 'Sustainably Harvested', desc: 'Supporting local beekeepers' },
    { title: 'Himalayan Origin', desc: 'Premium quality from the mountains' },
    { title: 'No Chemicals', desc: 'Completely organic certification' },
    { title: 'Organic Certified', desc: 'Laboratory tested purity' },
  ]

  const products = [
    { name: 'Wild Forest Honey', price: 599, rating: 4.8 },
    { name: 'Acacia Honey', price: 799, rating: 4.9 },
    { name: 'Tulsi Honey', price: 649, rating: 4.7 },
    { name: 'Multiflora Honey', price: 549, rating: 4.6 },
  ]

  return (
    <div className="min-h-screen">
      
      {/* Hero Section */}
      <section className="relative h-screen bg-gradient-to-r from-forest-green to-dark-forest text-cream overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-honey-gold rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-warm-brown rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        </div>

        <div className="relative h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full">
            
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 text-gradient">
                Nature's Golden Gift
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-cream text-opacity-90">
                Pure Himalayan honey directly from beekeepers to your table
              </p>
              <div className="flex gap-4">
                <Link
                  to="/shop"
                  className="btn-primary flex items-center gap-2 group"
                >
                  Shop Honey
                  <FiArrowRight className="group-hover:translate-x-2 transition" />
                </Link>
                <Link
                  to="/shop"
                  className="btn-secondary"
                >
                  Explore Collection
                </Link>
              </div>
            </motion.div>

            {/* Illustration */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center"
            >
              <div className="text-9xl animate-float">🍯</div>
              <p className="text-honey-gold text-lg mt-4">Premium Quality Guaranteed</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Our Honey Section */}
      <section className="py-20 bg-light-cream">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-forest-green mb-4">
              Why Choose Our Honey?
            </h2>
            <div className="w-24 h-1 bg-honey-gold mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="card-luxury p-6 text-center"
              >
                <div className="text-4xl mb-4">✨</div>
                <h3 className="font-semibold text-forest-green mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-forest-green mb-4">
              Featured Products
            </h2>
            <div className="w-24 h-1 bg-honey-gold mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="card-luxury overflow-hidden"
              >
                <div className="bg-gradient-to-br from-honey-gold to-warm-brown h-48 flex items-center justify-center text-6xl">
                  🍯
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-forest-green mb-2">{product.name}</h3>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-honey-gold">₹{product.price}</span>
                    <span className="text-sm text-yellow-500">★ {product.rating}</span>
                  </div>
                  <button className="w-full btn-primary">Add to Cart</button>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/shop" className="btn-secondary">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20 bg-light-cream">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-8xl mb-6">🐝</div>
              <h2 className="font-display text-4xl font-bold text-forest-green mb-4">
                Rooted in the Himalayas
              </h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Our story begins with passion for pure, organic honey. For over a decade, we've been working directly with Himalayan beekeepers to bring you the finest honey nature has to offer.
              </p>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Every drop is harvested with care, tested for purity, and delivered fresh to your doorstep.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <FiCheck className="text-honey-gold text-2xl" />
                  <span className="text-forest-green">10+ Years of Excellence</span>
                </div>
                <div className="flex items-center gap-3">
                  <FiCheck className="text-honey-gold text-2xl" />
                  <span className="text-forest-green">100% Organic Certified</span>
                </div>
                <div className="flex items-center gap-3">
                  <FiCheck className="text-honey-gold text-2xl" />
                  <span className="text-forest-green">50,000+ Happy Customers</span>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-honey-gold to-warm-brown rounded-xl h-96 flex items-center justify-center text-7xl"
            >
              🏔️
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-forest-green mb-4">
              What Our Customers Say
            </h2>
            <div className="w-24 h-1 bg-honey-gold mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="card-luxury p-8"
              >
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, j) => (
                    <span key={j} className="text-yellow-400">★</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-4">
                  "Best honey I've ever tried! Pure, natural, and packed with flavor. Highly recommend!"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-honey-gold rounded-full flex items-center justify-center text-2xl">👤</div>
                  <div>
                    <p className="font-semibold text-forest-green">Customer Name</p>
                    <p className="text-sm text-gray-600">Verified Buyer ✓</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-forest-green text-cream">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl font-bold mb-6">Ready to Experience Nature's Golden Gift?</h2>
            <Link to="/shop" className="btn-primary">
              Start Shopping Now
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
