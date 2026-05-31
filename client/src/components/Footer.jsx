import { Link } from 'react-router-dom'
import { FiMail, FiPhone, FiMapPin, FiFacebook, FiInstagram, FiTwitter } from 'react-icons/fi'
import { motion } from 'framer-motion'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-forest-green text-cream">
      {/* Newsletter */}
      <div className="bg-warm-brown py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-display text-2xl mb-2">Subscribe to Our Newsletter</h3>
              <p className="text-cream text-opacity-80">Get exclusive offers and honey tips delivered to your inbox</p>
            </div>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-2 rounded text-forest-green focus:outline-none focus:ring-2 focus:ring-honey-gold"
              />
              <button className="bg-honey-gold text-forest-green px-6 py-2 rounded font-semibold hover:bg-opacity-90 transition">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0 }}
          >
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-3xl">🍯</span>
              <span className="font-display text-2xl font-bold text-honey-gold">Honey</span>
            </div>
            <p className="text-cream text-opacity-80">Premium Himalayan honey, pure from nature to your table.</p>
            <div className="flex space-x-4 mt-4">
              <FiFacebook className="text-honey-gold cursor-pointer hover:scale-110 transition" />
              <FiInstagram className="text-honey-gold cursor-pointer hover:scale-110 transition" />
              <FiTwitter className="text-honey-gold cursor-pointer hover:scale-110 transition" />
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.1 }}>
            <h4 className="font-display text-lg text-honey-gold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-cream text-opacity-80">
              <li><Link to="/shop" className="hover:text-honey-gold transition">Shop</Link></li>
              <li><Link to="/about" className="hover:text-honey-gold transition">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-honey-gold transition">Contact</Link></li>
              <li><Link to="/faq" className="hover:text-honey-gold transition">FAQ</Link></li>
            </ul>
          </motion.div>

          {/* Policies */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            <h4 className="font-display text-lg text-honey-gold mb-4">Policies</h4>
            <ul className="space-y-2 text-cream text-opacity-80">
              <li><Link to="/privacy" className="hover:text-honey-gold transition">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-honey-gold transition">Terms & Conditions</Link></li>
              <li><Link to="/shipping" className="hover:text-honey-gold transition">Shipping Info</Link></li>
              <li><Link to="/returns" className="hover:text-honey-gold transition">Returns</Link></li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <h4 className="font-display text-lg text-honey-gold mb-4">Contact Info</h4>
            <div className="space-y-3 text-cream text-opacity-80">
              <div className="flex items-center space-x-2">
                <FiMapPin className="text-honey-gold" />
                <span>Himalayan Farms, India</span>
              </div>
              <div className="flex items-center space-x-2">
                <FiPhone className="text-honey-gold" />
                <span>+91 9876543210</span>
              </div>
              <div className="flex items-center space-x-2">
                <FiMail className="text-honey-gold" />
                <span>contact@honey.com</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Payment Methods */}
        <div className="mt-8 pt-8 border-t border-cream border-opacity-20">
          <p className="text-center text-cream text-opacity-60 mb-4">We Accept</p>
          <div className="flex justify-center items-center space-x-6">
            <span className="text-sm">💳 Visa/Mastercard</span>
            <span className="text-sm">🏦 UPI</span>
            <span className="text-sm">💰 Razorpay</span>
            <span className="text-sm">🛒 Stripe</span>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center mt-8 pt-8 border-t border-cream border-opacity-20">
          <p className="text-cream text-opacity-60">
            &copy; {currentYear} Honey. All rights reserved. | Made with ❤️ for honey lovers
          </p>
        </div>
      </div>
    </footer>
  )
}
