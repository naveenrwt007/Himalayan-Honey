import crypto from 'crypto'
import Razorpay from 'razorpay'
import Stripe from 'stripe'
import Order from '../models/Order.js'

export const createRazorpayOrder = async (req, res, next) => {
  try {
    const { amount, currency = 'INR', receipt = 'rcpt_' + Date.now() } = req.body

    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
      return res.status(500).json({ message: 'Razorpay credentials not configured' })
    }

    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    })

    const razorpayOrder = await razorpay.orders.create({
      amount: Math.round(amount * 100),
      currency,
      receipt,
      payment_capture: 1,
    })

    res.json({ order: razorpayOrder })
  } catch (error) {
    next(error)
  }
}

export const verifyRazorpayPayment = async (req, res, next) => {
  try {
    const { razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body
    const body = razorpayOrderId + '|' + razorpayPaymentId
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest('hex')

    if (expectedSignature !== razorpaySignature) {
      return res.status(400).json({ message: 'Payment verification failed' })
    }

    res.json({ message: 'Payment verified successfully' })
  } catch (error) {
    next(error)
  }
}

export const createStripeIntent = async (req, res, next) => {
  try {
    const { amount, currency = 'INR' } = req.body
    if (!process.env.STRIPE_SECRET_KEY) {
      return res.status(500).json({ message: 'Stripe secret key not configured' })
    }

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2022-11-15' })
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency,
      automatic_payment_methods: { enabled: true },
    })

    res.json({ clientSecret: paymentIntent.client_secret })
  } catch (error) {
    next(error)
  }
}

export const getPaymentDetails = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.orderId)
    if (!order) return res.status(404).json({ message: 'Order not found' })
    res.json({ order })
  } catch (error) {
    next(error)
  }
}

export const handleStripeWebhook = async (req, res, next) => {
  try {
    const stripeSecret = process.env.STRIPE_SECRET_KEY
    if (!stripeSecret) return res.status(500).send('Stripe not configured')

    const StripeLib = new Stripe(stripeSecret)
    const sig = req.headers['stripe-signature']
    let event
    try {
      event = StripeLib.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET || '')
    } catch (err) {
      console.error('Stripe webhook signature verification failed', err.message)
      return res.status(400).send(`Webhook Error: ${err.message}`)
    }

    // Handle the event types we care about
    if (event.type === 'payment_intent.succeeded') {
      const paymentIntent = event.data.object
      const metadata = paymentIntent.metadata || {}
      const orderId = metadata.orderId
      if (orderId) {
        const order = await Order.findById(orderId)
        if (order) {
          order.paymentStatus = 'completed'
          order.paymentId = paymentIntent.id
          order.status = 'confirmed'
          order.statusUpdates.push({ status: 'payment_completed', message: 'Stripe payment succeeded' })
          await order.save()
        }
      }
    }

    res.json({ received: true })
  } catch (error) {
    next(error)
  }
}
