import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'

import '../styles.css'
import { ThemeProvider } from '@/lib/theme'
import { I18nProvider } from '@/lib/i18n'
import { CurrencyProvider } from '@/lib/currency'
import { SiteHeader } from '@/components/SiteHeader'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Wrath & Rose — Dark Romance Reading & Bookstore',
      },
      {
        name: 'description',
        content:
          'Wrath & Rose: a premium dark romance reading platform and bookstore, blending gothic elegance with cinematic storytelling.',
      },
    ],
    links: [
      {
        rel: 'preconnect',
        href: 'https://fonts.googleapis.com',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,500&family=Jost:wght@300;400;500;600&display=swap',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <ThemeProvider>
          <I18nProvider>
            <CurrencyProvider>
              <div className="min-h-screen flex flex-col">
                <SiteHeader />
                <main className="flex-1">{children}</main>
                <SiteFooter />
              </div>
            </CurrencyProvider>
          </I18nProvider>
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  )
}

function SiteFooter() {
  return (
    <footer
      className="border-t py-8 mt-16 text-center text-sm"
      style={{ borderColor: 'var(--border-color)', color: 'var(--text-muted)' }}
    >
      <p className="font-display text-lg wr-gold-text mb-1">Wrath &amp; Rose</p>
      <p>Every rose has thorns. Every vow, a bullet waiting to be fired.</p>
    </footer>
  )
}
