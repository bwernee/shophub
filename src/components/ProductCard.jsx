import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import toast from 'react-hot-toast'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const { isInWishlist, toggleWishlist } = useWishlist()
  const inWishlist = isInWishlist(product.id)

  const handleAddToCart = (e) => {
    e.preventDefault()
    addToCart(product)
    toast.success(`${product.name} added to cart`)
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    toggleWishlist(product)
    toast.success(inWishlist ? 'Removed from wishlist' : 'Added to wishlist')
  }

  const rating = product.rating?.rate ?? 0
  const stars = '★'.repeat(Math.round(rating)) + '☆'.repeat(5 - Math.round(rating))

  return (
    <Link
      to={`/product/${product.id}`}
      className="group block bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-lg hover:border-indigo-500 dark:hover:border-indigo-500 transition-all duration-300"
    >
      <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-gray-700">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <button
          onClick={handleWishlist}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 dark:bg-gray-800/90 shadow hover:bg-white dark:hover:bg-gray-700 transition"
          aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <span className={inWishlist ? 'text-red-500' : 'text-gray-500'}>{inWishlist ? '❤️' : '🤍'}</span>
        </button>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 dark:text-white truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
          {product.name}
        </h3>
        <p className="text-sm text-amber-500 dark:text-amber-400 mt-1" title={rating}>
          {stars} {rating}
        </p>
        <p className="mt-2 text-lg font-bold text-indigo-600 dark:text-indigo-400">${product.price.toFixed(2)}</p>
        <button
          onClick={handleAddToCart}
          className="mt-3 w-full py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition"
        >
          Add to Cart
        </button>
      </div>
    </Link>
  )
}
