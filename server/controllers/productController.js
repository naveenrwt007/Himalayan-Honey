import Product from '../models/Product.js'

export const getProducts = async (req, res, next) => {
  try {
    const { category, search, sort, page = 1, limit = 12 } = req.query
    const query = {}

    if (category) {
      query.category = { $regex: category, $options: 'i' }
    }

    if (search) {
      query.$text = { $search: search }
    }

    let productsQuery = Product.find(query)

    if (sort === 'price-low') productsQuery = productsQuery.sort({ price: 1 })
    if (sort === 'price-high') productsQuery = productsQuery.sort({ price: -1 })
    if (sort === 'rating') productsQuery = productsQuery.sort({ rating: -1 })
    if (sort === 'newest') productsQuery = productsQuery.sort({ createdAt: -1 })

    const pageNumber = Number(page)
    const pageLimit = Number(limit)
    const skip = (pageNumber - 1) * pageLimit

    const total = await Product.countDocuments(query)
    const products = await productsQuery.skip(skip).limit(pageLimit)

    res.json({
      total,
      page: pageNumber,
      totalPages: Math.ceil(total / pageLimit),
      products,
    })
  } catch (error) {
    next(error)
  }
}

export const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json({ message: 'Product not found' })
    res.json(product)
  } catch (error) {
    next(error)
  }
}

export const addReview = async (req, res, next) => {
  try {
    const { rating, comment } = req.body
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json({ message: 'Product not found' })

    const alreadyReviewed = product.reviews.find(
      (review) => review.userId.toString() === req.userId.toString()
    )
    if (alreadyReviewed) {
      return res.status(400).json({ message: 'Product already reviewed' })
    }

    product.reviews.push({
      userId: req.userId,
      name: req.user.name,
      rating,
      comment,
    })

    product.rating = product.reviews.reduce((acc, review) => acc + review.rating, 0) / product.reviews.length
    await product.save()

    res.json({ message: 'Review added successfully', reviews: product.reviews })
  } catch (error) {
    next(error)
  }
}

export const createProduct = async (req, res, next) => {
  try {
    const product = await Product.create(req.body)
    res.status(201).json({ message: 'Product created', product })
  } catch (error) {
    next(error)
  }
}

export const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    if (!product) return res.status(404).json({ message: 'Product not found' })
    res.json({ message: 'Product updated', product })
  } catch (error) {
    next(error)
  }
}

export const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id)
    if (!product) return res.status(404).json({ message: 'Product not found' })
    res.json({ message: 'Product removed' })
  } catch (error) {
    next(error)
  }
}

export const getAdminProducts = async (req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 })
    res.json({ products })
  } catch (error) {
    next(error)
  }
}
