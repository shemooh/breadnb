export type Json = string | number | boolean | null | { [key: string]: Json } | Json[]

export interface Database {
  public: {
    Tables: {
      products: {
        Row: {
          id: number
          created_at: string
          name: string
          category: string
          unit: string
          price: number
          rating: number
          reviews: number
          badge: string | null
          supplier: string
          supplier_location: string
          image: string
          images: string[]
          description: string
          min_order: number
          is_active: boolean
        }
        Insert: Omit<Database['public']['Tables']['products']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['products']['Insert']>
      }
      services: {
        Row: {
          id: string
          created_at: string
          name: string
          description: string
          emoji: string
          features: string[]
          is_active: boolean
        }
        Insert: Omit<Database['public']['Tables']['services']['Row'], 'created_at'>
        Update: Partial<Database['public']['Tables']['services']['Insert']>
      }
      quote_requests: {
        Row: {
          id: number
          created_at: string
          name: string
          email: string
          phone: string | null
          property_name: string
          product_ids: number[]
          message: string | null
          status: 'new' | 'contacted' | 'closed'
        }
        Insert: Omit<Database['public']['Tables']['quote_requests']['Row'], 'id' | 'created_at' | 'status'>
        Update: Partial<Database['public']['Tables']['quote_requests']['Row']>
      }
    }
  }
}

// Convenience types
export type Product = Database['public']['Tables']['products']['Row']
export type Service = Database['public']['Tables']['services']['Row']
export type QuoteRequest = Database['public']['Tables']['quote_requests']['Row']
export type QuoteInsert = Database['public']['Tables']['quote_requests']['Insert']
