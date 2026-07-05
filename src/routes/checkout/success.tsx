import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/checkout/success')({
  component: CheckoutSuccess,
})

function CheckoutSuccess() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center p-6">
      <div className="wr-card rounded-2xl p-12 text-center max-w-lg">
        <div className="text-5xl mb-6 text-[var(--gold)]">✦</div>
        <h1 className="font-display text-3xl wr-gold-text mb-4">Your Order is Sealed</h1>
        <p className="mb-8 text-[var(--text-muted)]">
          Thank you for your purchase. Your digital editions are ready in your library, and printed
          editions will be on their way soon.
        </p>
        <Link
          to="/library"
          className="inline-block px-6 py-3 rounded-full bg-[var(--accent)] text-white wr-glow"
        >
          Go to My Library
        </Link>
      </div>
    </div>
  )
}
