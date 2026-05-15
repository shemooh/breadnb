'use client'
import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const res = await signIn('credentials', {
      username: form.username,
      password: form.password,
      redirect: false,
    })

    if (res?.ok) {
      router.push('/dashboard')
      router.refresh()
    } else {
      setError('Invalid username or password.')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#f5f5f7] flex items-center justify-center px-6">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="flex items-center justify-center gap-2.5 mb-8">
          <div className="w-9 h-9 bg-black rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-base">B</span>
          </div>
          <span className="text-[20px] font-semibold tracking-[-0.03em] text-black">BreadNb</span>
        </div>

        <div className="bg-white rounded-[20px] shadow-[0_4px_32px_rgba(0,0,0,0.08)] p-8">
          <h1 className="text-[22px] font-semibold tracking-[-0.03em] text-black mb-1">Dashboard Login</h1>
          <p className="text-[13px] text-black/40 mb-7">Admin access only</p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="text-[11px] font-semibold tracking-[0.08em] uppercase text-black/40 block mb-1.5">
                Username
              </label>
              <input
                type="text"
                value={form.username}
                onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
                required
                autoComplete="username"
                placeholder="admin"
                className="w-full bg-[#f5f5f7] rounded-xl px-4 py-3 text-[14px] text-black placeholder:text-black/25 outline-none focus:ring-2 focus:ring-black/10 transition"
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold tracking-[0.08em] uppercase text-black/40 block mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                required
                autoComplete="current-password"
                placeholder="••••••••"
                className="w-full bg-[#f5f5f7] rounded-xl px-4 py-3 text-[14px] text-black placeholder:text-black/25 outline-none focus:ring-2 focus:ring-black/10 transition"
              />
            </div>

            {error && (
              <p className="text-[13px] text-red-500 bg-red-50 px-4 py-3 rounded-xl">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white text-[14px] font-semibold py-3.5 rounded-full hover:bg-black/80 active:scale-[0.98] transition-all duration-200 disabled:opacity-50 mt-2"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>

        <p className="text-center text-[12px] text-black/25 mt-6">
          This page is not publicly listed.
        </p>
      </div>
    </div>
  )
}
