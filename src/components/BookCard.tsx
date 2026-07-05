import { Link } from '@tanstack/react-router'
import { useI18n } from '@/lib/i18n'
import { useCurrency } from '@/lib/currency'

export function BookCard({ book }: { book: any }) {
  const { t } = useI18n()
  const { format } = useCurrency()

  return (
    <Link
      to="/store/$slug"
      params={{ slug: book.slug }}
      className="wr-card rounded-2xl overflow-hidden group hover:wr-glow transition-shadow block"
    >
      <div className="aspect-[3/4] overflow-hidden bg-black/30">
        <img
          src={book.coverUrl}
          alt={book.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-4">
        <p className="text-xs uppercase tracking-widest text-[var(--gold)] mb-1">{book.category}</p>
        <h3 className="font-display text-xl mb-1 leading-snug">{book.title}</h3>
        <p className="text-xs text-[var(--text-muted)] mb-3">{book.author}</p>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">{format(book)}</span>
          <span className="text-xs text-[var(--gold)]">
            ★ {Number(book.ratingAvg).toFixed(1)} ({book.ratingCount})
          </span>
        </div>
      </div>
    </Link>
  )
}
