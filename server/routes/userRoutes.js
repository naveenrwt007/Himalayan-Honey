import express from 'express'
import { authMiddleware } from '../middleware/authMiddleware.js'
import {
  getProfile,
  updateProfile,
  addAddress,
  updateAddress,
  removeAddress,
  getWishlist,
  addToWishlist,
  removeFromWishlist,
} from '../controllers/userController.js'

const router = express.Router()

router.get('/profile', authMiddleware, getProfile)
router.put('/profile', authMiddleware, updateProfile)
router.post('/addresses', authMiddleware, addAddress)
router.put('/addresses/:addressId', authMiddleware, updateAddress)
router.delete('/addresses/:addressId', authMiddleware, removeAddress)
router.get('/wishlist', authMiddleware, getWishlist)
router.post('/wishlist/:productId', authMiddleware, addToWishlist)
router.delete('/wishlist/:productId', authMiddleware, removeFromWishlist)

export default router
