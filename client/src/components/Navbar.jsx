import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiShoppingCart, FiMenu, FiX, FiSearch, FiLogOut } from 'react-icons/fi'
import { motion } from 'framer-motion'
import { useCartStore, useAuthStore } from '../context/store'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const navigate = useNavigate()
  const cartItems = useCartStore((state) => state.items)
  const { user, isAuthenticated, logout } = useAuthStore((state) => ({
    user: state.user,
    isAuthenticated: state.isAuthenticated,
    logout: state.logout,
  }))

  const handleLogout = () => {
    logout()
    localStorage.removeItem('token')
    navigate('/')
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchTerm.trim()) {
      navigate(`/shop?search=${searchTerm}`)
    }
  }

  return (
    <nav className="sticky top-0 z-50 bg-forest-green text-cream shadow-luxury">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-3xl">🍯</span>
            <span className="font-display text-2xl font-bold text-honey-gold">Honey</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="hover:text-honey-gold transition">Home</Link>
            <Link to="/shop" className="hover:text-honey-gold transition">Shop</Link>
            <div className="group relative">
              <button className="hover:text-honey-gold transition">Categories</button>
              <div className="hidden group-hover:block absolute top-full left-0 bg-forest-green border border-honey-gold rounded mt-2 w-48">
                <Link to="/shop?category=Raw" className="block px-4 py-2 hover:bg-honey-gold hover:text-forest-green">Raw Honey</Link>
                <Link to="/shop?category=Flavored" className="block px-4 py-2 hover:bg-honey-gold hover:text-forest-green">Flavored</Link>
                <Link to="/shop?category=Comb" className="block px-4 py-2 hover:bg-honey-gold hover:text-forest-green">Comb Honey</Link>
              </div>
            </div>
            <Link to="/about" className="hover:text-honey-gold transition">About</Link>
            <Link to="/contact" className="hover:text-honey-gold transition">Contact</Link>
          </div>

          {/* Search and Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-warm-brown text-cream px-4 py-2 rounded pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-honey-gold"
              />
              <FiSearch className="absolute left-3 top-2.5 text-cream" />
            </form>
            <Link to="/cart" className="relative hover:text-honey-gold transition">
              <FiShoppingCart className="text-2xl" />
              <span className="absolute -top-2 -right-2 bg-honey-gold text-forest-green text-xs rounded-full w-5 h-5 flex items-center justify-center">{cartItems.length}</span>
            </Link>
            {isAuthenticated && user ? (
              <div className="flex items-center space-x-3 border-l border-honey-gold pl-4">
                <span className="text-cream font-semibold">{user.name}</span>
                <Link to="/dashboard" className="text-honey-gold hover:text-cream transition text-sm">Dashboard</Link>
                <button onClick={handleLogout} className="text-honey-gold hover:text-cream transition flex items-center space-x-1">
                  <FiLogOut size={18} />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <Link to="/auth" className="bg-honey-gold text-forest-green px-4 py-2 rounded hover:bg-opacity-90 transition">
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden pb-4 space-y-2 border-t border-honey-gold pt-4"
          >
            <Link to="/" className="block hover:text-honey-gold">Home</Link>
            <Link to="/shop" className="block hover:text-honey-gold">Shop</Link>
            <Link to="/about" className="block hover:text-honey-gold">About</Link>
            <Link to="/contact" className="block hover:text-honey-gold">Contact</Link>
            <Link to="/cart" className="block hover:text-honey-gold">Cart</Link>
            {isAuthenticated && user ? (
              <>
                <div className="px-4 py-2 text-honey-gold font-semibold">Welcome, {user.name}</div>
                <Link to="/dashboard" className="block hover:text-honey-gold px-4 py-2">Dashboard</Link>
                <button onClick={handleLogout} className="block w-full text-left hover:text-honey-gold px-4 py-2">Logout</button>
              </>
            ) : (
              <Link to="/auth" className="block bg-honey-gold text-forest-green px-4 py-2 rounded">Login</Link>
            )}
          </motion.div>
        )}
      </div>
    </nav>
  )
}
