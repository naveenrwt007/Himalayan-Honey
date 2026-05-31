import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCartStore } from '../context/store'
import { paymentService, orderService } from '../services/api'
import toast from 'react-hot-toast'

function loadScript(src) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) return resolve(true)
    const script = document.createElement('script')
    script.src = src
    script.onload = () => resolve(true)
    script.onerror = () => reject(new Error('Script load error'))
    document.body.appendChild(script)
  })
}

export default function Checkout() {
  const items = useCartStore((s) => s.items)
  const getTotal = useCartStore((s) => s.getTotal)
  const clearCart = useCartStore((s) => s.clearCart)
  const [shipping, setShipping] = useState({ name: '', phone: '', street: '', city: '', state: '', zipCode: '', country: 'India' })
  const [method, setMethod] = useState('razorpay')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const total = getTotal()

  useEffect(() => {
    // pre-load Stripe and Razorpay SDKs when checkout mounts
    loadScript('https://checkout.razorpay.com/v1/checkout.js').catch(() => {})
    loadScript('https://js.stripe.com/v3/').catch(() => {})
  }, [])

  const handlePlaceOrder = async () => {
    if (items.length === 0) return toast.error('Cart is empty')
    setLoading(true)
    try {
      if (method === 'razorpay') {
        const amount = total
        const { data } = await paymentService.razorpay.createOrder({ amount })
        const order = data.order

        const options = {
          key: process.env.VITE_RAZORPAY_KEY_ID || window.__RAZORPAY_KEY_ID || '',
          amount: order.amount,
          currency: order.currency,
          name: 'Honey Store',
          description: 'Order Payment',
          order_id: order.id,
          handler: async function (response) {
            try {
              const verify = await paymentService.razorpay.verify({
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
              })
              if (verify.data) {
                // create final order record
                const orderPayload = {
                  items: items.map((it) => ({ product: it.id, quantity: it.quantity, price: it.price })),
                  shippingAddress: shipping,
                  paymentMethod: 'razorpay',
                  totalAmount: total,
                  paymentId: response.razorpay_payment_id,
                }
                await orderService.create(orderPayload)
                clearCart()
                toast.success('Payment successful, order created')
                navigate('/dashboard')
              }
            } catch (err) {
              console.error(err)
              toast.error('Payment verification failed')
            }
          },
          prefill: { name: shipping.name, contact: shipping.phone },
          theme: { color: '#D9A441' },
        }

        // eslint-disable-next-line no-undef
        const rzp = new window.Razorpay(options)
        rzp.open()
      } else if (method === 'stripe') {
        const { data } = await paymentService.stripe.createIntent({ amount: total, currency: 'INR' })
        const clientSecret = data.clientSecret
        // eslint-disable-next-line no-undef
        const stripe = window.Stripe(process.env.VITE_STRIPE_PUBLIC_KEY || window.__STRIPE_PUBLIC_KEY || '')
        const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
          payment_method: {
            card: { token: 'tok_visa' },
            billing_details: { name: shipping.name }
          }
        })
        if (error) {
          toast.error(error.message || 'Stripe payment failed')
        } else if (paymentIntent && paymentIntent.status === 'succeeded') {
          const orderPayload = {
            items: items.map((it) => ({ product: it.id, quantity: it.quantity, price: it.price })),
            shippingAddress: shipping,
            paymentMethod: 'stripe',
            totalAmount: total,
            paymentId: paymentIntent.id,
          }
          await orderService.create(orderPayload)
          clearCart()
          toast.success('Payment successful, order created')
          navigate('/dashboard')
        }
      }
    } catch (err) {
      console.error(err)
      toast.error(err.response?.data?.message || 'Payment failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-light-cream py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="font-display text-4xl font-bold text-forest-green mb-8">Checkout</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow p-6 mb-6 space-y-4">
              <h2 className="font-semibold text-forest-green mb-2">Shipping Address</h2>
              <input value={shipping.name} onChange={(e) => setShipping({ ...shipping, name: e.target.value })} type="text" placeholder="Full Name" className="w-full border rounded px-4 py-2" />
              <input value={shipping.phone} onChange={(e) => setShipping({ ...shipping, phone: e.target.value })} type="text" placeholder="Phone" className="w-full border rounded px-4 py-2" />
              <input value={shipping.street} onChange={(e) => setShipping({ ...shipping, street: e.target.value })} type="text" placeholder="Address" className="w-full border rounded px-4 py-2" />
              <div className="grid grid-cols-2 gap-2">
                <input value={shipping.city} onChange={(e) => setShipping({ ...shipping, city: e.target.value })} type="text" placeholder="City" className="w-full border rounded px-4 py-2" />
                <input value={shipping.state} onChange={(e) => setShipping({ ...shipping, state: e.target.value })} type="text" placeholder="State" className="w-full border rounded px-4 py-2" />
                <input value={shipping.zipCode} onChange={(e) => setShipping({ ...shipping, zipCode: e.target.value })} type="text" placeholder="ZIP" className="w-full border rounded px-4 py-2" />
                <input value={shipping.country} onChange={(e) => setShipping({ ...shipping, country: e.target.value })} type="text" placeholder="Country" className="w-full border rounded px-4 py-2" />
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="font-semibold text-forest-green mb-2">Payment Method</h2>
              <div className="space-y-3">
                <label className={`block p-3 border rounded ${method === 'razorpay' ? 'border-honey-gold bg-honey-gold/10' : ''}`}>
                  <input type="radio" name="method" checked={method === 'razorpay'} onChange={() => setMethod('razorpay')} className="mr-2" /> Razorpay
                </label>
                <label className={`block p-3 border rounded ${method === 'stripe' ? 'border-honey-gold bg-honey-gold/10' : ''}`}>
                  <input type="radio" name="method" checked={method === 'stripe'} onChange={() => setMethod('stripe')} className="mr-2" /> Card (Stripe)
                </label>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6 h-fit">
            <h3 className="font-display text-xl font-bold text-forest-green mb-4">Order Summary</h3>
            <div className="space-y-2 mb-4 pb-4 border-b border-honey-gold">
              <div className="flex justify-between"><span>Subtotal:</span><span>₹{total.toFixed(0)}</span></div>
              <div className="flex justify-between"><span>Shipping:</span><span>Free</span></div>
              <div className="flex justify-between"><span>Tax:</span><span>₹0</span></div>
            </div>
            <div className="flex justify-between font-bold mt-4 text-honey-gold text-lg mb-6">
              <span>Total:</span><span>₹{total.toFixed(0)}</span>
            </div>
            <button disabled={loading} onClick={handlePlaceOrder} className="w-full btn-primary">{loading ? 'Processing...' : 'Pay & Place Order'}</button>
          </div>
        </div>
      </div>
    </div>
  )
}
