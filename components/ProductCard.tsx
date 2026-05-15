'use client'
import { useState } from 'react'
import type { Product } from '@/types/database'

interface Props {
  product: Product
  index: number
  onQuote?: (product: Product) => void
}

function ImagePlaceholder({ category }: { category: string }) {
  const icons: Record<string, string> = {
    'Bedding': '🛏️', 'Bath & Spa': '🛁', 'Tableware': '🍽️',
    'Amenities': '🧴', 'Lighting': '💡', 'Bar & Drink': '🍷',
    'Security': '🔐', 'Furniture': '🪑', 'Services': '⚙️',
  }
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-[#f0f0f0] gap-2">
      <span className="text-4xl opacity-40">{icons[category] ?? '📦'}</span>
      <span className="text-[11px] text-black/25 font-medium">No image yet</span>
    </div>
  )
}

export default function ProductCard({ product, index, onQuote }: Props) {
  const [imgIdx, setImgIdx] = useState(0)
  const [hearted, setHearted] = useState(false)
  const [hovered, setHovered] = useState(false)

  const images = (product.images?.filter(Boolean).length
    ? product.images.filter(Boolean)
    : product.image ? [product.image] : []
  )
  const hasImages = images.length > 0

  return (
    <article
      className="group relative bg-[#f5f5f7] rounded-[18px] overflow-hidden cursor-pointer"
      style={{
        transform: hovered ? 'translateY(-5px) scale(1.01)' : 'translateY(0) scale(1)',
        boxShadow: hovered ? '0 20px 50px rgba(0,0,0,0.09)' : 'none',
        transition: 'transform 0.35s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.35s ease',
        animationDelay: `${index * 0.05}s`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#ececec]">
        {hasImages ? (
          <img src={images[imgIdx]} alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500"
            style={{ transform: hovered ? 'scale(1.06)' : 'scale(1)' }} />
        ) : (
          <ImagePlaceholder category={product.category} />
        )}

        {images.length > 1 && (
          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex gap-1.5">
            {images.map((_, i) => (
              <button key={i} onClick={e => { e.stopPropagation(); setImgIdx(i) }}
                className="rounded-full transition-all duration-200"
                style={{ width: i === imgIdx ? 16 : 6, height: 6, background: i === imgIdx ? 'white' : 'rgba(255,255,255,0.5)' }} />
            ))}
          </div>
        )}

        {hovered && hasImages && imgIdx > 0 && (
          <button onClick={e => { e.stopPropagation(); setImgIdx(imgIdx - 1) }}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 bg-white rounded-full shadow flex items-center justify-center text-sm font-bold">‹</button>
        )}
        {hovered && hasImages && imgIdx < images.length - 1 && (
          <button onClick={e => { e.stopPropagation(); setImgIdx(imgIdx + 1) }}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 bg-white rounded-full shadow flex items-center justify-center text-sm font-bold">›</button>
        )}

        <button className="absolute top-3 right-3 p-1" onClick={e => { e.stopPropagation(); setHearted(!hearted) }}>
          <svg viewBox="0 0 32 32" width="18" height="18">
            <path d="M16 28C16 28 3 19 3 10.5C3 6.36 6.36 3 10.5 3C12.76 3 14.79 4.06 16 5.73C17.21 4.06 19.24 3 21.5 3C25.64 3 29 6.36 29 10.5C29 19 16 28 16 28Z"
              fill={hearted ? '#FF385C' : 'rgba(0,0,0,0.4)'} stroke={hearted ? '#FF385C' : 'white'} strokeWidth="2" />
          </svg>
        </button>

        {product.badge && (
          <span className="absolute top-3 left-3 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-black text-white">{product.badge}</span>
        )}
      </div>

      <div className="p-5">
        <p className="text-[11px] font-semibold tracking-[0.08em] uppercase text-black/35 mb-1">{product.category}</p>
        <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-black leading-tight mb-0.5">{product.name}</h3>
        <p className="text-[12px] text-black/40 mb-2">{product.supplier} · {product.supplier_location}</p>
        <p className="text-[13px] text-black/50 leading-[1.55] mb-4" style={{display:'-webkit-box',WebkitLineClamp:2,WebkitBoxOrient:'vertical',overflow:'hidden'}}>{product.description}</p>

        <div className="flex items-center gap-1.5 mb-4">
          <svg viewBox="0 0 32 32" width="11" height="11" fill="#222">
            <path d="M15.1 1.58l-4.13 8.88-9.86 1.36 7.25 6.87-1.82 9.79 8.56-4.59 8.56 4.59-1.82-9.79 7.25-6.87-9.86-1.36-4.13-8.88z" />
          </svg>
          <span className="text-[13px] font-semibold text-black">{product.rating}</span>
          <span className="text-[12px] text-black/35">({product.reviews})</span>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-black/[0.07]">
          <div>
            <span className="text-[17px] font-bold tracking-[-0.03em] text-black">₱{Number(product.price).toLocaleString('en-PH')}</span>
            <span className="text-[12px] text-black/40 ml-1">{product.unit}</span>
          </div>
          <button onClick={() => onQuote?.(product)}
            className="text-[12px] font-semibold text-black bg-white px-4 py-2 rounded-full border border-black/10 hover:bg-black hover:text-white transition-all duration-200 active:scale-95">
            Get Quote
          </button>
        </div>
      </div>
    </article>
  )
}
