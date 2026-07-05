import { useEffect, useState } from 'react'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useI18n } from '@/lib/i18n'
import { useCurrency } from '@/lib/currency'
import { getCart, clearCart, type CartItem } from '@/lib/cart'
import { placeOrder, getBooks } from '@/server/books.functions'

export const Route = createFileRoute('/checkout/')({
  loader: async () => ({ books: await getBooks() }),
  component: CheckoutPage,
})

const PAYMENT_METHODS = [
  { id: 'edahabia', label: 'Carte Edahabia (Algeria Gold Card)' },
  { id: 'visa', label: 'Visa' },
  { id: 'mastercard', label: 'Mastercard' },
  { id: 'paypal', label: 'PayPal' },
] as const

function CheckoutPage() {
  const { books } = Route.useLoaderData()
  const { t } = useI18n()
  const { currency, format } = useCurrency()
  const navigate = useNavigate()
  const [items, setItems] = useState<CartItem[]>([])
  const [email, setEmail] = useState('')
  const [method, setMethod] = useState<(typeof PAYMENT_METHODS)[number]['id']>('visa')
  const [placing, setPlacing] = useState(false)

  useEffect(() => setItems(getCart()), [])

  const priceKey = currency === 'DZD' ? 'priceDzd' : currency === 'EUR' ? 'priceEur' : 'priceUsd'
  const total = items.reduce((sum, item) => {
    const book = books.find((b) => b.id === item.bookId)
    return sum + (book ? Number(book[priceKey]) * item.quantity : 0)
  }, 0)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setPlacing(true)
    try {
      await placeOrder({
        data: {
          customerEmail: email,
          currency,
          paymentMethod: method,
          items: items.map((item) => {
            const book = books.find((b) => b.id === item.bookId)
            return {
              bookId: item.bookId,
              format: item.format,
              unitPrice: book ? Number(book[priceKey]) : 0,
              quantity: item.quantity,
            }
          }),
        },
      })
      clearCart()
      navigate({ to: '/checkout/success' })
    } finally {
      setPlacing(false)
    }
  }

  if (items.length === 0) {
    return <p className="max-w-lg mx-auto px-6 py-20 text-center text-[var(--text-muted)]">Your cart is empty.</p>
  }

  return (
    <div className="max-w-xl mx-auto px-6 py-14">
      <h1 className="font-display text-3xl wr-gold-text mb-8">{t('checkout')}</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="wr-card rounded-2xl p-5">
          <p className="text-sm text-[var(--text-muted)] mb-2">Order total ({currency})</p>
          <p className="font-display text-3xl">
            {currency === 'DZD' ? 'DA' : currency === 'EUR' ? '€' : '$'} {total.toFixed(2)}
          </p>
        </div>

        <label className="block text-sm">
          Email
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mt-1 bg-transparent border border-[var(--border-color)] rounded px-3 py-2"
          />
        </label>

        <div>
          <p className="text-sm mb-2">Payment Method</p>
          <div className="grid gap-2">
            {PAYMENT_METHODS.map((m) => (
              <label
                key={m.id}
                className={`wr-card rounded-xl px-4 py-3 flex items-center gap-3 cursor-pointer ${
                  method === m.id ? 'border-[var(--accent)]' : ''
                }`}
              >
                <input
                  type="radio"
                  name="method"
                  checked={method === m.id}
                  onChange={() => setMethod(m.id)}
                />
                {m.label}
              </label>
            ))}
          </div>
        </div>

        <button
          disabled={placing}
          className="w-full px-6 py-3 rounded-full bg-[var(--accent)] text-white wr-glow disabled:opacity-50"
        >
          {placing ? 'Processing…' : t('buy_now')}
        </button>
      </form>
    </div>
  )
}
