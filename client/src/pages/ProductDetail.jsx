import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { productService } from '../services/api'
import { useCartStore } from '../context/store'
import toast from 'react-hot-toast'

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const addItem = useCartStore((state) => state.addItem)

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true)
      setError('')
      try {
        const { data } = await productService.getById(id)
        setProduct(data)
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load product')
      } finally {
        setLoading(false)
      }
    }
    loadProduct()
  }, [id])

  const handleAddToCart = () => {
    if (!product) return
    addItem({
      id: product._id,
      name: product.name,
      price: product.price,
      discount: product.discount,
      quantity,
      image: product.images?.[0]?.url,
    })
    toast.success('Added to cart')
  }

  if (loading) {
    return <div className="min-h-screen bg-light-cream py-12"><p className="text-center">Loading product...</p></div>
  }

  if (error || !product) {
    return <div className="min-h-screen bg-light-cream py-12"><p className="text-center text-red-500">{error || 'Product not found'}</p></div>
  }

  const discountedPrice = product.price - (product.price * (product.discount || 0)) / 100

  return (
    <div className="min-h-screen bg-light-cream py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-3xl overflow-hidden bg-slate-100">
            <img
              src={product.images?.[0]?.url || 'https://images.unsplash.com/photo-1510627498534-cf7e9002facc?auto=format&fit=crop&w=1200&q=80'}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-6">
            <div>
              <p className="text-sm uppercase tracking-widest text-honey-gold">{product.category}</p>
              <h1 className="font-display text-5xl font-bold text-forest-green mt-3">{product.name}</h1>
            </div>
            <div className="flex items-center gap-4">
              <p className="text-3xl font-bold text-forest-green">₹{discountedPrice.toFixed(0)}</p>
              {product.discount > 0 && <span className="text-gray-500 line-through">₹{product.price}</span>}
            </div>
            <p className="text-gray-600 leading-relaxed">{product.description}</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-light-cream rounded-xl p-4">
                <h3 className="text-sm text-gray-500">Stock</h3>
                <p className="font-semibold text-forest-green">{product.stock} jars available</p>
              </div>
              <div className="bg-light-cream rounded-xl p-4">
                <h3 className="text-sm text-gray-500">Rating</h3>
                <p className="font-semibold text-forest-green">{product.rating.toFixed(1)} / 5</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <label className="font-semibold text-forest-green">Quantity</label>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                className="w-24 border border-honey-gold rounded px-4 py-2"
              />
            </div>
            <div className="flex flex-wrap gap-4">
              <button onClick={handleAddToCart} className="btn-primary px-8 py-3">Add to Cart</button>
              <button className="btn-secondary px-8 py-3">Add to Wishlist</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
