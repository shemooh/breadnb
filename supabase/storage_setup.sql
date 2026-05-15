-- ─────────────────────────────────────────────
-- Run this in your Supabase SQL Editor
-- Sets up Storage bucket for product images
-- ─────────────────────────────────────────────

-- Create storage bucket for product images
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

-- Allow public to view images
create policy "Public can view product images"
  on storage.objects for select
  using (bucket_id = 'product-images');

-- Allow anon uploads from dashboard
create policy "Anyone can upload product images"
  on storage.objects for insert
  with check (bucket_id = 'product-images');

create policy "Anyone can update product images"
  on storage.objects for update
  using (bucket_id = 'product-images');

create policy "Anyone can delete product images"
  on storage.objects for delete
  using (bucket_id = 'product-images');

-- Open up product table for full CRUD from dashboard (anon key)
drop policy if exists "Public can read active products" on products;
drop policy if exists "Public can read products" on products;

create policy "Public can read active products"
  on products for select using (is_active = true);

create policy "Anon can manage products"
  on products for all using (true) with check (true);

create policy "Anon can manage quote_requests"
  on quote_requests for all using (true) with check (true);

create policy "Anon can manage services"
  on services for all using (true) with check (true);
