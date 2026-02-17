import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import toast from 'react-hot-toast'

export default function ProductDetails() {
  const { id } = useParams()
  const product = products.find((p) => p.id === Number(id))
  const { addToCart } = useCart()
  const { isInWishlist, toggleWishlist } = useWishlist()
  const [quantity, setQuantity] = useState(1)

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 dark:text-gray-400 mb-4">Product not found.</p>
          <Link to="/shop" className="text-indigo-600 dark:text-indigo-400 hover:underline">
            Back to Shop
          </Link>
        </div>
      </div>
    )
  }

  const rating = product.rating?.rate ?? 0
  const stars = '★'.repeat(Math.round(rating)) + '☆'.repeat(5 - Math.round(rating))
  const inWishlist = isInWishlist(product.id)

  const handleAddToCart = () => {
    addToCart(product, quantity)
    toast.success(`${product.name} (×${quantity}) added to cart`)
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <Link to="/shop" className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 mb-6">
          ← Back to Shop
        </Link>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-lg">
          <div className="aspect-square md:aspect-auto md:min-h-[400px] bg-gray-100 dark:bg-gray-700">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 md:p-8 flex flex-col">
            <div className="flex items-start justify-between gap-4">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                {product.name}
              </h1>
              <button
                onClick={() => {
                  toggleWishlist(product)
                  toast.success(inWishlist ? 'Removed from wishlist' : 'Added to wishlist')
                }}
                className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
                aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <span className={inWishlist ? 'text-red-500' : 'text-gray-500'}>{inWishlist ? '❤️' : '🤍'}</span>
              </button>
            </div>
            <p className="text-amber-500 dark:text-amber-400 mt-2">{stars} {rating} ({product.rating?.count ?? 0} reviews)</p>
            <p className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mt-2">${product.price.toFixed(2)}</p>
            <p className="text-gray-600 dark:text-gray-400 mt-4 flex-1">{product.description}</p>
            <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
              Category: <span className="capitalize font-medium text-gray-700 dark:text-gray-300">{product.category}</span>
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-6">
              <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600"
                >
                  −
                </button>
                <span className="px-4 py-2 min-w-[3rem] text-center font-medium text-gray-900 dark:text-white">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600"
                >
                  +
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                className="flex-1 min-w-[200px] py-3 px-6 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
