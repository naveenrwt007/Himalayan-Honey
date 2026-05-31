import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-light-cream flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="text-9xl mb-6">404</div>
        <h1 className="font-display text-4xl font-bold text-forest-green mb-4">Page Not Found</h1>
        <p className="text-gray-600 mb-8 text-lg">Oops! The page you're looking for doesn't exist.</p>
        <Link to="/" className="btn-primary inline-block">
          Back to Home
        </Link>
      </motion.div>
    </div>
  )
}
