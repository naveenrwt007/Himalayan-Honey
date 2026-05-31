import { motion } from 'framer-motion'
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi'

export default function Contact() {
  return (
    <div className="min-h-screen bg-light-cream py-12">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="font-display text-5xl font-bold text-forest-green mb-4">Contact Us</h1>
          <p className="text-xl text-gray-700">We'd love to hear from you</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-lg shadow p-6 text-center">
            <FiMapPin className="text-4xl text-honey-gold mx-auto mb-4" />
            <h3 className="font-semibold text-forest-green mb-2">Address</h3>
            <p className="text-gray-600">Himalayan Farms<br/>Uttarakhand, India</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white rounded-lg shadow p-6 text-center">
            <FiPhone className="text-4xl text-honey-gold mx-auto mb-4" />
            <h3 className="font-semibold text-forest-green mb-2">Phone</h3>
            <p className="text-gray-600">+91 9876543210</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white rounded-lg shadow p-6 text-center">
            <FiMail className="text-4xl text-honey-gold mx-auto mb-4" />
            <h3 className="font-semibold text-forest-green mb-2">Email</h3>
            <p className="text-gray-600">contact@honey.com</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="font-semibold text-forest-green text-xl mb-6">Send us a Message</h2>
            <form className="space-y-4">
              <input type="text" placeholder="Your Name" className="w-full border border-gray-300 px-4 py-2 rounded focus:ring-2 focus:ring-honey-gold outline-none" />
              <input type="email" placeholder="Your Email" className="w-full border border-gray-300 px-4 py-2 rounded focus:ring-2 focus:ring-honey-gold outline-none" />
              <input type="text" placeholder="Subject" className="w-full border border-gray-300 px-4 py-2 rounded focus:ring-2 focus:ring-honey-gold outline-none" />
              <textarea rows="5" placeholder="Your Message" className="w-full border border-gray-300 px-4 py-2 rounded focus:ring-2 focus:ring-honey-gold outline-none"></textarea>
              <button type="submit" className="w-full btn-primary">Send Message</button>
            </form>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="font-semibold text-forest-green text-xl mb-6">FAQ</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-forest-green mb-2">How is your honey sourced?</h3>
                <p className="text-gray-600 text-sm">We work directly with local Himalayan beekeepers to ensure premium quality.</p>
              </div>
              <div>
                <h3 className="font-semibold text-forest-green mb-2">Is your honey pure?</h3>
                <p className="text-gray-600 text-sm">Yes, 100% pure and laboratory tested for authenticity.</p>
              </div>
              <div>
                <h3 className="font-semibold text-forest-green mb-2">What's the shelf life?</h3>
                <p className="text-gray-600 text-sm">Our honey lasts indefinitely when stored properly.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
