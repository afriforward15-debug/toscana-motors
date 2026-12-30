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

// Local AI-crafted HD showroom car reel & per-vehicle car tour videos
export const HERO_VIDEO_URL = '/assets/videos/hero-showroom-reel.mp4';

export const INITIAL_VEHICLES = [
  {
    id: 'tm-101',
    stockNo: 'TM-2026-101',
    make: 'BMW',
    model: '520d M Sport Steptronic',
    year: 2022,
    price: 689900,
    mileage: 38500,
    bodyType: 'Sedan',
    transmission: 'Automatic',
    fuel: 'Diesel',
    engine: '2.0L TwinPower Turbo',
    power: '140 kW / 400 Nm',
    color: 'Phytonic Royal Blue',
    serviceHistory: 'Full BMW Service History',
    condition: 'DEKRA Certified • Roadworthy',
    image: '/assets/cars/bmw-520d.webp',
    thumb: '/assets/cars/thumbs/bmw-520d.webp',
    gallery: ['/assets/cars/bmw-520d.webp', '/assets/cars/mercedes-c200.webp', '/assets/cars/vw-golf-gti.webp'],
    videoUrl: '/assets/videos/tour-bmw-520d.mp4',
    isNewArrival: true,
    featured: true,
    status: 'Available',
    highlights: ['M Sport Package', 'Sunroof', 'Live Cockpit Pro', 'Harman Kardon Audio', 'Balance of Motorplan'],
    description:
      'Immaculate signature Phytonic Royal Blue BMW 520d M Sport. One owner from new with full BMW franchise service history, ambient cabin lighting, adaptive LED headlights, and spotless leather interior.',
  },
  {
    id: 'tm-102',
    stockNo: 'TM-2026-102',
    make: 'Toyota',
    model: 'Hilux 2.8 GD-6 RB Legend 4x4',
    year: 2023,
    price: 729900,
    mileage: 29400,
    bodyType: 'Bakkie',
    transmission: 'Automatic',
    fuel: 'Diesel',
    engine: '2.8L Turbo Diesel',
    power: '150 kW / 500 Nm',
    color: 'Glacier Pearl White',
    serviceHistory: 'Full Toyota Service History',
    condition: 'DEKRA Certified • Roadworthy',
    image: '/assets/cars/toyota-hilux.webp',
    thumb: '/assets/cars/thumbs/toyota-hilux.webp',
    gallery: ['/assets/cars/toyota-hilux.webp', '/assets/cars/vw-amarok.webp', '/assets/cars/ford-ranger.webp'],
    videoUrl: '/assets/videos/tour-toyota-hilux.mp4',
    isNewArrival: true,
    featured: true,
    status: 'Available',
    highlights: ['Legend Styling', 'JBL 9-Speaker Sound', '360° Panoramic Camera', 'Securi-Lid & Towbar', 'Balance of Warranty'],
    description:
      'South Africa’s most sought-after double cab. This 2023 Hilux 2.8 GD-6 Legend 4x4 comes equipped with roller shutter, rubberised bin, towbar, leather seats, and full Toyota service history.',
  },
  {
    id: 'tm-103',
    stockNo: 'TM-2026-103',
    make: 'Volkswagen',
    model: 'Amarok 3.0 V6 TDI Highline 4Motion',
    year: 2023,
    price: 779900,
    mileage: 31200,
    bodyType: 'Bakkie',
    transmission: 'Automatic',
    fuel: 'Diesel',
    engine: '3.0L V6 Turbo Diesel',
    power: '184 kW / 600 Nm',
    color: 'Candy Pure White',
    serviceHistory: 'Full VW Service History',
    condition: 'DEKRA Certified • Roadworthy',
    image: '/assets/cars/vw-amarok.webp',
    thumb: '/assets/cars/thumbs/vw-amarok.webp',
    gallery: ['/assets/cars/vw-amarok.webp', '/assets/cars/toyota-hilux.webp', '/assets/cars/ford-ranger.webp'],
    videoUrl: '/assets/videos/tour-vw-amarok.mp4',
    isNewArrival: true,
    featured: true,
    status: 'Available',
    highlights: ['V6 184kW Powertrain', '4Motion Permanent AWD', 'Vienna Leather', 'Apple CarPlay & Android Auto', 'Heavy-Duty Towbar'],
    description:
      'Effortless V6 refinement meets rugged South African capability. Spotless Candy White Amarok V6 Highline with full VW service history, immaculate interior, and all-terrain poise.',
  },
  {
    id: 'tm-104',
    stockNo: 'TM-2026-104',
    make: 'Toyota',
    model: 'Fortuner 2.8 GD-6 VX 4x4',
    year: 2022,
    price: 659900,
    mileage: 46800,
    bodyType: 'SUV',
    transmission: 'Automatic',
    fuel: 'Diesel',
    engine: '2.8L Turbo Diesel',
    power: '150 kW / 500 Nm',
    color: 'Graphite Grey Metallic',
    serviceHistory: 'Full Toyota Service History',
    condition: 'DEKRA Certified • Roadworthy',
    image: '/assets/cars/toyota-fortuner.webp',
    thumb: '/assets/cars/thumbs/toyota-fortuner.webp',
    gallery: ['/assets/cars/toyota-fortuner.webp', '/assets/cars/audi-q5.webp', '/assets/cars/toyota-hilux.webp'],
    videoUrl: '/assets/videos/tour-toyota-fortuner.mp4',
    isNewArrival: true,
    featured: true,
    status: 'Available',
    highlights: ['7-Seater Luxury', 'Toyota Safety Sense', 'Power Tailgate', 'Heated Leather Seats', 'Reverse Camera'],
    description:
      'Family-ready 7-seater VX flagship with adaptive cruise control, lane-keep assist, electric tailgate, and immaculate Toyota franchise maintenance records.',
  },
  {
    id: 'tm-105',
    stockNo: 'TM-2026-105',
    make: 'Mercedes-Benz',
    model: 'C200 AMG Line 9G-Tronic',
    year: 2022,
    price: 719900,
    mileage: 34100,
    bodyType: 'Sedan',
    transmission: 'Automatic',
    fuel: 'Petrol',
    engine: '1.5L EQ Boost Turbo',
    power: '150 kW / 300 Nm',
    color: 'Obsidian Black Metallic',
    serviceHistory: 'Full Mercedes-Benz FSH',
    condition: 'DEKRA Certified • Roadworthy',
    image: '/assets/cars/mercedes-c200.webp',
    thumb: '/assets/cars/thumbs/mercedes-c200.webp',
    gallery: ['/assets/cars/mercedes-c200.webp', '/assets/cars/bmw-520d.webp', '/assets/cars/vw-golf-gti.webp'],
    videoUrl: '/assets/videos/tour-mercedes-c200.mp4',
    isNewArrival: false,
    featured: true,
    status: 'Available',
    highlights: ['AMG Line Exterior', 'Panoramic Sunroof', 'MBUX Vertical Display', '64-Color Ambient Light', 'Active Park Assist'],
    description:
      'Executive presence in Obsidian Black. W206 generation C200 AMG Line featuring the portrait MBUX touchscreen, panoramic glass roof, and active safety suite.',
  },
  {
    id: 'tm-106',
    stockNo: 'TM-2026-106',
    make: 'Ford',
    model: 'Ranger 2.0 Bi-Turbo Wildtrak 4x4',
    year: 2023,
    price: 699900,
    mileage: 27900,
    bodyType: 'Bakkie',
    transmission: 'Automatic',
    fuel: 'Diesel',
    engine: '2.0L Bi-Turbo Diesel',
    power: '154 kW / 500 Nm',
    color: 'Meteor Grey Metallic',
    serviceHistory: 'Full Ford Service History',
    condition: 'DEKRA Certified • Roadworthy',
    image: '/assets/cars/ford-ranger.webp',
    thumb: '/assets/cars/thumbs/ford-ranger.webp',
    gallery: ['/assets/cars/ford-ranger.webp', '/assets/cars/toyota-hilux.webp', '/assets/cars/vw-amarok.webp'],
    videoUrl: '/assets/videos/tour-ford-ranger.mp4',
    isNewArrival: false,
    featured: false,
    status: 'Available',
    highlights: ['10-Speed Automatic', '12" SYNC 4A Screen', 'Electric Roller Shutter', 'Matrix LED Headlights', 'Wireless Charging'],
    description:
      'Next-Gen Ranger Wildtrak 4x4 in Meteor Grey. Packed with tech including 360-degree zone lighting, 12-inch SYNC 4A display, and factory electric roller shutter.',
  },
  {
    id: 'tm-107',
    stockNo: 'TM-2026-107',
    make: 'Volkswagen',
    model: 'Golf 8 GTI 2.0 TSI DSG',
    year: 2023,
    price: 649900,
    mileage: 22600,
    bodyType: 'Hatchback',
    transmission: 'Automatic',
    fuel: 'Petrol',
    engine: '2.0L TSI Turbo',
    power: '180 kW / 370 Nm',
    color: 'Pure White',
    serviceHistory: 'Full VW Service History',
    condition: 'DEKRA Certified • Roadworthy',
    image: '/assets/cars/vw-golf-gti.webp',
    thumb: '/assets/cars/thumbs/vw-golf-gti.webp',
    gallery: ['/assets/cars/vw-golf-gti.webp', '/assets/cars/bmw-520d.webp', '/assets/cars/mercedes-c200.webp'],
    videoUrl: '/assets/videos/tour-vw-golf-gti.mp4',
    isNewArrival: false,
    featured: false,
    status: 'Available',
    highlights: ['19" Adelaide Alloys', 'Panoramic Sunroof', 'IQ.Light LED Matrix', 'Vienna Leather', 'DCC Adaptive Chassis'],
    description:
      'Crisp Pure White Golf 8 GTI with low mileage, unmolested factory spec, panoramic sunroof, IQ.Light headlights, and razor-sharp DSG performance.',
  },
  {
    id: 'tm-108',
    stockNo: 'TM-2026-108',
    make: 'Audi',
    model: 'Q5 40 TDI Quattro S Line',
    year: 2022,
    price: 679900,
    mileage: 41200,
    bodyType: 'SUV',
    transmission: 'Automatic',
    fuel: 'Diesel',
    engine: '2.0L TDI Quattro',
    power: '140 kW / 400 Nm',
    color: 'Navarra Blue Metallic',
    serviceHistory: 'Full Audi Service History',
    condition: 'DEKRA Certified • Roadworthy',
    image: '/assets/cars/audi-q5.webp',
    thumb: '/assets/cars/thumbs/audi-q5.webp',
    gallery: ['/assets/cars/audi-q5.webp', '/assets/cars/toyota-fortuner.webp', '/assets/cars/bmw-520d.webp'],
    videoUrl: '/assets/videos/tour-audi-q5.mp4',
    isNewArrival: false,
    featured: false,
    status: 'Available',
    highlights: ['Quattro AWD', 'S Line Black Styling', 'Virtual Cockpit Plus', 'Panoramic Glass Roof', 'Bang & Olufsen Sound'],
    description:
      'Finished in head-turning Navarra Blue Metallic, this Audi Q5 S Line blends Quattro confidence, Virtual Cockpit Plus, and exceptional diesel fuel economy.',
  },
];

export function formatZAR(amount) {
  return 'R ' + Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export function formatKm(km) {
  return Math.round(km).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' km';
}

// Standard South African vehicle finance monthly installment estimate
// Default: 10% deposit, 11.75% interest, 72 months, 0% balloon
export function calculateMonthlyPayment({
  price,
  deposit = price * 0.1,
  interestRate = 11.75,
  months = 72,
  balloonPercent = 0,
}) {
  const principal = Math.max(0, price - deposit);
  const balloonAmount = price * (balloonPercent / 100);
  const monthlyRate = interestRate / 100 / 12;

  if (principal <= 0) return 0;
  if (monthlyRate === 0) return (principal - balloonAmount) / months;

  const discountedBalloon = balloonAmount / Math.pow(1 + monthlyRate, months);
  const financedBase = Math.max(0, principal - discountedBalloon);
  const factor =
    (monthlyRate * Math.pow(1 + monthlyRate, months)) /
    (Math.pow(1 + monthlyRate, months) - 1);

  return Math.round(financedBase * factor);
}

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${DEALER_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
