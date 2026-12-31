export const DEALER_INFO = {
  name: 'Toscana Motors (PTY) LTD',
  tagline: 'Drive Your Dreams Today',
  address: '19 Monument Road, Kempton Park, 1619',
  phoneDisplay: '010 023 2622',
  phoneHref: 'tel:+27100232622',
  faxDisplay: '010 023 6924',
  whatsappDisplay: '073 196 1647',
  whatsappNumber: '27731961647',
  email: 'toscanamotors@gmail.com',
  website: 'www.toscanamotors.co.za',
};

export const SA_MAKES = [
  'Audi',
  'BMW',
  'Chery',
  'Chevrolet',
  'Citroen',
  'Ford',
  'GWM',
  'Haval',
  'Honda',
  'Hyundai',
  'Isuzu',
  'Jeep',
  'Kia',
  'Land Rover',
  'Mahindra',
  'Mazda',
  'Mercedes-Benz',
  'MINI',
  'Mitsubishi',
  'Nissan',
  'Opel',
  'Peugeot',
  'Porsche',
  'Renault',
  'Subaru',
  'Suzuki',
  'Toyota',
  'Volkswagen',
  'Volvo',
];

export const SA_BODY_TYPES = [
  'Hatchback',
  'SUV',
  'Sedan',
  'Bakkie',
  'Coupe',
  'MPV / Van',
  'Station Wagon',
  'Cabriolet',
];

export const SA_FUEL_TYPES = ['Petrol', 'Diesel', 'Hybrid', 'Electric'];

export const SA_PRICE_STEPS = [
  50000, 75000, 100000, 125000, 150000, 175000, 200000, 225000, 250000, 275000,
  300000, 350000, 400000, 500000, 600000, 750000, 1000000,
];

export const SA_YEAR_OPTIONS = Array.from({ length: 17 }, (_, i) => 2026 - i);

export const SA_MILEAGE_OPTIONS = [
  25000, 50000, 75000, 100000, 125000, 150000, 200000,
];

export function formatZAR(amount) {
  return 'R ' + Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export function formatKm(km) {
  return Math.round(km).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' km';
}

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${DEALER_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
