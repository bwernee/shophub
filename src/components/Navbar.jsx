import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useTheme } from '../context/ThemeContext'
import { useState, useEffect } from 'react'

export default function Navbar({ searchQuery, onSearchChange }) {
  const { cartCount } = useCart()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const q = searchParams.get('q') ?? ''
  const [mobileOpen, setMobileOpen] = useState(false)
  const [localQuery, setLocalQuery] = useState(searchQuery ?? q)

  useEffect(() => {
    setLocalQuery(searchQuery ?? q)
  }, [searchQuery, q])

  const handleSearch = (e) => {
    e.preventDefault()
    onSearchChange?.(localQuery)
    navigate(localQuery ? `/shop?q=${encodeURIComponent(localQuery)}` : '/shop')
  }

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-gray-900 dark:text-white">
            <span className="text-2xl">🛒</span>
            ShopHub
          </Link>

          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-8">
            <input
              type="search"
              placeholder="Search products..."
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              className="w-full px-4 py-2 rounded-l-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-r-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
            >
              Search
            </button>
          </form>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
            <Link
              to="/cart"
              className="relative p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
            >
              <span className="text-xl">🛒</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-xs text-white font-medium">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </Link>
            <Link
              to="/login"
              className="hidden sm:inline px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
            >
              Login
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg bg-gray-100 dark:bg-gray-800"
            >
              {mobileOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 dark:border-gray-700">
            <form onSubmit={handleSearch} className="mb-4">
              <input
                type="search"
                placeholder="Search..."
                value={localQuery}
                onChange={(e) => setLocalQuery(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white"
              />
              <button type="submit" className="mt-2 w-full py-2 rounded-lg bg-indigo-600 text-white">
                Search
              </button>
            </form>
            <Link to="/shop" className="block py-2 text-gray-700 dark:text-gray-300" onClick={() => setMobileOpen(false)}>
              Shop
            </Link>
            <Link to="/wishlist" className="block py-2 text-gray-700 dark:text-gray-300" onClick={() => setMobileOpen(false)}>
              Wishlist
            </Link>
            <Link to="/cart" className="block py-2 text-gray-700 dark:text-gray-300" onClick={() => setMobileOpen(false)}>
              Cart ({cartCount})
            </Link>
            <Link to="/login" className="block py-2 text-gray-700 dark:text-gray-300" onClick={() => setMobileOpen(false)}>
              Login
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
