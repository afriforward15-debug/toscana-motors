import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export function mapVehicleRow(row) {
  return {
    id: row.id,
    stockNo: row.stock_no,
    make: row.make,
    model: row.model,
    year: row.year,
    price: row.price,
    mileage: row.mileage,
    bodyType: row.body_type,
    transmission: row.transmission,
    fuel: row.fuel,
    engine: row.engine || 'Verified Powertrain',
    power: row.power || 'Roadworthy Tested',
    color: row.color || 'Showroom Finish',
    serviceHistory: row.service_history || 'Inspected & Verified',
    condition: row.condition || 'Roadworthy • Bank Finance Available',
    description: row.description || '',
    status: row.status || 'Available',
    isNewArrival: Boolean(row.is_new_arrival),
    featured: Boolean(row.featured),
    highlights: Array.isArray(row.highlights) ? row.highlights : [],
    image: row.cover_image,
    thumb: row.thumb_image || row.cover_image,
    gallery: Array.isArray(row.gallery) && row.gallery.length ? row.gallery : [row.cover_image],
    createdAt: row.created_at,
  };
}
