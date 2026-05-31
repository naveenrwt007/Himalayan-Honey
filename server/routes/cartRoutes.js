import express from 'express'
import { authMiddleware } from '../middleware/authMiddleware.js'
import { getCart, addToCart, updateCartItem, removeCartItem, applyCoupon } from '../controllers/cartController.js'

const router = express.Router()

router.get('/', authMiddleware, getCart)
router.post('/add', authMiddleware, addToCart)
router.put('/update/:itemId', authMiddleware, updateCartItem)
router.delete('/remove/:itemId', authMiddleware, removeCartItem)
router.post('/apply-coupon', authMiddleware, applyCoupon)

export default router
