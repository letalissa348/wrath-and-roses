import { useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { useTheme } from '@/lib/theme'
import { useI18n, LOCALES } from '@/lib/i18n'
import { useCurrency, CURRENCIES } from '@/lib/currency'
import { getCart } from '@/lib/cart'
import { RoseIcon } from '@/components/icons'

export function SiteHeader() {
  const { theme, toggleTheme } = useTheme()
  const { t, locale, setLocale } = useI18n()
  const { currency, setCurrency } = useCurrency()
  const [cartCount, setCartCount] = useState(0)

  useEffect(() => {
    const update = () => setCartCount(getCart().reduce((n, c) => n + c.quantity, 0))
    update()
    window.addEventListener('wr-cart-update', update)
    window.addEventListener('storage', update)
    return () => {
      window.removeEventListener('wr-cart-update', update)
      window.removeEventListener('storage', update)
    }
  }, [])

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur"
      style={{ borderColor: 'var(--border-color)', background: 'color-mix(in srgb, var(--bg) 88%, transparent)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-4 flex-wrap">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <RoseIcon className="w-6 h-6 text-[var(--accent)]" />
          <span className="font-display text-xl tracking-wide wr-gold-text">Wrath &amp; Rose</span>
        </Link>

        <nav className="flex items-center gap-4 text-sm flex-1 flex-wrap">
          <Link to="/" className="hover:text-[var(--gold)] transition-colors">
            {t('nav_home')}
          </Link>
          <Link to="/store" className="hover:text-[var(--gold)] transition-colors">
            {t('nav_store')}
          </Link>
          <Link to="/library" className="hover:text-[var(--gold)] transition-colors">
            {t('nav_library')}
          </Link>
          <Link to="/publisher" className="hover:text-[var(--gold)] transition-colors">
            {t('nav_publisher')}
          </Link>
          <Link to="/admin" className="hover:text-[var(--gold)] transition-colors">
            {t('nav_admin')}
          </Link>
        </nav>

        <div className="flex items-center gap-3 text-xs">
          <select
            aria-label={t('language')}
            value={locale}
            onChange={(e) => setLocale(e.target.value as any)}
            className="wr-card rounded px-2 py-1 text-[var(--text)]"
          >
            {LOCALES.map((l) => (
              <option key={l.code} value={l.code}>
                {l.label}
              </option>
            ))}
          </select>

          <select
            aria-label={t('currency')}
            value={currency}
            onChange={(e) => setCurrency(e.target.value as any)}
            className="wr-card rounded px-2 py-1 text-[var(--text)]"
          >
            {CURRENCIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <button
            onClick={toggleTheme}
            className="wr-card rounded px-2 py-1"
            aria-label={theme === 'dark' ? t('light_mode') : t('dark_mode')}
          >
            {theme === 'dark' ? '☀' : '🌙'}
          </button>

          <Link to="/cart" className="wr-card rounded px-3 py-1 relative">
            {t('cart')}
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-[var(--accent)] text-white rounded-full text-[10px] w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          <Link to="/account" className="wr-card rounded px-3 py-1">
            {t('login')}
          </Link>
        </div>
      </div>
    </header>
  )
}
