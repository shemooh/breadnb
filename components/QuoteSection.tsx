'use client'
import { useState, useEffect } from 'react'
import type { Product } from '@/types/database'

interface Props { products: Product[] }

type Status = 'idle' | 'loading' | 'success' | 'error'

export default function QuoteSection({ products }: Props) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    property_name: '',
    message: '',
  })
  const [selectedProducts, setSelectedProducts] = useState<number[]>([])
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  // Listen for product selected from card click
  useEffect(() => {
    const handler = () => {
      const id = sessionStorage.getItem('quoteProductId')
      if (id) setSelectedProducts(prev => prev.includes(Number(id)) ? prev : [...prev, Number(id)])
    }
    window.addEventListener('quoteProductSelected', handler)
    return () => window.removeEventListener('quoteProductSelected', handler)
  }, [])

  const toggleProduct = (id: number) => {
    setSelectedProducts(prev =>
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    )
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')

    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, product_ids: selectedProducts }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to submit.')
      setStatus('success')
      setForm({ name: '', email: '', phone: '', property_name: '', message: '' })
      setSelectedProducts([])
    } catch (err: unknown) {
      setStatus('error')
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong.')
    }
  }

  return (
    <section id="contact" className="py-24 px-6 bg-[#f5f5f7]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Left */}
          <div>
            <p className="text-[12px] font-semibold tracking-[0.1em] uppercase text-black/35 mb-3">Get in Touch</p>
            <h2 className="text-[clamp(32px,4vw,48px)] font-semibold tracking-[-0.03em] leading-[1.1] text-black mb-6">
              Request a{' '}
              <span className="italic font-light" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                free quote.
              </span>
            </h2>
            <p className="text-[16px] text-black/50 leading-[1.7] mb-8">
              Tell us what your property needs. We will get back to you within 2 business hours with pricing and availability.
            </p>

            <div className="flex flex-col gap-5">
              {[
                { emoji: '📍', title: 'Based in Cebu',   desc: 'Serving all of Metro Cebu and beyond' },
                { emoji: '⏱️', title: 'Fast Response',   desc: 'Reply within 2 hours on business days' },
                { emoji: '📦', title: 'Volume Discounts', desc: 'Better rates the more you order' },
              ].map(item => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-xl flex-shrink-0">{item.emoji}</div>
                  <div>
                    <p className="text-[14px] font-semibold text-black">{item.title}</p>
                    <p className="text-[13px] text-black/45">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-[20px] p-8 shadow-[0_4px_24px_rgba(0,0,0,0.06)]">
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-[20px] font-semibold text-black mb-2">Quote Request Sent!</h3>
                <p className="text-[14px] text-black/50">{"We'll get back to you within 2 business hours."}</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-6 text-[13px] font-semibold text-black border border-black/15 px-5 py-2.5 rounded-full hover:bg-black hover:text-white transition-all"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <h3 className="text-[17px] font-semibold text-black mb-1">Quote Request Form</h3>

                {/* Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[12px] font-semibold text-black/50 uppercase tracking-wide block mb-1.5">Full Name *</label>
                    <input
                      name="name" value={form.name} onChange={handleChange} required
                      placeholder="Juan dela Cruz"
                      className="w-full bg-[#f5f5f7] rounded-xl px-4 py-3 text-[14px] text-black placeholder:text-black/25 outline-none focus:ring-2 focus:ring-black/10 transition"
                    />
                  </div>
                  <div>
                    <label className="text-[12px] font-semibold text-black/50 uppercase tracking-wide block mb-1.5">Email *</label>
                    <input
                      name="email" value={form.email} onChange={handleChange} required type="email"
                      placeholder="juan@hotel.com"
                      className="w-full bg-[#f5f5f7] rounded-xl px-4 py-3 text-[14px] text-black placeholder:text-black/25 outline-none focus:ring-2 focus:ring-black/10 transition"
                    />
                  </div>
                </div>

                {/* Phone + Property */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[12px] font-semibold text-black/50 uppercase tracking-wide block mb-1.5">Phone</label>
                    <input
                      name="phone" value={form.phone} onChange={handleChange}
                      placeholder="+63 912 345 6789"
                      className="w-full bg-[#f5f5f7] rounded-xl px-4 py-3 text-[14px] text-black placeholder:text-black/25 outline-none focus:ring-2 focus:ring-black/10 transition"
                    />
                  </div>
                  <div>
                    <label className="text-[12px] font-semibold text-black/50 uppercase tracking-wide block mb-1.5">Property Name *</label>
                    <input
                      name="property_name" value={form.property_name} onChange={handleChange} required
                      placeholder="Grand Hotel Cebu"
                      className="w-full bg-[#f5f5f7] rounded-xl px-4 py-3 text-[14px] text-black placeholder:text-black/25 outline-none focus:ring-2 focus:ring-black/10 transition"
                    />
                  </div>
                </div>

                {/* Products selector */}
                <div>
                  <label className="text-[12px] font-semibold text-black/50 uppercase tracking-wide block mb-2">
                    Products of Interest <span className="normal-case font-normal text-black/30">(optional)</span>
                  </label>
                  <div className="flex flex-wrap gap-2 max-h-[130px] overflow-y-auto pr-1">
                    {products.map(p => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => toggleProduct(p.id)}
                        className={`text-[11px] font-medium px-3 py-1.5 rounded-full border transition-all duration-150 ${
                          selectedProducts.includes(p.id)
                            ? 'bg-black text-white border-black'
                            : 'bg-white text-black/60 border-black/15 hover:border-black/30'
                        }`}
                      >
                        {p.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="text-[12px] font-semibold text-black/50 uppercase tracking-wide block mb-1.5">Message</label>
                  <textarea
                    name="message" value={form.message} onChange={handleChange}
                    rows={4}
                    placeholder="Tell us about your property, quantities needed, timeline..."
                    className="w-full bg-[#f5f5f7] rounded-xl px-4 py-3 text-[14px] text-black placeholder:text-black/25 outline-none focus:ring-2 focus:ring-black/10 transition resize-none"
                  />
                </div>

                {errorMsg && (
                  <p className="text-[13px] text-red-500 bg-red-50 px-4 py-3 rounded-xl">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full bg-black text-white text-[14px] font-semibold py-4 rounded-full hover:bg-black/80 active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? 'Sending...' : 'Send Quote Request'}
                </button>

                <p className="text-[11px] text-black/30 text-center">
                  We respond within 2 business hours. No spam, ever.
                </p>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}
