import { useEffect, useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { useI18n } from '@/lib/i18n'
import { useCurrency } from '@/lib/currency'
import { getCart, removeFromCart, type CartItem } from '@/lib/cart'

export const Route = createFileRoute('/cart')({
  component: CartPage,
})

function CartPage() {
  const { t } = useI18n()
  const { currency } = useCurrency()
  const [items, setItems] = useState<CartItem[]>([])

  useEffect(() => {
    setItems(getCart())
    const update = () => setItems(getCart())
    window.addEventListener('wr-cart-update', update)
    return () => window.removeEventListener('wr-cart-update', update)
  }, [])

  return (
    <div className="max-w-3xl mx-auto px-6 py-14">
      <h1 className="font-display text-3xl wr-gold-text mb-8">{t('cart')}</h1>

      {items.length === 0 ? (
        <p className="text-[var(--text-muted)]">
          Your cart is empty.{' '}
          <Link to="/store" className="text-[var(--gold)] underline">
            Browse the store
          </Link>
          .
        </p>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div key={`${item.bookId}-${item.format}`} className="wr-card rounded-xl p-4 flex items-center gap-4">
              <img src={item.coverUrl} alt={item.title} className="w-14 h-20 object-cover rounded" />
              <div className="flex-1">
                <p className="font-medium">{item.title}</p>
                <p className="text-xs uppercase text-[var(--text-muted)]">
                  {item.format} × {item.quantity}
                </p>
              </div>
              <button
                onClick={() => removeFromCart(item.bookId, item.format)}
                className="text-[var(--accent)] text-sm"
              >
                Remove
              </button>
            </div>
          ))}

          <Link
            to="/checkout"
            className="block text-center mt-8 px-8 py-3 rounded-full bg-[var(--accent)] text-white wr-glow"
          >
            {t('checkout')} ({currency})
          </Link>
        </div>
      )}
    </div>
  )
}
