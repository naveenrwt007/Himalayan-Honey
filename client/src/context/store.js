import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      login: (user, token) => set({ user, token, isAuthenticated: true }),
      logout: () => set({ user: null, token: null, isAuthenticated: false }),
      setUser: (user) => set({ user }),
    }),
    { name: 'auth-store' }
  )
)

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      coupon: null,
      addItem: (product) => set((state) => {
        const exists = state.items.find(item => item.id === product.id)
        if (exists) {
          return {
            items: state.items.map(item =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + (product.quantity || 1) }
                : item
            )
          }
        }
        return { items: [...state.items, { ...product, quantity: 1 }] }
      }),
      removeItem: (productId) => set((state) => ({
        items: state.items.filter(item => item.id !== productId)
      })),
      updateQuantity: (productId, quantity) => set((state) => ({
        items: state.items.map(item =>
          item.id === productId ? { ...item, quantity } : item
        ).filter(item => item.quantity > 0)
      })),
      clearCart: () => set({ items: [], coupon: null }),
      setCoupon: (coupon) => set({ coupon }),
      getTotal: () => {
        const state = get()
        return state.items.reduce((total, item) => {
          const price = item.price || 0
          const discount = item.discount || 0
          const discountedPrice = price - (price * discount / 100)
          return total + (discountedPrice * item.quantity)
        }, 0)
      },
    }),
    { name: 'cart-store' }
  )
)

export const useProductStore = create((set) => ({
  products: [],
  setProducts: (products) => set({ products }),
}))
