import { createContext, useContext, useReducer } from 'react'

const WishlistContext = createContext(null)

const wishlistReducer = (state, action) => {
  switch (action.type) {
    case 'ADD':
      if (state.some((i) => i.id === action.payload.id)) return state
      return [...state, action.payload]
    case 'REMOVE':
      return state.filter((i) => i.id !== action.payload)
    default:
      return state
  }
}

export function WishlistProvider({ children }) {
  const [wishlist, dispatch] = useReducer(wishlistReducer, [])

  const addToWishlist = (product) => dispatch({ type: 'ADD', payload: product })
  const removeFromWishlist = (id) => dispatch({ type: 'REMOVE', payload: id })
  const isInWishlist = (id) => wishlist.some((i) => i.id === id)
  const toggleWishlist = (product) =>
    isInWishlist(product.id) ? removeFromWishlist(product.id) : addToWishlist(product)

  return (
    <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist, isInWishlist, toggleWishlist }}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider')
  return ctx
}
