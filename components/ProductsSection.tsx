'use client'
import { useState, useEffect, useRef } from 'react'
import type { Product } from '@/types/database'
import ProductCard from './ProductCard'

const CATEGORIES = [
  'All','Bedding','Bath & Spa','Tableware','Amenities',
  'Lighting','Bar & Drink','Security','Furniture',
]

interface Props { products: Product[] }

export default function ProductsSection({ products }: Props) {
  const [active, setActive] = useState('All')
  const sectionRef = useRef<HTMLElement>(null)

  const filtered = active === 'All'
    ? products
    : products.filter(p => p.category === active)

  const scrollToQuote = (product: Product) => {
    const el = document.getElementById('contact')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
      sessionStorage.setItem('quoteProductId', String(product.id))
      sessionStorage.setItem('quoteProductName', product.name)
      window.dispatchEvent(new Event('quoteProductSelected'))
    }
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('card-visible')
      }),
      { threshold: 0.06, rootMargin: '0px 0px -30px 0px' }
    )
    const cards = sectionRef.current?.querySelectorAll('.card-reveal')
    cards?.forEach(c => observer.observe(c))
    return () => observer.disconnect()
  }, [filtered])

  return (
    <section id="products" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <p className="text-[12px] font-semibold tracking-[0.1em] uppercase text-black/35 mb-3">
            Product Catalog
          </p>
          <h2 className="text-[clamp(32px,4.5vw,50px)] font-semibold tracking-[-0.035em] leading-[1.07] text-black mb-3">
            Curated for the{' '}
            <span className="italic font-light" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              hospitality professional
            </span>
          </h2>
          <p className="text-[16px] text-black/45 max-w-[440px] leading-[1.6]">
            Every SKU sourced locally in Cebu and vetted for commercial durability.
          </p>
        </div>

        {/* Category pills */}
        <div className="flex gap-2 flex-wrap mb-10 sticky top-[64px] z-30 bg-white/90 backdrop-blur-xl py-3 -mx-6 px-6 border-b border-black/[0.05]">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-full text-[13px] font-medium border transition-all duration-200 active:scale-95 ${
                active === cat
                  ? 'bg-black text-white border-black'
                  : 'bg-transparent text-black/60 border-black/15 hover:border-black/30 hover:text-black'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        {products.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-black/25 text-[17px]">No products found.</p>
            <p className="text-black/20 text-[13px] mt-2">
              Add products in the dashboard at /dashboard
            </p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24 text-black/30 text-[17px]">
            No products in this category yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((product, i) => (
              <div
                key={product.id}
                className="card-reveal opacity-0 translate-y-8 transition-all duration-500"
                style={{ transitionDelay: `${(i % 8) * 0.05}s` }}
              >
                <ProductCard product={product} index={i} onQuote={scrollToQuote} />
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  )
}
