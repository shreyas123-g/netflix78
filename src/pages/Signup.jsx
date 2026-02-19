import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Signup() {
  const { signup } = useAuth()
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setIsSubmitting(true)
    try {
      await signup({ name, email, password })
      navigate('/login', { replace: true })
    } catch (err) {
      setError(err?.message ?? 'Signup failed.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-64px)] max-w-6xl items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-xl bg-white/5 p-6 ring-1 ring-white/10">
        <h1 className="text-2xl font-bold">Create your account</h1>
        <p className="mt-1 text-sm text-white/70">
          Accounts are securely stored on the backend for this demo.
        </p>

        {error ? (
          <div className="mt-4 rounded-md border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-200">
            {error}
          </div>
        ) : null}

        <form onSubmit={onSubmit} className="mt-5 space-y-4">
          <div>
            <label className="text-sm text-white/80">Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              autoComplete="name"
              className="mt-1 w-full rounded-md bg-black/40 px-3 py-2 text-sm outline-none ring-1 ring-white/10 placeholder:text-white/30 focus:ring-[#E50914]"
              placeholder="Your name"
              required
            />
          </div>
          <div>
            <label className="text-sm text-white/80">Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              autoComplete="email"
              className="mt-1 w-full rounded-md bg-black/40 px-3 py-2 text-sm outline-none ring-1 ring-white/10 placeholder:text-white/30 focus:ring-[#E50914]"
              placeholder="you@example.com"
              required
            />
          </div>
          <div>
            <label className="text-sm text-white/80">Password</label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              autoComplete="new-password"
              className="mt-1 w-full rounded-md bg-black/40 px-3 py-2 text-sm outline-none ring-1 ring-white/10 placeholder:text-white/30 focus:ring-[#E50914]"
              placeholder="Create a password"
              minLength={4}
              required
            />
            <p className="mt-1 text-xs text-white/50">Tip: use any password (simulated backend).</p>
          </div>

          <button
            disabled={isSubmitting}
            className="w-full rounded-md bg-[#E50914] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#f6121d] disabled:cursor-not-allowed disabled:opacity-70"
            type="submit"
          >
            {isSubmitting ? 'Creating…' : 'Create account'}
          </button>
        </form>

        <p className="mt-5 text-sm text-white/70">
          Already have an account?{' '}
          <Link className="font-semibold text-white hover:underline" to="/login">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}

