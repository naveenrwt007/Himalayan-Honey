import { Link } from 'react-router-dom'
import { useCartStore } from '../context/store'
import toast from 'react-hot-toast'

export default function Cart() {
  const items = useCartStore((state) => state.items)
  const getTotal = useCartStore((state) => state.getTotal)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)

  const handleQuantityChange = (id, value) => {
    const quantity = Math.max(1, Number(value))
    updateQuantity(id, quantity)
    toast.success('Cart updated')
  }

  const handleRemove = (id) => {
    removeItem(id)
    toast('Removed item from cart')
  }

  const total = getTotal()

  return (
    <div className="min-h-screen bg-light-cream py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="font-display text-4xl font-bold text-forest-green mb-8">Shopping Cart</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-lg shadow p-6 space-y-6">
            {items.length === 0 ? (
              <div className="text-center py-24">
                <p className="text-gray-600 mb-4">Your cart is empty.</p>
                <Link to="/shop" className="btn-secondary">Browse Honey</Link>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="grid grid-cols-12 gap-4 items-center border-b border-honey-gold pb-4">
                  <div className="col-span-3 h-28 rounded-3xl overflow-hidden bg-slate-100">
                    <img src={item.image || 'https://images.unsplash.com/photo-1510627498534-cf7e9002facc?auto=format&fit=crop&w=400&q=80'} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="col-span-6 space-y-2">
                    <h2 className="font-semibold text-forest-green">{item.name}</h2>
                    <p className="text-gray-500">₹{item.price} each</p>
                    <div className="flex items-center gap-2">
                      <label className="text-sm text-gray-500">Qty</label>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                        className="w-20 border border-honey-gold rounded px-3 py-1"
                      />
                    </div>
                  </div>
                  <div className="col-span-3 text-right">
                    <p className="font-semibold text-forest-green">₹{((item.price - (item.price * (item.discount || 0)) / 100) * item.quantity).toFixed(0)}</p>
                    <button onClick={() => handleRemove(item.id)} className="text-sm text-honey-gold hover:text-forest-green mt-2">Remove</button>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="bg-white rounded-lg shadow p-6 h-fit">
            <h3 className="font-display text-xl font-bold text-forest-green mb-4">Order Summary</h3>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal</span>
                <span>₹{total.toFixed(0)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Tax</span>
                <span>₹0</span>
              </div>
            </div>
            <div className="flex justify-between font-bold text-lg mb-6">
              <span>Total</span>
              <span className="text-honey-gold">₹{total.toFixed(0)}</span>
            </div>
            <Link to="/checkout" className="w-full btn-primary text-center block">Proceed to Checkout</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
