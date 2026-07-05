import { createFileRoute, Link } from '@tanstack/react-router'
import { useI18n } from '@/lib/i18n'
import { RoseIcon, PistolIcon, CrestDivider } from '@/components/icons'

export const Route = createFileRoute('/')({
  component: Home,
})

const PETALS = Array.from({ length: 14 }, (_, i) => i)

function Home() {
  const { t } = useI18n()

  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        {PETALS.map((i) => (
          <span
            key={i}
            className="wr-petal text-[var(--accent)]"
            style={
              {
                left: `${(i * 7.3) % 100}%`,
                animationDuration: `${9 + (i % 6)}s`,
                animationDelay: `${i * 0.6}s`,
                '--drift': `${(i % 2 === 0 ? 1 : -1) * (30 + i * 4)}px`,
                fontSize: `${10 + (i % 4) * 4}px`,
                opacity: 0.7,
              } as React.CSSProperties
            }
          >
            ❋
          </span>
        ))}
      </div>

      <section className="relative min-h-[86vh] flex flex-col items-center justify-center text-center px-6 wr-fade-in">
        <div className="wr-rose-bloom flex items-center gap-4 mb-6 text-[var(--accent)]">
          <RoseIcon className="w-10 h-10" />
          <PistolIcon className="w-10 h-10 text-[var(--gold)]" />
          <RoseIcon className="w-10 h-10" />
        </div>

        <h1 className="font-display text-5xl sm:text-7xl wr-gold-text mb-4 tracking-wide">
          {t('welcome')}
        </h1>
        <p className="max-w-xl text-[var(--text-muted)] font-display text-lg italic mb-10">
          {t('tagline')}
        </p>

        <div className="flex gap-4 flex-wrap justify-center">
          <Link
            to="/store"
            className="px-8 py-3 rounded-full bg-[var(--accent)] text-white font-medium wr-glow hover:brightness-110 transition"
          >
            {t('enter')}
          </Link>
          <Link
            to="/library"
            className="px-8 py-3 rounded-full border border-[var(--gold)] text-[var(--gold)] hover:bg-[var(--gold)] hover:text-black transition"
          >
            {t('nav_library')}
          </Link>
        </div>

        <CrestDivider />
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-24 grid sm:grid-cols-3 gap-8 text-center">
        <Feature
          title="Read"
          desc="Immerse in a cinematic reading experience with adjustable fonts, spacing, and page-turn animation."
        />
        <Feature
          title="Collect"
          desc="Shop digital and printed editions, special collector bundles, and exclusive book merchandise."
        />
        <Feature
          title="Belong"
          desc="Follow authors, join discussions, share quotes, and build your reading legacy."
        />
      </section>
    </div>
  )
}

function Feature({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="wr-card rounded-2xl p-6">
      <h3 className="font-display text-2xl mb-2 text-[var(--gold)]">{title}</h3>
      <p className="text-sm text-[var(--text-muted)] leading-relaxed">{desc}</p>
    </div>
  )
}
