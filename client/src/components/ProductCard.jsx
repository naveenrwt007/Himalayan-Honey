import { Link } from 'react-router-dom'
import { FiStar, FiShoppingCart, FiHeart } from 'react-icons/fi'
import { useCartStore } from '../context/store'
import toast from 'react-hot-toast'

export default function ProductCard({ product }) {
  const addItem = useCartStore((state) => state.addItem)

  const discountedPrice = product.price - (product.price * (product.discount || 0)) / 100

  const handleAddToCart = () => {
    addItem({
      id: product._id,
      name: product.name,
      price: product.price,
      discount: product.discount,
      quantity: 1,
      image: product.images?.[0]?.url,
    })
    toast.success('Added to cart')
  }

  return (
    <div className="bg-white rounded-3xl shadow-lg overflow-hidden transition hover:-translate-y-1 hover:shadow-2xl">
      <Link to={`/product/${product._id}`}>
        <div className="h-72 bg-cover bg-center" style={{ backgroundImage: `url(${product.images?.[0]?.url || 'https://images.unsplash.com/photo-1510627498534-cf7e9002facc?auto=format&fit=crop&w=800&q=80'})` }} />
      </Link>
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-wider text-forest-green/80">{product.category}</span>
          <div className="inline-flex items-center gap-1 text-sm text-yellow-500">
            <FiStar /> {product.rating?.toFixed(1) || '4.5'}
          </div>
        </div>
        <Link to={`/product/${product._id}`} className="block text-lg font-semibold text-forest-green hover:text-honey-gold transition">
          {product.name}
        </Link>
        <p className="text-sm text-gray-500 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-2xl font-bold text-forest-green">₹{discountedPrice.toFixed(0)}</p>
            {product.discount > 0 && (
              <p className="text-sm text-gray-500 line-through">₹{product.price}</p>
            )}
          </div>
          <button onClick={handleAddToCart} className="btn-primary rounded-full p-3">
            <FiShoppingCart />
          </button>
        </div>
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>{product.stock > 0 ? `${product.stock} left` : 'Out of stock'}</span>
          <button className="inline-flex items-center gap-2 text-honey-gold hover:text-forest-green transition">
            <FiHeart /> Wishlist
          </button>
        </div>
      </div>
    </div>
  )
}
