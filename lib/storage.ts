import { createClient } from '@supabase/supabase-js'

function getSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'https://placeholder.supabase.co',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? 'placeholder'
  )
}

export async function uploadProductImage(file: File): Promise<string> {
  const supabase = getSupabase()

  // Sanitize filename and make unique
  const ext = file.name.split('.').pop()?.toLowerCase() ?? 'jpg'
  const safeName = file.name
    .replace(/\.[^.]+$/, '')
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .slice(0, 40)
  const filename = `${safeName}_${Date.now()}.${ext}`

  const { error } = await supabase.storage
    .from('product-images')
    .upload(filename, file, {
      cacheControl: '3600',
      upsert: false,
      contentType: file.type,
    })

  if (error) throw new Error(error.message)

  const { data } = supabase.storage
    .from('product-images')
    .getPublicUrl(filename)

  return data.publicUrl
}

export async function deleteProductImage(url: string): Promise<void> {
  const supabase = getSupabase()
  // Extract filename from URL
  const parts = url.split('/product-images/')
  if (parts.length < 2) return
  const filename = parts[1]
  await supabase.storage.from('product-images').remove([filename])
}
