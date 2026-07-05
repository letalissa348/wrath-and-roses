import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { getAdminOverview, updateManuscriptStatus } from '@/server/books.functions'
import { useI18n } from '@/lib/i18n'
import { CrestDivider } from '@/components/icons'

export const Route = createFileRoute('/admin')({
  loader: async () => getAdminOverview(),
  component: AdminPage,
})

function AdminPage() {
  const data = Route.useLoaderData()
  const { t } = useI18n()
  const [manuscripts, setManuscripts] = useState(data.manuscripts)

  const handleStatus = async (id: number, status: 'approved' | 'rejected') => {
    const updated = await updateManuscriptStatus({ data: { id, status } })
    setManuscripts((prev) => prev.map((m) => (m.id === id ? updated : m)))
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-14">
      <h1 className="font-display text-4xl wr-gold-text text-center mb-2">{t('admin_dashboard')}</h1>
      <CrestDivider />

      <div className="grid sm:grid-cols-3 gap-4 mb-10">
        <Stat label="Books" value={data.totalBooks} />
        <Stat label="Orders" value={data.totalOrders} />
        <Stat label="Reviews" value={data.totalReviews} />
      </div>

      <section className="mb-10">
        <h2 className="font-display text-2xl mb-4">Revenue</h2>
        <div className="flex gap-4 flex-wrap">
          {Object.entries(data.revenueByCurrency).length === 0 && (
            <p className="text-sm text-[var(--text-muted)]">No sales yet.</p>
          )}
          {Object.entries(data.revenueByCurrency).map(([currency, total]) => (
            <div key={currency} className="wr-card rounded-xl px-6 py-4">
              <p className="text-xs text-[var(--text-muted)]">{currency}</p>
              <p className="font-display text-2xl">{total.toFixed(2)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-2xl mb-4">Recent Orders</h2>
        <div className="wr-card rounded-2xl divide-y" style={{ borderColor: 'var(--border-color)' }}>
          {data.recentOrders.length === 0 && (
            <p className="p-4 text-sm text-[var(--text-muted)]">No orders yet.</p>
          )}
          {data.recentOrders.map((o) => (
            <div key={o.id} className="p-4 flex items-center justify-between text-sm">
              <span>#{o.id} — {o.userId}</span>
              <span>
                {o.currency} {o.total} · {o.paymentMethod} · {o.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-display text-2xl mb-4">Manuscript Submissions</h2>
        <div className="space-y-3">
          {manuscripts.length === 0 && (
            <p className="text-sm text-[var(--text-muted)]">No submissions yet.</p>
          )}
          {manuscripts.map((m) => (
            <div key={m.id} className="wr-card rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="font-medium">{m.title}</p>
                  <p className="text-xs text-[var(--text-muted)]">
                    {m.authorName} · {m.authorEmail}
                  </p>
                </div>
                <span className="text-xs uppercase text-[var(--gold)]">{m.status}</span>
              </div>
              <p className="text-sm mb-3 text-[var(--text-muted)]">{m.synopsis}</p>
              {m.status === 'submitted' && (
                <div className="flex gap-2">
                  <button
                    onClick={() => handleStatus(m.id, 'approved')}
                    className="px-4 py-1 rounded-full bg-[var(--accent)] text-white text-xs"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleStatus(m.id, 'rejected')}
                    className="px-4 py-1 rounded-full border border-[var(--border-color)] text-xs"
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="wr-card rounded-2xl p-6 text-center">
      <p className="font-display text-4xl text-[var(--gold)]">{value}</p>
      <p className="text-sm text-[var(--text-muted)] mt-1">{label}</p>
    </div>
  )
}
