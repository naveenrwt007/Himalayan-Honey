import Cart from '../models/Cart.js'
import Product from '../models/Product.js'
import Coupon from '../models/Coupon.js'

export const getCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.userId }).populate('items.product')
    if (!cart) {
      cart = await Cart.create({ user: req.userId, items: [] })
    }
    res.json(cart)
  } catch (error) {
    next(error)
  }
}

export const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1 } = req.body
    const product = await Product.findById(productId)
    if (!product) return res.status(404).json({ message: 'Product not found' })

    let cart = await Cart.findOne({ user: req.userId })
    if (!cart) {
      cart = await Cart.create({ user: req.userId, items: [] })
    }

    const existingItem = cart.items.find((item) => item.product.toString() === productId)
    if (existingItem) {
      existingItem.quantity += quantity
      existingItem.price = product.price
      existingItem.discount = product.discount
    } else {
      cart.items.push({
        product: productId,
        quantity,
        price: product.price,
        discount: product.discount,
      })
    }

    await cart.save()
    res.json({ message: 'Item added to cart', cart })
  } catch (error) {
    next(error)
  }
}

export const updateCartItem = async (req, res, next) => {
  try {
    const { quantity } = req.body
    const cart = await Cart.findOne({ user: req.userId })
    if (!cart) return res.status(404).json({ message: 'Cart not found' })

    const item = cart.items.id(req.params.itemId)
    if (!item) return res.status(404).json({ message: 'Cart item not found' })

    item.quantity = Number(quantity)
    if (item.quantity <= 0) item.remove()

    await cart.save()
    res.json({ message: 'Cart updated', cart })
  } catch (error) {
    next(error)
  }
}

export const removeCartItem = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.userId })
    if (!cart) return res.status(404).json({ message: 'Cart not found' })

    cart.items = cart.items.filter((item) => item._id.toString() !== req.params.itemId)
    await cart.save()

    res.json({ message: 'Item removed from cart', cart })
  } catch (error) {
    next(error)
  }
}

export const applyCoupon = async (req, res, next) => {
  try {
    const { couponCode } = req.body
    const cart = await Cart.findOne({ user: req.userId }).populate('items.product')
    if (!cart) return res.status(404).json({ message: 'Cart not found' })

    const coupon = await Coupon.findOne({
      code: couponCode.toUpperCase(),
      isActive: true,
      validFrom: { $lte: new Date() },
      validTill: { $gte: new Date() },
    })

    if (!coupon) {
      return res.status(404).json({ message: 'Coupon not found or expired' })
    }

    const subtotal = cart.items.reduce((total, item) => {
      const discountedPrice = item.price - (item.price * item.discount) / 100
      return total + discountedPrice * item.quantity
    }, 0)

    let discountAmount = 0
    if (coupon.discountType === 'percentage') {
      discountAmount = (subtotal * coupon.discountValue) / 100
      if (coupon.maxDiscountAmount) discountAmount = Math.min(discountAmount, coupon.maxDiscountAmount)
    } else {
      discountAmount = coupon.discountValue
    }

    if (coupon.minOrderAmount && subtotal < coupon.minOrderAmount) {
      return res.status(400).json({ message: `Minimum order amount is ₹${coupon.minOrderAmount}` })
    }

    cart.coupon = {
      code: coupon.code,
      discountPercentage: coupon.discountType === 'percentage' ? coupon.discountValue : 0,
      discountAmount,
    }

    await cart.save()
    res.json({ message: 'Coupon applied', cart })
  } catch (error) {
    next(error)
  }
}
