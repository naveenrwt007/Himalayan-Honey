import express from 'express'
import { authMiddleware, optionalAuth } from '../middleware/authMiddleware.js'
import { getProducts, getProductById, addReview } from '../controllers/productController.js'

const router = express.Router()

router.get('/', optionalAuth, getProducts)
router.get('/:id', optionalAuth, getProductById)
router.post('/:id/review', authMiddleware, addReview)

export default router
