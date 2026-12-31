import { createClient } from '@supabase/supabase-js';

export const DEALER_EMAIL = 'admin@toscanamotors.co.za';

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: false,
      storageKey: 'toscana_admin_auth_session',
    },
  }
);

export const SA_MAKES = [
  'Audi', 'BMW', 'Chery', 'Chevrolet', 'Citroen', 'Ford', 'GWM', 'Haval',
  'Honda', 'Hyundai', 'Isuzu', 'Jeep', 'Kia', 'Land Rover', 'Mahindra',
  'Mazda', 'Mercedes-Benz', 'MINI', 'Mitsubishi', 'Nissan', 'Opel', 'Peugeot',
  'Porsche', 'Renault', 'Subaru', 'Suzuki', 'Toyota', 'Volkswagen', 'Volvo',
];

export const SA_BODY_TYPES = [
  'Hatchback', 'SUV', 'Sedan', 'Bakkie', 'Coupe', 'MPV / Van', 'Station Wagon', 'Cabriolet',
];

export function formatZAR(amount) {
  return 'R ' + Math.round(Number(amount) || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export function formatKm(km) {
  return Math.round(Number(km) || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' km';
}
