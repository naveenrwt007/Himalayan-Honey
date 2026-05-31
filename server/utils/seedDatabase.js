import mongoose from 'mongoose'
import dotenv from 'dotenv'
import User from '../models/User.js'
import Product from '../models/Product.js'
import Coupon from '../models/Coupon.js'
import sampleData from '../sampleData.js'
import connectDB from '../config/database.js'

dotenv.config()

const seed = async () => {
  await connectDB()

  await Promise.all([
    User.deleteMany(),
    Product.deleteMany(),
    Coupon.deleteMany(),
  ])

  const adminUser = await User.create({
    name: 'Honey Admin',
    email: 'admin@honeyshop.com',
    password: 'admin1234',
    role: 'admin',
    isEmailVerified: true,
  })

  const products = await Product.insertMany(sampleData.products)
  const coupon = await Coupon.create({
    code: 'HONEY10',
    discountType: 'percentage',
    discountValue: 10,
    minOrderAmount: 500,
    maxDiscountAmount: 200,
    validFrom: new Date(),
    validTill: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30),
  })

  console.log('Seeding complete:')
  console.log('Admin user:', adminUser.email)
  console.log('Products created:', products.length)
  console.log('Coupon created:', coupon.code)
  process.exit(0)
}

seed().catch((error) => {
  console.error(error)
  process.exit(1)
})
