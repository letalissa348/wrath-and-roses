import { useEffect, useMemo, useRef, useState } from 'react'
import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { getChapter } from '@/server/books.functions'
import { useI18n } from '@/lib/i18n'
import { getReaderPrefs, saveReaderPrefs, saveProgress, getProgressFor, type ReaderPrefs } from '@/lib/reader'

export const Route = createFileRoute('/read/$slug/$index')({
  loader: async ({ params }) => {
    const data = await getChapter({ data: { slug: params.slug, index: Number(params.index) } })
    if (!data) throw notFound()
    return data
  },
  component: ReaderPage,
})

const FONT_FAMILIES: Record<ReaderPrefs['fontFamily'], string> = {
  serif: 'var(--font-display)',
  sans: 'var(--font-body)',
  gothic: '"UnifrakturCook", "Cormorant Garamond", serif',
}

function ReaderPage() {
  const { book, chapter, chapters } = Route.useLoaderData()
  const { t } = useI18n()
  const [prefs, setPrefs] = useState<ReaderPrefs>({ fontSize: 18, fontFamily: 'serif', lineSpacing: 1.8 })
  const [showSettings, setShowSettings] = useState(false)
  const contentRef = useRef<HTMLDivElement>(null)
  const [search, setSearch] = useState('')

  useEffect(() => {
    setPrefs(getReaderPrefs())
    const existing = getProgressFor(book.slug)
    if (existing?.chapterIndex === chapter.index && contentRef.current) {
      contentRef.current.scrollTop = (existing.scrollPercent / 100) * contentRef.current.scrollHeight
    }
  }, [book.slug, chapter.index])

  useEffect(() => {
    saveReaderPrefs(prefs)
  }, [prefs])

  const handleScroll = () => {
    const el = contentRef.current
    if (!el) return
    const percent = (el.scrollTop / Math.max(el.scrollHeight - el.clientHeight, 1)) * 100
    saveProgress({ slug: book.slug, chapterIndex: chapter.index, scrollPercent: percent, updatedAt: Date.now() })
  }

  const currentIdx = chapters.findIndex((c) => c.id === chapter.id)
  const prevChapter = chapters[currentIdx - 1]
  const nextChapter = chapters[currentIdx + 1]

  const highlighted = useMemo(() => {
    if (!search.trim()) return chapter.content
    const re = new RegExp(`(${search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')
    return chapter.content.replace(re, '<mark>$1</mark>')
  }, [chapter.content, search])

  return (
    <div className="max-w-3xl mx-auto px-6 py-10 wr-page-turn">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
        <Link to="/store/$slug" params={{ slug: book.slug }} className="text-sm text-[var(--gold)]">
          ← {book.title}
        </Link>
        <button onClick={() => setShowSettings((s) => !s)} className="wr-card rounded-full px-4 py-1 text-sm">
          Aa
        </button>
      </div>

      {showSettings && (
        <div className="wr-card rounded-2xl p-5 mb-6 space-y-4 text-sm">
          <label className="block">
            {t('font_size')}: {prefs.fontSize}px
            <input
              type="range"
              min={14}
              max={28}
              value={prefs.fontSize}
              onChange={(e) => setPrefs({ ...prefs, fontSize: Number(e.target.value) })}
              className="w-full"
            />
          </label>
          <label className="block">
            {t('line_spacing')}: {prefs.lineSpacing}
            <input
              type="range"
              min={1.2}
              max={2.6}
              step={0.1}
              value={prefs.lineSpacing}
              onChange={(e) => setPrefs({ ...prefs, lineSpacing: Number(e.target.value) })}
              className="w-full"
            />
          </label>
          <div>
            <p className="mb-1">{t('font_style')}</p>
            <div className="flex gap-2">
              {(['serif', 'sans', 'gothic'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setPrefs({ ...prefs, fontFamily: f })}
                  className={`px-3 py-1 rounded-full border text-xs capitalize ${
                    prefs.fontFamily === f ? 'bg-[var(--accent)] border-[var(--accent)] text-white' : 'border-[var(--border-color)]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('search_in_book')}
            className="w-full bg-transparent border border-[var(--border-color)] rounded px-3 py-2"
          />
        </div>
      )}

      <h1 className="font-display text-3xl mb-8 text-center">{chapter.title}</h1>

      <div
        ref={contentRef}
        onScroll={handleScroll}
        className="max-h-[65vh] overflow-y-auto pr-2"
        style={{
          fontSize: `${prefs.fontSize}px`,
          lineHeight: prefs.lineSpacing,
          fontFamily: FONT_FAMILIES[prefs.fontFamily],
        }}
        dangerouslySetInnerHTML={{ __html: highlighted }}
      />

      <div className="flex justify-between mt-10 text-sm">
        {prevChapter ? (
          <Link to="/read/$slug/$index" params={{ slug: book.slug, index: String(prevChapter.index) }} className="text-[var(--gold)]">
            ← {prevChapter.title}
          </Link>
        ) : (
          <span />
        )}
        {nextChapter ? (
          <Link to="/read/$slug/$index" params={{ slug: book.slug, index: String(nextChapter.index) }} className="text-[var(--gold)]">
            {nextChapter.title} →
          </Link>
        ) : (
          <span />
        )}
      </div>
    </div>
  )
}
