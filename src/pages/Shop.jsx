import { useMemo, useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'
import CategoryFilter from '../components/CategoryFilter'
import LoadingSkeleton from '../components/LoadingSkeleton'

export default function Shop({ searchQuery, onSearchQueryChange }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const categoryFromUrl = searchParams.get('category') || 'all'
  const qFromUrl = searchParams.get('q') ?? ''
  const [category, setCategory] = useState(categoryFromUrl)
  const [priceSort, setPriceSort] = useState('') // '', 'asc', 'desc'
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState(searchQuery ?? qFromUrl ?? '')

  useEffect(() => {
    setCategory(categoryFromUrl)
  }, [categoryFromUrl])

  useEffect(() => {
    const next = searchQuery ?? qFromUrl ?? ''
    setQuery(next)
    if (qFromUrl && onSearchQueryChange) onSearchQueryChange(qFromUrl)
  }, [searchQuery, qFromUrl, onSearchQueryChange])

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(t)
  }, [])

  const handleCategoryChange = (cat) => {
    setCategory(cat)
    const next = new URLSearchParams()
    if (cat !== 'all') next.set('category', cat)
    if (query.trim()) next.set('q', query)
    setSearchParams(next)
  }

  const filteredAndSorted = useMemo(() => {
    let list = [...products]
    if (category !== 'all') list = list.filter((p) => p.category === category)
    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.description && p.description.toLowerCase().includes(q)) ||
          (p.category && p.category.toLowerCase().includes(q))
      )
    }
    if (priceSort === 'asc') list.sort((a, b) => a.price - b.price)
    if (priceSort === 'desc') list.sort((a, b) => b.price - a.price)
    return list
  }, [category, query, priceSort])

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Shop</h1>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="flex-1 max-w-md">
            <input
              type="search"
              placeholder="Search products..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
          <select
            value={priceSort}
            onChange={(e) => setPriceSort(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">Price: Any</option>
            <option value="asc">Price: Low to High</option>
            <option value="desc">Price: High to Low</option>
          </select>
        </div>

        <div className="mb-6">
          <CategoryFilter selected={category} onChange={handleCategoryChange} />
        </div>

        {loading ? (
          <LoadingSkeleton count={8} />
        ) : filteredAndSorted.length === 0 ? (
          <p className="text-center text-gray-500 dark:text-gray-400 py-12">No products match your filters.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredAndSorted.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
