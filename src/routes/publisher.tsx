import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { submitManuscript } from '@/server/books.functions'
import { useI18n } from '@/lib/i18n'
import { CrestDivider } from '@/components/icons'

export const Route = createFileRoute('/publisher')({
  component: PublisherPage,
})

function PublisherPage() {
  const { t } = useI18n()
  const [form, setForm] = useState({ authorName: '', authorEmail: '', title: '', synopsis: '' })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await submitManuscript({ data: form })
      setSubmitted(true)
      setForm({ authorName: '', authorEmail: '', title: '', synopsis: '' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-14">
      <h1 className="font-display text-4xl wr-gold-text text-center mb-2">{t('publisher_dashboard')}</h1>
      <p className="text-center text-[var(--text-muted)] mb-4">
        Submit a manuscript for review by our publishing house, or manage printed editions and inventory.
      </p>
      <CrestDivider />

      {submitted && (
        <p className="wr-card rounded-xl p-4 mb-6 text-center text-[var(--gold)]">
          Manuscript received. Our editorial team will reach out by email.
        </p>
      )}

      <form onSubmit={handleSubmit} className="wr-card rounded-2xl p-6 space-y-4">
        <input
          required
          placeholder="Author name"
          value={form.authorName}
          onChange={(e) => setForm({ ...form, authorName: e.target.value })}
          className="w-full bg-transparent border border-[var(--border-color)] rounded px-3 py-2"
        />
        <input
          required
          type="email"
          placeholder="Author email"
          value={form.authorEmail}
          onChange={(e) => setForm({ ...form, authorEmail: e.target.value })}
          className="w-full bg-transparent border border-[var(--border-color)] rounded px-3 py-2"
        />
        <input
          required
          placeholder="Manuscript title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full bg-transparent border border-[var(--border-color)] rounded px-3 py-2"
        />
        <textarea
          required
          placeholder="Synopsis"
          rows={6}
          value={form.synopsis}
          onChange={(e) => setForm({ ...form, synopsis: e.target.value })}
          className="w-full bg-transparent border border-[var(--border-color)] rounded px-3 py-2"
        />
        <p className="text-xs text-[var(--text-muted)]">
          Manuscript file upload (PDF/DOC/DOCX) can be attached once cloud storage credentials are configured.
        </p>
        <button
          disabled={submitting}
          className="w-full px-6 py-3 rounded-full bg-[var(--accent)] text-white wr-glow disabled:opacity-50"
        >
          {submitting ? '…' : t('submit_manuscript')}
        </button>
      </form>
    </div>
  )
}
