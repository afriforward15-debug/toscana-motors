import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Sparkles,
  RotateCcw,
  MessageCircle,
  ArrowRight,
} from 'lucide-react';
import {
  DEALER_INFO,
  SA_MAKES,
  SA_BODY_TYPES,
  SA_FUEL_TYPES,
  SA_PRICE_STEPS,
  SA_YEAR_OPTIONS,
  SA_MILEAGE_OPTIONS,
  formatZAR,
  formatKm,
  buildWhatsAppUrl,
} from '../data/vehicles';

const EMPTY_SEARCH = {
  query: '',
  make: 'All',
  bodyType: 'All',
  fuel: 'All',
  minPrice: 'All',
  maxPrice: 'All',
  minYear: 'All',
  maxYear: 'All',
  maxMileage: 'All',
  transmission: 'All',
};

export default function Hero({
  vehicles,
  onHeroSearch,
  onQuickFilter,
  onSelectVehicle,
}) {
  const newArrivals = vehicles.filter((v) => v.isNewArrival && v.status !== 'Sold').slice(0, 4);
  const showcaseList = newArrivals.length > 0 ? newArrivals : vehicles.slice(0, 4);

  const [activeIndex, setActiveIndex] = useState(0);
  const [form, setForm] = useState(EMPTY_SEARCH);

  useEffect(() => {
    if (showcaseList.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % showcaseList.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [showcaseList.length]);

  const currentCar = showcaseList[activeIndex % Math.max(1, showcaseList.length)];

  // Count how many stock vehicles exist per make
  const makeCounts = useMemo(() => {
    const map = {};
    vehicles.forEach((v) => {
      map[v.make] = (map[v.make] || 0) + 1;
    });
    return map;
  }, [vehicles]);

  const allMakes = useMemo(() => {
    const set = new Set([...SA_MAKES, ...Object.keys(makeCounts)]);
    return Array.from(set).sort();
  }, [makeCounts]);

  const inStockMakes = allMakes.filter((m) => makeCounts[m] > 0);
  const otherMakes = allMakes.filter((m) => !makeCounts[m]);

  // Live preview count matching current hero search card selections
  const liveMatchCount = useMemo(() => {
    const q = form.query.trim().toLowerCase();
    return vehicles.filter((v) => {
      if (form.make !== 'All' && v.make !== form.make) return false;
      if (form.bodyType !== 'All' && v.bodyType !== form.bodyType) return false;
      if (form.fuel !== 'All' && v.fuel !== form.fuel) return false;
      if (form.transmission !== 'All' && v.transmission !== form.transmission) return false;
      if (form.minPrice !== 'All' && v.price < Number(form.minPrice)) return false;
      if (form.maxPrice !== 'All' && v.price > Number(form.maxPrice)) return false;
      if (form.minYear !== 'All' && v.year < Number(form.minYear)) return false;
      if (form.maxYear !== 'All' && v.year > Number(form.maxYear)) return false;
      if (form.maxMileage !== 'All' && v.mileage > Number(form.maxMileage)) return false;
      if (q) {
        const hay = `${v.year} ${v.make} ${v.model} ${v.stockNo} ${v.bodyType} ${v.color}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).length;
  }, [vehicles, form]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onHeroSearch(form);
    document.getElementById('showroom')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleReset = () => {
    setForm(EMPTY_SEARCH);
    onHeroSearch(EMPTY_SEARCH);
  };

  return (
    <section id="top" className="hero">
      <div className="hero-media">
        <div className="hero-poster-fallback" />
      </div>
      <div className="hero-overlay" />

      <div className="container hero-content">
        <div className="hero-cars-grid">
          {/* LEFT: MODERN CARS.CO.ZA-STYLE SEARCH CARD */}
          <div>
            <div className="hero-heading-compact">
              <div className="hero-eyebrow">
                <span className="pulse-dot" />
                Kempton Park’s Trusted Dealership
              </div>
              <h1 className="hero-title hero-title-sm">
                Quality Used Cars <span>For Sale</span>
              </h1>
              <p className="hero-tagline-italic">Drive Your Dreams Today — 19 Monument Road</p>
            </div>

            <form className="cars-search-card" onSubmit={handleSubmit}>
              {/* Keyword Search Pill */}
              <div className="cars-search-input-wrap">
                <Search size={18} className="cars-search-icon" />
                <input
                  type="text"
                  className="cars-search-input"
                  placeholder='Try "VW Polo", "Audi A5", "Tiguan"...'
                  value={form.query}
                  onChange={(e) => setForm({ ...form, query: e.target.value })}
                />
              </div>

              {/* Makes Dropdown (In Stock + All SA Makes) */}
              <select
                className="cars-select cars-select-full"
                aria-label="Makes & Models"
                value={form.make}
                onChange={(e) => setForm({ ...form, make: e.target.value })}
              >
                <option value="All">All Makes ({vehicles.length} in stock)</option>
                <optgroup label="In Stock Now">
                  {inStockMakes.map((m) => (
                    <option key={m} value={m}>
                      {m} ({makeCounts[m]})
                    </option>
                  ))}
                </optgroup>
                <optgroup label="All South African Makes">
                  {otherMakes.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </optgroup>
              </select>

              {/* Row 1: Body Type | Fuel Type */}
              <div className="cars-row-2">
                <select
                  className="cars-select"
                  aria-label="Body Type"
                  value={form.bodyType}
                  onChange={(e) => setForm({ ...form, bodyType: e.target.value })}
                >
                  <option value="All">Body Type</option>
                  {SA_BODY_TYPES.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>

                <select
                  className="cars-select"
                  aria-label="Fuel Type"
                  value={form.fuel}
                  onChange={(e) => setForm({ ...form, fuel: e.target.value })}
                >
                  <option value="All">Fuel Type</option>
                  {SA_FUEL_TYPES.map((f) => (
                    <option key={f} value={f}>{f}</option>
                  ))}
                </select>
              </div>

              {/* Row 2: Min Price | Max Price */}
              <div className="cars-row-2">
                <select
                  className="cars-select tabular"
                  aria-label="Min Price"
                  value={form.minPrice}
                  onChange={(e) => setForm({ ...form, minPrice: e.target.value })}
                >
                  <option value="All">Min Price</option>
                  {SA_PRICE_STEPS.map((p) => (
                    <option key={p} value={p}>{formatZAR(p)}</option>
                  ))}
                </select>

                <select
                  className="cars-select tabular"
                  aria-label="Max Price"
                  value={form.maxPrice}
                  onChange={(e) => setForm({ ...form, maxPrice: e.target.value })}
                >
                  <option value="All">Max Price</option>
                  {SA_PRICE_STEPS.map((p) => (
                    <option key={p} value={p}>{formatZAR(p)}</option>
                  ))}
                </select>
              </div>

              {/* Row 3: Min Year | Max Year */}
              <div className="cars-row-2">
                <select
                  className="cars-select tabular"
                  aria-label="Min Year"
                  value={form.minYear}
                  onChange={(e) => setForm({ ...form, minYear: e.target.value })}
                >
                  <option value="All">Min Year</option>
                  {SA_YEAR_OPTIONS.map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>

                <select
                  className="cars-select tabular"
                  aria-label="Max Year"
                  value={form.maxYear}
                  onChange={(e) => setForm({ ...form, maxYear: e.target.value })}
                >
                  <option value="All">Max Year</option>
                  {SA_YEAR_OPTIONS.map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </div>

              {/* Row 4: Max Mileage | Transmission */}
              <div className="cars-row-2">
                <select
                  className="cars-select tabular"
                  aria-label="Max Mileage"
                  value={form.maxMileage}
                  onChange={(e) => setForm({ ...form, maxMileage: e.target.value })}
                >
                  <option value="All">Max Mileage</option>
                  {SA_MILEAGE_OPTIONS.map((km) => (
                    <option key={km} value={km}>Up to {formatKm(km)}</option>
                  ))}
                </select>

                <select
                  className="cars-select"
                  aria-label="Transmission"
                  value={form.transmission}
                  onChange={(e) => setForm({ ...form, transmission: e.target.value })}
                >
                  <option value="All">Transmission</option>
                  <option value="Automatic">Automatic</option>
                  <option value="Manual">Manual</option>
                </select>
              </div>

              <div className="cars-reset-row">
                <button type="button" className="cars-reset-btn" onClick={handleReset}>
                  <RotateCcw size={14} />
                  Reset
                </button>
              </div>

              <button type="submit" className="btn btn-primary cars-submit-btn tabular">
                <Search size={17} />
                Search {liveMatchCount} {liveMatchCount === 1 ? 'Car' : 'Cars'}
              </button>
            </form>
          </div>

          {/* RIGHT: SHOWROOM SPOTLIGHT + ROTATING NEW ARRIVALS */}
          <div className="hero-right-col">
            {currentCar && (
              <div className="arrivals-widget" aria-label="New Arrivals live showcase">
                <div className="arrivals-header">
                  <div className="arrivals-badge">
                    <Sparkles size={14} />
                    New Arrivals • Live
                  </div>
                  <span className="arrivals-counter tabular">
                    {activeIndex + 1} / {showcaseList.length}
                  </span>
                </div>

                <div
                  className="arrivals-stage"
                  onClick={() => onSelectVehicle(currentCar)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && onSelectVehicle(currentCar)}
                >
                  <img
                    key={currentCar.id}
                    src={currentCar.image}
                    alt={`${currentCar.year} ${currentCar.make} ${currentCar.model}`}
                  />
                  <div className="arrivals-stage-overlay">
                    <div>
                      <div className="arrivals-car-name">
                        {currentCar.year} {currentCar.make} {currentCar.model}
                      </div>
                      <div className="arrivals-car-meta tabular">
                        {formatKm(currentCar.mileage)} • {currentCar.transmission} • {currentCar.fuel}
                      </div>
                    </div>
                    <span className="arrivals-price-pill tabular">
                      {formatZAR(currentCar.price)}
                    </span>
                  </div>
                </div>

                <div className="arrivals-progress-track">
                  <div key={currentCar.id + activeIndex} className="arrivals-progress-fill" />
                </div>

                <div className="arrivals-thumbs">
                  {showcaseList.map((car, idx) => (
                    <button
                      key={car.id}
                      type="button"
                      className={`arrivals-thumb ${idx === activeIndex ? 'active' : ''}`}
                      onClick={() => setActiveIndex(idx)}
                      title={`${car.year} ${car.make} ${car.model}`}
                    >
                      <img src={car.thumb || car.image} alt={car.model} decoding="async" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="hero-right-cta">
              <div className="quick-pills hero-quick-pills">
                <button
                  type="button"
                  className="hero-dark-pill"
                  onClick={() => onQuickFilter({ bodyType: 'Hatchback' })}
                >
                  Hatchbacks
                </button>
                <button
                  type="button"
                  className="hero-dark-pill"
                  onClick={() => onQuickFilter({ bodyType: 'SUV' })}
                >
                  SUVs
                </button>
                <button
                  type="button"
                  className="hero-dark-pill"
                  onClick={() => onQuickFilter({ bodyType: 'Bakkie' })}
                >
                  Bakkies
                </button>
                <button
                  type="button"
                  className="hero-dark-pill"
                  onClick={() => onQuickFilter({ maxPrice: '150000' })}
                >
                  Under R 150k
                </button>
              </div>

              <div className="hero-cta-row" style={{ marginBottom: 0, marginTop: 14 }}>
                <a href="#showroom" className="btn btn-glass">
                  View All Stock
                  <ArrowRight size={16} />
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Hi Toscana Motors, I would like to speak with a sales consultant about your available vehicles.'
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-whatsapp"
                >
                  <MessageCircle size={17} />
                  WhatsApp {DEALER_INFO.whatsappDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
