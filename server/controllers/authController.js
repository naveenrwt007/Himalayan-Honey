import crypto from 'crypto'
import User from '../models/User.js'
import { generateToken } from '../utils/generateToken.js'

export const register = async (req, res, next) => {
  try {
    const { name, email, password, confirmPassword, phone } = req.body

    if (!name || !email || !password || !confirmPassword) {
      return res.status(400).json({ message: 'All required fields must be filled' })
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match' })
    }

    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(409).json({ message: 'Email already registered' })
    }

    const user = await User.create({
      name,
      email,
      password,
      phone,
      isEmailVerified: false,
    })

    const token = generateToken(user._id)
    res.status(201).json({
      message: 'User registered successfully',
      token,
      user,
    })
  } catch (error) {
    next(error)
  }
}

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' })
    }

    const user = await User.findOne({ email }).select('+password')
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }

    const token = generateToken(user._id)
    res.json({
      message: 'Login successful',
      token,
      user,
    })
  } catch (error) {
    next(error)
  }
}

export const logout = async (req, res) => {
  res.json({ message: 'Logout successful' })
}

export const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body
    if (!email) {
      return res.status(400).json({ message: 'Email is required' })
    }

    const user = await User.findOne({ email })
    if (!user) {
      return res.status(404).json({ message: 'No user found with that email' })
    }

    const resetToken = crypto.randomBytes(20).toString('hex')
    user.resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex')
    user.resetPasswordExpire = Date.now() + 1000 * 60 * 30
    await user.save({ validateBeforeSave: false })

    res.json({
      message: 'Password reset token generated',
      resetToken,
    })
  } catch (error) {
    next(error)
  }
}

export const googleAuth = async (req, res) => {
  res.json({ message: 'Google OAuth endpoint placeholder' })
}
