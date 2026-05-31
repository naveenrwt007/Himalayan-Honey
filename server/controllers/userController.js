import User from '../models/User.js'
import Product from '../models/Product.js'

export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId)
    if (!user) return res.status(404).json({ message: 'User not found' })
    res.json(user)
  } catch (error) {
    next(error)
  }
}

export const updateProfile = async (req, res, next) => {
  try {
    const updates = { ...req.body }
    const user = await User.findByIdAndUpdate(req.userId, updates, {
      new: true,
      runValidators: true,
    })
    if (!user) return res.status(404).json({ message: 'User not found' })
    res.json({ message: 'Profile updated', user })
  } catch (error) {
    next(error)
  }
}

export const addAddress = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId)
    if (!user) return res.status(404).json({ message: 'User not found' })
    user.addresses.push(req.body)
    await user.save()
    res.json({ message: 'Address added', addresses: user.addresses })
  } catch (error) {
    next(error)
  }
}

export const updateAddress = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId)
    if (!user) return res.status(404).json({ message: 'User not found' })

    const address = user.addresses.id(req.params.addressId)
    if (!address) return res.status(404).json({ message: 'Address not found' })

    Object.assign(address, req.body)
    await user.save()
    res.json({ message: 'Address updated', address })
  } catch (error) {
    next(error)
  }
}

export const removeAddress = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId)
    if (!user) return res.status(404).json({ message: 'User not found' })

    user.addresses = user.addresses.filter((address) => address._id.toString() !== req.params.addressId)
    await user.save()
    res.json({ message: 'Address removed', addresses: user.addresses })
  } catch (error) {
    next(error)
  }
}

export const getWishlist = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId).populate('wishlist')
    if (!user) return res.status(404).json({ message: 'User not found' })
    res.json(user.wishlist)
  } catch (error) {
    next(error)
  }
}

export const addToWishlist = async (req, res, next) => {
  try {
    const { productId } = req.body
    const product = await Product.findById(productId)
    if (!product) return res.status(404).json({ message: 'Product not found' })

    const user = await User.findById(req.userId)
    if (!user) return res.status(404).json({ message: 'User not found' })

    if (!user.wishlist.includes(productId)) {
      user.wishlist.push(productId)
      await user.save()
    }

    res.json({ message: 'Added to wishlist', wishlist: user.wishlist })
  } catch (error) {
    next(error)
  }
}

export const removeFromWishlist = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId)
    if (!user) return res.status(404).json({ message: 'User not found' })

    user.wishlist = user.wishlist.filter((item) => item.toString() !== req.params.productId)
    await user.save()
    res.json({ message: 'Removed from wishlist', wishlist: user.wishlist })
  } catch (error) {
    next(error)
  }
}
