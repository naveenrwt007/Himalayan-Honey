import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { productService } from '../services/api'

const categories = ['Raw Honey', 'Flavored Honey', 'Comb Honey', 'Honey Specialty', 'Organic Certified']

export default function Shop() {
  const [searchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '')

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true)
      setError('')
      try {
        const params = {
          category: searchParams.get('category') || selectedCategory,
          search: searchParams.get('search') || '',
          page: 1,
          limit: 24,
        }
        const { data } = await productService.getAll(params)
        setProducts(data.products)
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to fetch products')
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [searchParams, selectedCategory])

  return (
    <div className="min-h-screen bg-light-cream py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between mb-10">
          <div>
            <h1 className="font-display text-4xl font-bold text-forest-green">Shop Our Collection</h1>
            <p className="text-gray-600 mt-2">Discover raw, organic, and specialty honey for every taste.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full border transition ${selectedCategory === category ? 'bg-honey-gold text-forest-green border-honey-gold' : 'bg-white text-forest-green border-transparent hover:border-honey-gold'}`}
              >
                {category}
              </button>
            ))}
            <button
              onClick={() => setSelectedCategory('')}
              className="px-4 py-2 rounded-full border border-honey-gold bg-white text-forest-green hover:bg-honey-gold hover:text-white transition"
            >
              All
            </button>
          </div>
        </div>

        {loading && <p className="text-gray-600">Loading products...</p>}
        {error && <p className="text-red-500">{error}</p>}

        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}

        {!loading && products.length === 0 && (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <h2 className="font-semibold text-2xl text-forest-green mb-2">No honey found</h2>
            <p className="text-gray-600">Try a different category or search term to discover more.</p>
          </div>
        )}
      </div>
    </div>
  )
}
