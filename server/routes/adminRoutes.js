import express from 'express'
import { authMiddleware, adminMiddleware } from '../middleware/authMiddleware.js'
import { createProduct, getAdminProducts, updateProduct, deleteProduct } from '../controllers/productController.js'
import { getAllOrdersAdmin, updateOrderStatus } from '../controllers/orderController.js'
import { getAllUsers, createCoupon, getCoupons, getDashboardStats } from '../controllers/adminController.js'

const router = express.Router()

router.use(authMiddleware, adminMiddleware)

router.post('/products', createProduct)
router.get('/products', getAdminProducts)
router.put('/products/:id', updateProduct)
router.delete('/products/:id', deleteProduct)
router.get('/orders', getAllOrdersAdmin)
router.put('/orders/:id', updateOrderStatus)
router.get('/users', getAllUsers)
router.post('/coupons', createCoupon)
router.get('/coupons', getCoupons)
router.get('/analytics', getDashboardStats)

export default router
