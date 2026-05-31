import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_URL,
})

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/auth'
    }
    return Promise.reject(error)
  }
)

export const authService = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
}

export const productService = {
  getAll: (params) => api.get('/products', { params }),
  getById: (id) => api.get(`/products/${id}`),
  addReview: (id, data) => api.post(`/products/${id}/review`, data),
}

export const cartService = {
  getCart: () => api.get('/cart'),
  addItem: (data) => api.post('/cart/add', data),
  updateItem: (itemId, data) => api.put(`/cart/update/${itemId}`, data),
  removeItem: (itemId) => api.delete(`/cart/remove/${itemId}`),
  applyCoupon: (couponCode) => api.post('/cart/apply-coupon', { couponCode }),
}

export const orderService = {
  create: (data) => api.post('/orders', data),
  getAll: () => api.get('/orders'),
  getById: (id) => api.get(`/orders/${id}`),
  cancel: (id) => api.put(`/orders/${id}/cancel`),
}

export const paymentService = {
  razorpay: {
    createOrder: (data) => api.post('/payments/razorpay/create-order', data),
    verify: (data) => api.post('/payments/razorpay/verify', data),
  },
  stripe: {
    createIntent: (data) => api.post('/payments/stripe/create-intent', data),
  },
  getDetails: (orderId) => api.get(`/payments/${orderId}`),
}

export const userService = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
  addAddress: (data) => api.post('/users/addresses', data),
  getAddresses: () => api.get('/users/addresses'),
  updateAddress: (id, data) => api.put(`/users/addresses/${id}`, data),
  deleteAddress: (id) => api.delete(`/users/addresses/${id}`),
  getWishlist: () => api.get('/users/wishlist'),
  addToWishlist: (productId) => api.post(`/users/wishlist/${productId}`),
  removeFromWishlist: (productId) => api.delete(`/users/wishlist/${productId}`),
}

export const adminService = {
  products: {
    create: (data) => api.post('/admin/products', data),
    update: (id, data) => api.put(`/admin/products/${id}`, data),
    delete: (id) => api.delete(`/admin/products/${id}`),
  },
  orders: {
    getAll: () => api.get('/admin/orders'),
    update: (id, data) => api.put(`/admin/orders/${id}`, data),
  },
  users: {
    getAll: () => api.get('/admin/users'),
  },
  coupons: {
    create: (data) => api.post('/admin/coupons', data),
    getAll: () => api.get('/admin/coupons'),
  },
  analytics: {
    get: () => api.get('/admin/analytics'),
  },
}

export default api
