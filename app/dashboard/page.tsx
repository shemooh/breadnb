'use client'
import { useState, useEffect, useCallback, useRef } from 'react'
import { signOut } from 'next-auth/react'
import { createClient } from '@supabase/supabase-js'

function getSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'https://placeholder.supabase.co',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? 'placeholder'
  )
}

// Call this after any product change to refresh the public site
async function revalidateSite() {
  await fetch('/api/revalidate', { method: 'POST' })
}

interface Product {
  id: number; name: string; category: string; unit: string
  price: number; rating: number; reviews: number; badge: string | null
  supplier: string; supplier_location: string; image: string
  images: string[]; description: string; min_order: number; is_active: boolean
}
interface QuoteRequest {
  id: number; created_at: string; name: string; email: string
  phone: string | null; property_name: string; product_ids: number[]
  message: string | null; status: string
}
interface UploadedImage { url: string; name: string; uploading?: boolean; error?: string }

const CATS = ['Bedding','Bath & Spa','Tableware','Amenities','Lighting','Bar & Drink','Security','Furniture','Services']
const BADGES = ['','Guest Favourite','Top Rated','New Arrival','Eco Choice','Local Craft','Pro Grade','Best Seller','Heavy Duty']
const EMPTY = { name:'',category:'Bedding',unit:'per unit',price:0,rating:5.0,reviews:0,badge:'',supplier:'',supplier_location:'',description:'',min_order:1,is_active:true }

