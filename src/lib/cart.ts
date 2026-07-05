export interface CartItem {
  bookId: number
  slug: string
  title: string
  coverUrl: string
  format: 'epub' | 'pdf' | 'doc' | 'print'
  quantity: number
}

const CART_KEY = 'wr-cart'
const WISHLIST_KEY = 'wr-wishlist'

function read<T>(key: string): T[] {
  if (typeof window === 'undefined') return []
  try {
    return JSON.parse(window.localStorage.getItem(key) ?? '[]')
  } catch {
    return []
  }
}

function write<T>(key: string, value: T[]) {
  window.localStorage.setItem(key, JSON.stringify(value))
  window.dispatchEvent(new Event('wr-cart-update'))
}

export function getCart(): CartItem[] {
  return read<CartItem>(CART_KEY)
}

export function addToCart(item: CartItem) {
  const cart = getCart()
  const existing = cart.find((c) => c.bookId === item.bookId && c.format === item.format)
  if (existing) {
    existing.quantity += item.quantity
  } else {
    cart.push(item)
  }
  write(CART_KEY, cart)
}

export function removeFromCart(bookId: number, format: string) {
  write(
    CART_KEY,
    getCart().filter((c) => !(c.bookId === bookId && c.format === format)),
  )
}

export function clearCart() {
  write(CART_KEY, [])
}

export function getWishlist(): number[] {
  return read<number>(WISHLIST_KEY)
}

export function toggleWishlist(bookId: number) {
  const list = getWishlist()
  const next = list.includes(bookId) ? list.filter((id) => id !== bookId) : [...list, bookId]
  write(WISHLIST_KEY, next)
}
