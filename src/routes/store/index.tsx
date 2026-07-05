import { createFileRoute } from '@tanstack/react-router'
import { getBooks } from '@/server/books.functions'
import { BookCard } from '@/components/BookCard'
import { useI18n } from '@/lib/i18n'
import { CrestDivider } from '@/components/icons'

export const Route = createFileRoute('/store/')({
  loader: async () => ({ books: await getBooks() }),
  component: StoreIndex,
})

function StoreIndex() {
  const { books } = Route.useLoaderData()
  const { t } = useI18n()

  return (
    <div className="max-w-7xl mx-auto px-6 py-14">
      <div className="text-center mb-4">
        <h1 className="font-display text-4xl wr-gold-text mb-2">{t('store_title')}</h1>
        <p className="text-[var(--text-muted)]">{t('store_subtitle')}</p>
      </div>
      <CrestDivider />

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 mt-10">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  )
}
