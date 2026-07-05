import { useEffect, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import {
  login,
  signup,
  logout,
  getUser,
  oauthLogin,
  handleAuthCallback,
  AuthError,
  MissingIdentityError,
  onAuthChange,
} from '@netlify/identity'
import { useI18n } from '@/lib/i18n'
import { CrestDivider } from '@/components/icons'

export const Route = createFileRoute('/account')({
  component: AccountPage,
})

function AccountPage() {
  const { t } = useI18n()
  const [user, setUser] = useState<Awaited<ReturnType<typeof getUser>>>(null)
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    getUser().then(setUser)
    handleAuthCallback().then((result) => {
      if (result?.user) setUser(result.user)
    })
    const unsubscribe = onAuthChange((_event, u) => setUser(u))
    return unsubscribe
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setMessage('')
    try {
      if (mode === 'login') {
        const u = await login(email, password)
        setUser(u)
      } else {
        const u = await signup(email, password, { full_name: name })
        if (u.emailVerified) {
          setUser(u)
        } else {
          setMessage('Check your email to confirm your account.')
        }
      }
    } catch (err) {
      if (err instanceof MissingIdentityError) {
        setMessage('Identity is not enabled yet. Run "netlify dev" locally or deploy to activate accounts.')
      } else if (err instanceof AuthError) {
        setMessage(err.message)
      } else {
        setMessage('Something went wrong.')
      }
    } finally {
      setBusy(false)
    }
  }

  if (user) {
    return (
      <div className="max-w-md mx-auto px-6 py-20 text-center">
        <h1 className="font-display text-3xl wr-gold-text mb-4">Welcome, {user.userMetadata?.full_name ?? user.email}</h1>
        <CrestDivider />
        <button
          onClick={async () => {
            await logout()
            setUser(null)
          }}
          className="mt-6 px-6 py-3 rounded-full border border-[var(--gold)] text-[var(--gold)] hover:bg-[var(--gold)] hover:text-black transition"
        >
          {t('logout')}
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-md mx-auto px-6 py-16">
      <h1 className="font-display text-3xl wr-gold-text text-center mb-2">
        {mode === 'login' ? t('login') : t('signup')}
      </h1>
      <CrestDivider />

      <form onSubmit={handleSubmit} className="wr-card rounded-2xl p-6 space-y-4">
        {mode === 'signup' && (
          <input
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-transparent border border-[var(--border-color)] rounded px-3 py-2"
          />
        )}
        <input
          type="email"
          required
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-transparent border border-[var(--border-color)] rounded px-3 py-2"
        />
        <input
          type="password"
          required
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full bg-transparent border border-[var(--border-color)] rounded px-3 py-2"
        />
        {message && <p className="text-sm text-[var(--accent)]">{message}</p>}
        <button
          disabled={busy}
          className="w-full px-6 py-3 rounded-full bg-[var(--accent)] text-white wr-glow disabled:opacity-50"
        >
          {busy ? '…' : mode === 'login' ? t('login') : t('signup')}
        </button>
      </form>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <button onClick={() => oauthLogin('google')} className="wr-card rounded-full py-2 text-sm">
          Continue with Google
        </button>
        <button
          onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
          className="wr-card rounded-full py-2 text-sm"
        >
          {mode === 'login' ? t('signup') : t('login')}
        </button>
      </div>
    </div>
  )
}
