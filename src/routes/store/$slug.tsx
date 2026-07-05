import { useState } from 'react'
import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { getBookBySlug, getBooks, submitReview } from '@/server/books.functions'
import { useI18n } from '@/lib/i18n'
import { useCurrency } from '@/lib/currency'
import { addToCart, toggleWishlist } from '@/lib/cart'
import { BookCard } from '@/components/BookCard'
import { CrestDivider } from '@/components/icons'

export const Route = createFileRoute('/store/$slug')({
  loader: async ({ params }) => {
    const data = await getBookBySlug({ data: { slug: params.slug } })
    if (!data) throw notFound()
    const all = await getBooks()
    return { ...data, related: all.filter((b) => b.id !== data.book.id).slice(0, 4) }
  },
  component: BookDetail,
})

const FORMATS = ['epub', 'pdf', 'doc'] as const

function BookDetail() {
  const { book, chapters, reviews, related } = Route.useLoaderData()
  const { t } = useI18n()
  const { format } = useCurrency()
  const [selectedFormat, setSelectedFormat] = useState<(typeof FORMATS)[number] | 'print'>('epub')
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [userName, setUserName] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [localReviews, setLocalReviews] = useState(reviews)

  const previewChapter = chapters.find((c) => c.isPreview)

  const handleAddToCart = () => {
    addToCart({
      bookId: book.id,
      slug: book.slug,
      title: book.title,
      coverUrl: book.coverUrl,
      format: selectedFormat,
      quantity: 1,
    })
  }

  const handleReview = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!userName.trim()) return
    setSubmitting(true)
    try {
      const review = await submitReview({
        data: { bookId: book.id, userName, rating, comment },
      })
      setLocalReviews([review, ...localReviews])
      setComment('')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-14">
      <div className="grid md:grid-cols-[320px_1fr] gap-10">
        <div>
          <div className="wr-card rounded-2xl overflow-hidden aspect-[3/4] mb-4">
            <img src={book.coverUrl} alt={book.title} className="w-full h-full object-cover" />
          </div>
          <button
            onClick={() => toggleWishlist(book.id)}
            className="w-full mb-2 border border-[var(--gold)] text-[var(--gold)] rounded-full py-2 text-sm hover:bg-[var(--gold)] hover:text-black transition"
          >
            {t('add_to_wishlist')}
          </button>
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest text-[var(--gold)] mb-2">{book.category}</p>
          <h1 className="font-display text-4xl mb-2">{book.title}</h1>
          <p className="text-[var(--text-muted)] mb-4">by {book.author}</p>
          <p className="mb-6 leading-relaxed">{book.synopsis}</p>

          <div className="flex items-center gap-2 mb-6 text-sm text-[var(--gold)]">
            ★ {Number(book.ratingAvg).toFixed(1)} · {book.ratingCount} {t('reviews').toLowerCase()}
          </div>

          <div className="wr-card rounded-2xl p-6 mb-6">
            <p className="text-sm mb-3 text-[var(--text-muted)]">{t('price')}: {format(book)}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {FORMATS.map((f) => (
                <button
                  key={f}
                  onClick={() => setSelectedFormat(f)}
                  className={`px-3 py-1 rounded-full text-xs uppercase border ${
                    selectedFormat === f
                      ? 'bg-[var(--accent)] border-[var(--accent)] text-white'
                      : 'border-[var(--border-color)]'
                  }`}
                >
                  {f}
                </button>
              ))}
              {book.hasPrintEdition && (
                <button
                  onClick={() => setSelectedFormat('print')}
                  className={`px-3 py-1 rounded-full text-xs uppercase border ${
                    selectedFormat === 'print'
                      ? 'bg-[var(--accent)] border-[var(--accent)] text-white'
                      : 'border-[var(--border-color)]'
                  }`}
                >
                  print
                </button>
              )}
            </div>
            <div className="flex gap-3 flex-wrap">
              <button
                onClick={handleAddToCart}
                className="px-6 py-2 rounded-full border border-[var(--gold)] text-[var(--gold)] hover:bg-[var(--gold)] hover:text-black transition text-sm"
              >
                {t('add_to_cart')}
              </button>
              <Link
                to="/cart"
                onClick={handleAddToCart}
                className="px-6 py-2 rounded-full bg-[var(--accent)] text-white text-sm wr-glow"
              >
                {t('buy_now')}
              </Link>
              {previewChapter && (
                <Link
                  to="/read/$slug/$index"
                  params={{ slug: book.slug, index: String(previewChapter.index) }}
                  className="px-6 py-2 rounded-full border border-[var(--border-color)] text-sm"
                >
                  {t('read_now')}
                </Link>
              )}
            </div>
          </div>

          <CrestDivider />

          <section className="mb-10">
            <h2 className="font-display text-2xl mb-4">{t('reviews')}</h2>
            <form onSubmit={handleReview} className="wr-card rounded-2xl p-4 mb-6 space-y-3">
              <input
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Your name"
                required
                className="w-full bg-transparent border border-[var(--border-color)] rounded px-3 py-2 text-sm"
              />
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    type="button"
                    key={n}
                    onClick={() => setRating(n)}
                    className={n <= rating ? 'text-[var(--gold)]' : 'text-[var(--text-muted)]'}
                  >
                    ★
                  </button>
                ))}
              </div>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your thoughts..."
                className="w-full bg-transparent border border-[var(--border-color)] rounded px-3 py-2 text-sm"
                rows={3}
              />
              <button
                disabled={submitting}
                className="px-5 py-2 rounded-full bg-[var(--accent)] text-white text-sm disabled:opacity-50"
              >
                {submitting ? '...' : 'Submit Review'}
              </button>
            </form>

            <div className="space-y-4">
              {localReviews.length === 0 && (
                <p className="text-sm text-[var(--text-muted)]">No reviews yet. Be the first.</p>
              )}
              {localReviews.map((r) => (
                <div key={r.id} className="wr-card rounded-xl p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium">{r.userName}</span>
                    <span className="text-[var(--gold)] text-sm">{'★'.repeat(r.rating)}</span>
                  </div>
                  <p className="text-sm text-[var(--text-muted)]">{r.comment}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl mb-6">{t('related_books')}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {related.map((b) => (
              <BookCard key={b.id} book={b} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
