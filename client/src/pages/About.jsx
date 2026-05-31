import { motion } from 'framer-motion'

export default function About() {
  return (
    <div className="min-h-screen bg-light-cream py-12">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="font-display text-5xl font-bold text-forest-green mb-4">About Honey</h1>
          <p className="text-xl text-gray-700">Bringing Pure Himalayan Honey to Your Home</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }}>
            <div className="text-9xl mb-6">🐝</div>
            <h2 className="font-display text-3xl font-bold text-forest-green mb-4">Our Mission</h2>
            <p className="text-gray-700 mb-4">
              We are committed to providing the purest, most authentic Himalayan honey while supporting local beekeepers and preserving the environment.
            </p>
            <p className="text-gray-700">
              Every purchase supports sustainable farming practices and fair wages for our partner farmers.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} className="bg-honey-gold rounded-xl h-96 flex items-center justify-center text-8xl">
            🏔️
          </motion.div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <h2 className="font-display text-3xl font-bold text-forest-green mb-8 text-center">Our Timeline</h2>
          <div className="space-y-6">
            <div className="flex gap-6">
              <div className="text-honey-gold text-3xl font-bold">2013</div>
              <div><h3 className="font-semibold text-forest-green">Founded</h3><p className="text-gray-600">Started with a passion for pure honey</p></div>
            </div>
            <div className="flex gap-6">
              <div className="text-honey-gold text-3xl font-bold">2015</div>
              <div><h3 className="font-semibold text-forest-green">Organic Certification</h3><p className="text-gray-600">Achieved 100% organic certification</p></div>
            </div>
            <div className="flex gap-6">
              <div className="text-honey-gold text-3xl font-bold">2020</div>
              <div><h3 className="font-semibold text-forest-green">Online Store Launch</h3><p className="text-gray-600">Brought honey to customers nationwide</p></div>
            </div>
            <div className="flex gap-6">
              <div className="text-honey-gold text-3xl font-bold">2024</div>
              <div><h3 className="font-semibold text-forest-green">Global Reach</h3><p className="text-gray-600">Expanded to international markets</p></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
