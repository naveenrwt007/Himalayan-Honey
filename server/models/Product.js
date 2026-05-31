import mongoose from 'mongoose'

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    default: 0
  },
  discount: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  category: {
    type: String,
    required: true,
    enum: ['Raw Honey', 'Flavored Honey', 'Comb Honey', 'Honey Specialty', 'Organic Certified']
  },
  subcategory: String,
  images: [{
    url: String,
    public_id: String
  }],
  videoUrl: String,
  stock: {
    type: Number,
    required: true,
    default: 0
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  reviews: [{
    userId: {
      type: mongoose.Schema.ObjectId,
      ref: 'User'
    },
    name: String,
    rating: Number,
    comment: String,
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  specifications: {
    weight: String,
    origin: String,
    harvestDate: Date,
    bestBefore: Date,
    purity: String,
    certification: [String]
  },
  tags: [String],
  sku: {
    type: String,
    unique: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  isNew: {
    type: Boolean,
    default: true
  },
  seoTitle: String,
  seoDescription: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true })

// Calculate discounted price
productSchema.methods.getDiscountedPrice = function() {
  return this.price - (this.price * this.discount / 100)
}

// Get average rating
productSchema.methods.getAverageRating = function() {
  if (this.reviews.length === 0) return 0
  const total = this.reviews.reduce((sum, review) => sum + review.rating, 0)
  return (total / this.reviews.length).toFixed(1)
}

// Create text index for search
productSchema.index({ name: 'text', description: 'text', tags: 'text' })

export default mongoose.model('Product', productSchema)
