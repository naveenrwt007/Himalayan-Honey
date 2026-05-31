import express from 'express'
import { authMiddleware, adminMiddleware } from '../middleware/authMiddleware.js'
import {
  createOrder,
  getUserOrders,
  getOrderById,
  cancelOrder,
  getAllOrdersAdmin,
  updateOrderStatus,
} from '../controllers/orderController.js'

const router = express.Router()

router.post('/', authMiddleware, createOrder)
router.get('/', authMiddleware, getUserOrders)
router.put('/:id/cancel', authMiddleware, cancelOrder)
router.get('/admin/all', authMiddleware, adminMiddleware, getAllOrdersAdmin)
router.put('/admin/:id/status', authMiddleware, adminMiddleware, updateOrderStatus)
router.get('/:id', authMiddleware, getOrderById)

export default router
