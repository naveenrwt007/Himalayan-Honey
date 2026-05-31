import mongoose from 'mongoose'

const cartSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  items: [{
    product: {
      type: mongoose.Schema.ObjectId,
      ref: 'Product',
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
      default: 1
    },
    price: Number,
    discount: Number,
    addedAt: {
      type: Date,
      default: Date.now
    }
  }],
  coupon: {
    code: String,
    discountPercentage: Number,
    discountAmount: Number
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true })

// Calculate cart total
cartSchema.methods.getCartTotal = function() {
  const subtotal = this.items.reduce((total, item) => {
    const price = item.price || 0
    const discount = item.discount || 0
    const discountedPrice = price - (price * discount / 100)
    return total + (discountedPrice * item.quantity)
  }, 0)
  
  const couponDiscount = this.coupon?.discountAmount || 0
  return subtotal - couponDiscount
}

export default mongoose.model('Cart', cartSchema)
