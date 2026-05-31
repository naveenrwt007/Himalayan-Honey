import express from 'express'
import { authMiddleware } from '../middleware/authMiddleware.js'
import {
  createRazorpayOrder,
  verifyRazorpayPayment,
  createStripeIntent,
  getPaymentDetails,
} from '../controllers/paymentController.js'

const router = express.Router()

router.post('/razorpay/create-order', authMiddleware, createRazorpayOrder)
router.post('/razorpay/verify', authMiddleware, verifyRazorpayPayment)
router.post('/stripe/create-intent', authMiddleware, createStripeIntent)
router.get('/:orderId', authMiddleware, getPaymentDetails)

export default router
