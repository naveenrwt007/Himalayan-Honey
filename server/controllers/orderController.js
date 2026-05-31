import Order from '../models/Order.js'
import Cart from '../models/Cart.js'
import Product from '../models/Product.js'

export const createOrder = async (req, res, next) => {
  try {
    const { shippingAddress, paymentMethod, items = [] } = req.body
    if (!shippingAddress || !paymentMethod || items.length === 0) {
      return res.status(400).json({ message: 'Order details are incomplete' })
    }

    const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0)
    const order = await Order.create({
      user: req.userId,
      items,
      shippingAddress,
      paymentMethod,
      subtotal,
      shippingCost: 0,
      taxAmount: 0,
      totalAmount: subtotal,
      status: 'pending',
    })

    const cart = await Cart.findOne({ user: req.userId })
    if (cart) {
      cart.items = []
      cart.coupon = undefined
      await cart.save()
    }

    for (const item of items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -(item.quantity || 1) },
      })
    }

    res.status(201).json({ message: 'Order created', order })
  } catch (error) {
    next(error)
  }
}

export const getUserOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.userId }).sort({ createdAt: -1 })
    res.json(orders)
  } catch (error) {
    next(error)
  }
}

export const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, user: req.userId })
    if (!order) return res.status(404).json({ message: 'Order not found' })
    res.json(order)
  } catch (error) {
    next(error)
  }
}

export const cancelOrder = async (req, res, next) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, user: req.userId })
    if (!order) return res.status(404).json({ message: 'Order not found' })

    if (order.status !== 'pending') {
      return res.status(400).json({ message: 'Only pending orders can be cancelled' })
    }

    order.status = 'cancelled'
    await order.save()
    res.json({ message: 'Order cancelled', order })
  } catch (error) {
    next(error)
  }
}

export const getAllOrdersAdmin = async (req, res, next) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 })
    res.json(orders)
  } catch (error) {
    next(error)
  }
}

export const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body
    const order = await Order.findById(req.params.id)
    if (!order) return res.status(404).json({ message: 'Order not found' })

    order.status = status
    await order.save()
    res.json({ message: 'Order status updated', order })
  } catch (error) {
    next(error)
  }
}
