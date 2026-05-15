export const dynamic = 'force-dynamic'

import { createClient } from '@supabase/supabase-js'
import type { Product, Service } from '@/types/database'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import AboutSection from '@/components/AboutSection'
import ProductsSection from '@/components/ProductsSection'
import ServicesSection from '@/components/ServicesSection'
import QuoteSection from '@/components/QuoteSection'
import Footer from '@/components/Footer'

const fallbackStats = [
  { value: '500+',  label: 'Cebu Properties Served' },
  { value: '98%',   label: 'On-Time Delivery' },
  { value: '80+',   label: 'Local Cebu Suppliers' },
  { value: '24hrs', label: 'Average Delivery Time' },
]

export default async function Home() {
  // Create a fresh client each request (force-dynamic page)
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL ?? '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ''
  )

  const [productsRes, servicesRes] = await Promise.all([
    supabase.from('products').select('*').order('id'),
    supabase.from('services').select('*').order('id'),
  ])

  const products = (productsRes.data ?? []) as Product[]
  const services = (servicesRes.data ?? []) as Service[]

  return (
    <>
      <Navbar />
      <main>
        <Hero stats={fallbackStats} />
        <AboutSection />
        <ProductsSection products={products} />
        <ServicesSection services={services} />
        <QuoteSection products={products} />
      </main>
      <Footer />
    </>
  )
}