// ── Image Uploader ──────────────────────────────────────────────────────────
function ImageUploader({ images, onChange }: {
  images: UploadedImage[]
  onChange: (i: UploadedImage[] | ((prev: UploadedImage[]) => UploadedImage[])) => void
}) {
  const [dragging, setDragging] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const dragItem = useRef<number|null>(null)
  const dragOver = useRef<number|null>(null)

  const upload = async (file: File): Promise<string> => {
    const sb = getSupabase()
    const ext = file.name.split('.').pop()
    const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
    const { error } = await sb.storage.from('product-images').upload(path, file, { cacheControl: '3600' })
    if (error) throw error
    return sb.storage.from('product-images').getPublicUrl(path).data.publicUrl
  }

  const handleFiles = async (files: FileList | null) => {
    if (!files) return
    const arr = Array.from(files)
    const placeholders: UploadedImage[] = arr.map(f => ({ url: '', name: f.name, uploading: true }))
    const base = images.length
    onChange([...images, ...placeholders])
    const results: UploadedImage[] = []
    for (const f of arr) {
      try { results.push({ url: await upload(f), name: f.name }) }
      catch { results.push({ url: '', name: f.name, error: 'Upload failed' }) }
    }
    onChange((prev: UploadedImage[]) => [...prev.slice(0, base), ...results])
  }

  const remove = (i: number) => onChange(images.filter((_,j) => j !== i))
  const move = (from: number, to: number) => {
    const a = [...images]; const [item] = a.splice(from, 1); a.splice(to, 0, item); onChange(a)
  }

  return (
    <div>
      <div
        onDragOver={e => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={e => { e.preventDefault(); setDragging(false); handleFiles(e.dataTransfer.files) }}
        onClick={() => fileRef.current?.click()}
        className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-200 ${dragging ? 'border-black bg-black/[0.04]' : 'border-black/15 hover:border-black/30 hover:bg-black/[0.02]'}`}
      >
        <input ref={fileRef} type="file" multiple accept="image/*" className="hidden" onChange={e => handleFiles(e.target.files)} />
        <div className="text-3xl mb-2">📸</div>
        <p className="text-[14px] font-semibold text-black/60">{dragging ? 'Drop images here' : 'Drag & drop images from your computer'}</p>
        <p className="text-[12px] text-black/35 mt-1">or click to browse — JPG, PNG, WebP</p>
      </div>

      {images.length > 0 && (
        <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 gap-3">
          {images.map((img, i) => (
            <div
              key={i} draggable
              onDragStart={() => { dragItem.current = i }}
              onDragEnter={() => { dragOver.current = i }}
              onDragEnd={() => {
                if (dragItem.current !== null && dragOver.current !== null && dragItem.current !== dragOver.current)
                  move(dragItem.current, dragOver.current)
                dragItem.current = null; dragOver.current = null
              }}
              className="relative group rounded-xl overflow-hidden aspect-square bg-[#f0f0f0] cursor-grab border border-black/[0.06]"
            >
              {img.uploading ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                  <span className="text-[10px] text-black/40">Uploading...</span>
                </div>
              ) : img.error ? (
                <div className="absolute inset-0 flex items-center justify-center bg-red-50">
                  <span className="text-[11px] text-red-400">Failed</span>
                </div>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={img.url} alt="" className="w-full h-full object-cover" />
              )}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all flex items-center justify-center">
                <button type="button" onClick={e => { e.stopPropagation(); remove(i) }}
                  className="opacity-0 group-hover:opacity-100 w-7 h-7 bg-white rounded-full flex items-center justify-center text-red-500 font-bold shadow transition-opacity text-base">
                  ×
                </button>
              </div>
              {i === 0 && !img.uploading && !img.error && (
                <span className="absolute top-1.5 left-1.5 text-[9px] font-bold bg-black text-white px-1.5 py-0.5 rounded-full">MAIN</span>
              )}
            </div>
          ))}
        </div>
      )}
      {images.length > 1 && <p className="text-[11px] text-black/30 mt-2 text-center">Drag to reorder. First image is the main photo.</p>}
    </div>
  )
}

// ── Dashboard ───────────────────────────────────────────────────────────────
export default function DashboardPage() {
  const [tab, setTab] = useState<'products'|'quotes'>('products')
  const [products, setProducts] = useState<Product[]>([])
  const [quotes, setQuotes] = useState<QuoteRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Product|null>(null)
  const [form, setForm] = useState(EMPTY)
  const [imgs, setImgs] = useState<UploadedImage[]>([])
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [search, setSearch] = useState('')
  const [delConfirm, setDelConfirm] = useState<number|null>(null)

  const msg = (t: string) => { setToast(t); setTimeout(() => setToast(''), 3500) }

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (getSupabase() as any).from('products').select('*').order('id')
    if (error) console.error('Fetch products error:', error)
    setProducts(data ?? [])
    setLoading(false)
  }, [])

  const fetchQuotes = useCallback(async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (getSupabase() as any).from('quote_requests').select('*').order('created_at', { ascending: false })
    if (error) console.error('Fetch quotes error:', error)
    setQuotes(data ?? [])
  }, [])

  useEffect(() => { fetchProducts(); fetchQuotes() }, [fetchProducts, fetchQuotes])

  const openAdd = () => { setEditing(null); setForm(EMPTY); setImgs([]); setShowForm(true) }

  const openEdit = (p: Product) => {
    setEditing(p)
    setForm({
      name: p.name, category: p.category, unit: p.unit, price: p.price,
      rating: p.rating, reviews: p.reviews, badge: p.badge ?? '',
      supplier: p.supplier, supplier_location: p.supplier_location,
      description: p.description, min_order: p.min_order, is_active: p.is_active,
    })
    const urls = p.images?.filter(Boolean).length ? p.images.filter(Boolean) : p.image ? [p.image] : []
    setImgs(urls.map(url => ({ url, name: url.split('/').pop() ?? 'img' })))
    setShowForm(true)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    const ready = imgs.filter(i => i.url && !i.uploading && !i.error)
    if (!ready.length) { msg('Please upload at least one image.'); return }
    setSaving(true)
    const urls = ready.map(i => i.url)
    const payload = {
      ...form,
      price: Number(form.price), rating: Number(form.rating),
      reviews: Number(form.reviews), min_order: Number(form.min_order),
      badge: form.badge || null, image: urls[0], images: urls,
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const db = getSupabase() as any
    let saveError = null
    if (editing) {
      const { error } = await db.from('products').update(payload).eq('id', editing.id)
      saveError = error
    } else {
      const { error } = await db.from('products').insert(payload)
      saveError = error
    }
    if (saveError) {
      console.error('Save error:', saveError)
      msg('Error saving product. Check console.')
      setSaving(false)
      return
    }
    await revalidateSite()
    setSaving(false)
    setShowForm(false)
    await fetchProducts()
    msg(editing ? '✓ Product updated — live site refreshed!' : '✓ Product added — live site refreshed!')
  }

  const handleDelete = async (id: number) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await (getSupabase() as any).from('products').delete().eq('id', id)
    if (error) { console.error('Delete error:', error); msg('Error deleting product.'); return }
    setDelConfirm(null)
    await revalidateSite()
    await fetchProducts()
    msg('Product deleted — live site refreshed.')
  }

  const toggleActive = async (p: Product) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await (getSupabase() as any).from('products').update({ is_active: !p.is_active }).eq('id', p.id)
    if (error) { console.error('Toggle error:', error); return }
    await revalidateSite()
    await fetchProducts()
    msg(`Product ${!p.is_active ? 'shown on' : 'hidden from'} live site.`)
  }

  const updateQuoteStatus = async (id: number, status: string) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await (getSupabase() as any).from('quote_requests').update({ status }).eq('id', id)
    await fetchQuotes()
    msg('Status updated.')
  }

  const filtered = products.filter(p =>
    [p.name, p.category, p.supplier].some(s => s.toLowerCase().includes(search.toLowerCase()))
  )
  const newQ = quotes.filter(q => q.status === 'new').length
  const uploading = imgs.some(i => i.uploading)

  return (
    <div className="min-h-screen bg-[#f5f5f7]">
      {toast && (
        <div className="fixed top-5 right-5 z-50 bg-black text-white text-[13px] font-medium px-5 py-3 rounded-full shadow-xl animate-fadeIn">
          {toast}
        </div>
      )}

      {/* Header */}
      <header className="bg-white border-b border-black/[0.06] px-6 py-4 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">B</span>
          </div>
          <span className="text-[15px] font-semibold text-black">BreadNb</span>
          <span className="text-[13px] text-black/30">/ Dashboard</span>
        </div>
        <div className="flex items-center gap-3">
          <a href="/" target="_blank" className="text-[13px] text-black/50 hover:text-black transition">View Site ↗</a>
          <button onClick={() => signOut({ callbackUrl: '/dashboard/login' })}
            className="text-[13px] font-medium bg-black/[0.05] hover:bg-black/10 px-4 py-2 rounded-full transition">
            Sign Out
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 pt-8">

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            ['Total Products', products.length],
            ['Active Products', products.filter(p => p.is_active).length],
            ['Quote Requests', quotes.length],
            ['New Quotes', newQ],
          ].map(([l, v]) => (
            <div key={l as string} className="bg-white rounded-[16px] p-5 shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
              <p className="text-[30px] font-semibold tracking-[-0.04em] text-black leading-none mb-1">{v}</p>
              <p className="text-[12px] text-black/40 font-medium">{l}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-black/[0.04] p-1 rounded-xl w-fit mb-6">
          {(['products', 'quotes'] as const).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-5 py-2 rounded-lg text-[13px] font-semibold capitalize transition-all ${tab === t ? 'bg-white text-black shadow-sm' : 'text-black/40 hover:text-black'}`}>
              {t}
              {t === 'quotes' && newQ > 0 && (
                <span className="ml-2 bg-black text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{newQ}</span>
              )}
            </button>
          ))}
        </div>

        {/* ── PRODUCTS TAB ── */}
        {tab === 'products' && (
          <>
            <div className="flex items-center justify-between gap-4 mb-5 flex-wrap">
              <input type="text" placeholder="Search by name, category, supplier..."
                value={search} onChange={e => setSearch(e.target.value)}
                className="bg-white border border-black/10 rounded-xl px-4 py-2.5 text-[13px] outline-none focus:ring-2 focus:ring-black/10 w-full max-w-xs" />
              <button onClick={openAdd}
                className="flex items-center gap-2 bg-black text-white text-[13px] font-semibold px-5 py-2.5 rounded-full hover:bg-black/80 active:scale-95 transition-all">
                <span className="text-lg leading-none">+</span> Add Product
              </button>
            </div>

            {loading ? (
              <div className="bg-white rounded-[16px] p-12 text-center">
                <div className="w-6 h-6 border-2 border-black/20 border-t-black rounded-full animate-spin mx-auto" />
              </div>
            ) : (
              <div className="bg-white rounded-[16px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] overflow-x-auto">
                <table className="w-full min-w-[700px]">
                  <thead>
                    <tr className="border-b border-black/[0.06]">
                      {['Product', 'Category', 'Price', 'Supplier', 'Status', 'Actions'].map(h => (
                        <th key={h} className="text-left text-[11px] font-semibold tracking-[0.06em] uppercase text-black/35 px-5 py-3.5">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((p, i) => (
                      <tr key={p.id} className={`border-b border-black/[0.04] hover:bg-black/[0.015] transition-colors ${i === filtered.length - 1 ? 'border-0' : ''}`}>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            {p.image ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={p.image} alt={p.name} className="w-11 h-11 rounded-xl object-cover bg-[#f5f5f7] flex-shrink-0" />
                            ) : (
                              <div className="w-11 h-11 rounded-xl bg-[#f5f5f7] flex items-center justify-center text-xl flex-shrink-0">📦</div>
                            )}
                            <div>
                              <p className="text-[13px] font-semibold text-black leading-tight">{p.name}</p>
                              {p.badge && <span className="text-[10px] text-black/35">{p.badge}</span>}
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <span className="text-[12px] font-medium text-black/50 bg-black/[0.05] px-2.5 py-1 rounded-full">{p.category}</span>
                        </td>
                        <td className="px-5 py-4 text-[13px] font-semibold text-black whitespace-nowrap">
                          ₱{Number(p.price).toLocaleString('en-PH')}
                          <span className="text-[11px] font-normal text-black/35 ml-1">{p.unit}</span>
                        </td>
                        <td className="px-5 py-4">
                          <p className="text-[12px] text-black/60">{p.supplier}</p>
                          <p className="text-[11px] text-black/35">{p.supplier_location}</p>
                        </td>
                        <td className="px-5 py-4">
                          <button onClick={() => toggleActive(p)}
                            className={`text-[11px] font-semibold px-3 py-1 rounded-full transition-all ${p.is_active ? 'bg-green-50 text-green-700 hover:bg-green-100' : 'bg-black/[0.05] text-black/40 hover:bg-black/10'}`}>
                            {p.is_active ? '● Active' : '○ Hidden'}
                          </button>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <button onClick={() => openEdit(p)}
                              className="text-[12px] font-medium bg-black/[0.05] hover:bg-black/10 px-3 py-1.5 rounded-lg transition">
                              Edit
                            </button>
                            {delConfirm === p.id ? (
                              <div className="flex gap-1">
                                <button onClick={() => handleDelete(p.id)}
                                  className="text-[12px] font-medium text-white bg-red-500 hover:bg-red-600 px-3 py-1.5 rounded-lg transition">
                                  Confirm
                                </button>
                                <button onClick={() => setDelConfirm(null)}
                                  className="text-[12px] text-black/40 px-2 py-1.5 rounded-lg hover:text-black transition">
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button onClick={() => setDelConfirm(p.id)}
                                className="text-[12px] font-medium text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg transition">
                                Delete
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {!filtered.length && (
                  <div className="text-center py-12 text-black/25 text-[14px]">
                    {search ? 'No products match your search.' : 'No products yet — click Add Product to get started.'}
                  </div>
                )}
              </div>
            )}
          </>
        )}

        {/* ── QUOTES TAB ── */}
        {tab === 'quotes' && (
          <div className="bg-white rounded-[16px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="border-b border-black/[0.06]">
                  {['Contact', 'Property', 'Products', 'Message', 'Date', 'Status'].map(h => (
                    <th key={h} className="text-left text-[11px] font-semibold tracking-[0.06em] uppercase text-black/35 px-5 py-3.5">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {quotes.map((q, i) => (
                  <tr key={q.id} className={`border-b border-black/[0.04] hover:bg-black/[0.015] ${i === quotes.length - 1 ? 'border-0' : ''}`}>
                    <td className="px-5 py-4">
                      <p className="text-[13px] font-semibold text-black">{q.name}</p>
                      <p className="text-[12px] text-black/40">{q.email}</p>
                      {q.phone && <p className="text-[12px] text-black/40">{q.phone}</p>}
                    </td>
                    <td className="px-5 py-4 text-[13px] text-black/70">{q.property_name}</td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-1 max-w-[160px]">
                        {q.product_ids?.length > 0
                          ? q.product_ids.map(id => {
                              const prod = products.find(p => p.id === id)
                              return prod ? (
                                <span key={id} className="text-[10px] font-medium bg-black/[0.05] text-black/50 px-2 py-0.5 rounded-full">{prod.name}</span>
                              ) : null
                            })
                          : <span className="text-[12px] text-black/25">None</span>}
                      </div>
                    </td>
                    <td className="px-5 py-4 max-w-[160px]">
                      <p className="text-[12px] text-black/50" style={{ display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden' }}>
                        {q.message || '—'}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-[12px] text-black/40 whitespace-nowrap">
                      {new Date(q.created_at).toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="px-5 py-4">
                      <select value={q.status} onChange={e => updateQuoteStatus(q.id, e.target.value)}
                        className={`text-[11px] font-semibold px-2.5 py-1.5 rounded-full border-none outline-none cursor-pointer font-sans ${
                          q.status === 'new' ? 'bg-blue-50 text-blue-700' :
                          q.status === 'contacted' ? 'bg-yellow-50 text-yellow-700' :
                          'bg-green-50 text-green-700'}`}>
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="closed">Closed</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!quotes.length && (
              <div className="text-center py-12 text-black/25 text-[14px]">No quote requests yet.</div>
            )}
          </div>
        )}

        <div className="pb-12" />
      </div>

      {/* ── ADD / EDIT MODAL ── */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 backdrop-blur-sm overflow-y-auto py-8 px-4">
          <div className="bg-white rounded-[20px] w-full max-w-2xl shadow-2xl my-auto">

            <div className="flex items-center justify-between px-7 py-5 border-b border-black/[0.07]">
              <h2 className="text-[17px] font-semibold text-black">{editing ? 'Edit Product' : 'Add New Product'}</h2>
              <button onClick={() => setShowForm(false)}
                className="w-8 h-8 rounded-full hover:bg-black/[0.06] flex items-center justify-center text-black/40 hover:text-black transition text-2xl leading-none">×</button>
            </div>

            <form onSubmit={handleSave} className="px-7 py-6 flex flex-col gap-5">

              <div>
                <label className="lbl">Product Images *</label>
                <p className="text-[11px] text-black/35 mb-3">Upload from your computer. First image = main photo on site. Drag to reorder.</p>
                <ImageUploader images={imgs} onChange={setImgs} />
              </div>

              <div>
                <label className="lbl">Product Name *</label>
                <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  placeholder="e.g. Hotel Cotton Duvet Set" className="inp" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="lbl">Category *</label>
                  <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} className="inp">
                    {CATS.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="lbl">Unit *</label>
                  <input required value={form.unit} onChange={e => setForm(f => ({ ...f, unit: e.target.value }))} placeholder="per set" className="inp" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="lbl">Price (₱) *</label>
                  <input required type="number" min="0" value={form.price} onChange={e => setForm(f => ({ ...f, price: Number(e.target.value) }))} className="inp" />
                </div>
                <div>
                  <label className="lbl">Min. Order *</label>
                  <input required type="number" min="1" value={form.min_order} onChange={e => setForm(f => ({ ...f, min_order: Number(e.target.value) }))} className="inp" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="lbl">Rating (0–5)</label>
                  <input type="number" min="0" max="5" step="0.01" value={form.rating} onChange={e => setForm(f => ({ ...f, rating: Number(e.target.value) }))} className="inp" />
                </div>
                <div>
                  <label className="lbl">Review Count</label>
                  <input type="number" min="0" value={form.reviews} onChange={e => setForm(f => ({ ...f, reviews: Number(e.target.value) }))} className="inp" />
                </div>
              </div>

              <div>
                <label className="lbl">Badge</label>
                <select value={form.badge} onChange={e => setForm(f => ({ ...f, badge: e.target.value }))} className="inp">
                  {BADGES.map(b => <option key={b} value={b}>{b || '— None —'}</option>)}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="lbl">Supplier *</label>
                  <input required value={form.supplier} onChange={e => setForm(f => ({ ...f, supplier: e.target.value }))} placeholder="e.g. Cebu Textile Mills" className="inp" />
                </div>
                <div>
                  <label className="lbl">Supplier Location *</label>
                  <input required value={form.supplier_location} onChange={e => setForm(f => ({ ...f, supplier_location: e.target.value }))} placeholder="e.g. Mandaue City, Cebu" className="inp" />
                </div>
              </div>

              <div>
                <label className="lbl">Description *</label>
                <textarea required rows={4} value={form.description}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  placeholder="Describe the product — materials, features, use cases..."
                  className="inp resize-none" />
              </div>

              <div className="flex items-center gap-3">
                <button type="button" onClick={() => setForm(f => ({ ...f, is_active: !f.is_active }))}
                  className={`relative w-11 h-6 rounded-full transition-colors duration-200 flex-shrink-0 ${form.is_active ? 'bg-black' : 'bg-black/20'}`}>
                  <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${form.is_active ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
                <span className="text-[13px] font-medium text-black">{form.is_active ? 'Visible on live site' : 'Hidden from live site'}</span>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-black/[0.07]">
                <p className="text-[11px] text-black/30">
                  {imgs.filter(i => i.url && !i.uploading).length} image{imgs.filter(i => i.url && !i.uploading).length !== 1 ? 's' : ''} ready
                </p>
                <div className="flex gap-3">
                  <button type="button" onClick={() => setShowForm(false)}
                    className="text-[13px] font-medium text-black/50 hover:text-black px-5 py-2.5 rounded-full hover:bg-black/[0.05] transition">
                    Cancel
                  </button>
                  <button type="submit" disabled={saving || uploading}
                    className="text-[13px] font-semibold bg-black text-white px-6 py-2.5 rounded-full hover:bg-black/80 active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed">
                    {uploading ? 'Uploading...' : saving ? 'Saving...' : editing ? 'Save Changes' : 'Add Product'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      <style jsx global>{`
        .lbl { display:block; font-size:11px; font-weight:600; letter-spacing:.06em; text-transform:uppercase; color:rgba(0,0,0,.4); margin-bottom:6px; }
        .inp { width:100%; background:#f5f5f7; border-radius:12px; padding:10px 14px; font-size:13px; color:#222; outline:none; border:none; font-family:inherit; transition:box-shadow .15s; }
        .inp:focus { box-shadow:0 0 0 2px rgba(0,0,0,.1); }
        .inp::placeholder { color:rgba(0,0,0,.25); }
        @keyframes spin { to { transform:rotate(360deg); } }
        .animate-spin { animation:spin .8s linear infinite; }
        @keyframes fadeIn { from { opacity:0; transform:translateY(-6px); } to { opacity:1; transform:translateY(0); } }
        .animate-fadeIn { animation:fadeIn .25s ease both; }
      `}</style>
    </div>
  )
}
