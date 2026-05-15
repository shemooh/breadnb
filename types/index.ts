export type { Product, Service, QuoteRequest, QuoteInsert, Database } from './database'

export const categories = [
  'All',
  'Bedding',
  'Bath & Spa',
  'Tableware',
  'Amenities',
  'Lighting',
  'Bar & Drink',
  'Security',
  'Furniture',
  'Services',
] as const

export type Category = typeof categories[number]
