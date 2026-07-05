import { useEffect, useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { getBooks } from '@/server/books.functions'
import { useI18n } from '@/lib/i18n'
import { getAllProgress, getFavoriteSlugs, toggleFavoriteSlug } from '@/lib/reader'
import { CrestDivider } from '@/components/icons'

export const Route = createFileRoute('/library')({
  loader: async () => ({ books: await getBooks() }),
  component: LibraryPage,
})

function LibraryPage() {
  const { books } = Route.useLoaderData()
  const { t } = useI18n()
  const [progress, setProgress] = useState<ReturnType<typeof getAllProgress>>([])
  const [favorites, setFavorites] = useState<string[]>([])

  useEffect(() => {
    setProgress(getAllProgress())
    setFavorites(getFavoriteSlugs())
    const update = () => setFavorites(getFavoriteSlugs())
    window.addEventListener('wr-favorites-update', update)
    return () => window.removeEventListener('wr-favorites-update', update)
  }, [])

  const continueReading = progress
    .map((p) => ({ p, book: books.find((b) => b.slug === p.slug) }))
    .filter((x) => x.book)

  const favoriteBooks = books.filter((b) => favorites.includes(b.slug))

  return (
    <div className="max-w-6xl mx-auto px-6 py-14">
      <h1 className="font-display text-4xl wr-gold-text text-center mb-2">{t('library_title')}</h1>
      <CrestDivider />

      <section className="mb-12">
        <h2 className="font-display text-2xl mb-4">{t('continue_reading')}</h2>
        {continueReading.length === 0 ? (
          <p className="text-sm text-[var(--text-muted)]">
            Nothing in progress yet.{' '}
            <Link to="/store" className="text-[var(--gold)] underline">
              Start a novel
            </Link>
            .
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {continueReading.map(({ p, book }) => (
              <Link
                key={p.slug}
                to="/read/$slug/$index"
                params={{ slug: p.slug, index: String(p.chapterIndex) }}
                className="wr-card rounded-xl p-4 flex gap-3 items-center"
              >
                <img src={book!.coverUrl} className="w-12 h-16 object-cover rounded" alt={book!.title} />
                <div className="flex-1">
                  <p className="font-medium">{book!.title}</p>
                  <div className="h-1.5 bg-black/30 rounded-full mt-2 overflow-hidden">
                    <div
                      className="h-full bg-[var(--accent)]"
                      style={{ width: `${Math.min(100, Math.max(2, p.scrollPercent))}%` }}
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="font-display text-2xl mb-4">{t('favorites')}</h2>
        {favoriteBooks.length === 0 ? (
          <p className="text-sm text-[var(--text-muted)]">No favorites yet — mark books while reading.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {favoriteBooks.map((book) => (
              <div key={book.id} className="wr-card rounded-xl overflow-hidden">
                <Link to="/store/$slug" params={{ slug: book.slug }}>
                  <img src={book.coverUrl} className="w-full aspect-[3/4] object-cover" alt={book.title} />
                </Link>
                <div className="p-3 flex items-center justify-between">
                  <p className="text-sm font-medium truncate">{book.title}</p>
                  <button onClick={() => toggleFavoriteSlug(book.slug)} className="text-[var(--accent)]">
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
