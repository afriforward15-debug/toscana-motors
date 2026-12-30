import React, { useEffect, useState } from 'react';
import {
  Search,
  ArrowRight,
  Sparkles,
  PlayCircle,
  MessageCircle,
} from 'lucide-react';
import {
  DEALER_INFO,
  HERO_VIDEO_URL,
  formatZAR,
  formatKm,
  buildWhatsAppUrl,
} from '../data/vehicles';

export default function Hero({
  vehicles,
  makes,
  bodyTypes,
  onHeroSearch,
  onQuickFilter,
  onSelectVehicle,
}) {
  const newArrivals = vehicles.filter((v) => v.isNewArrival && v.status !== 'Sold').slice(0, 4);
  const showcaseList = newArrivals.length > 0 ? newArrivals : vehicles.slice(0, 4);

  const [activeIndex, setActiveIndex] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);

  const [selectedMake, setSelectedMake] = useState('All');
  const [selectedBody, setSelectedBody] = useState('All');
  const [selectedMaxPrice, setSelectedMaxPrice] = useState('All');

  useEffect(() => {
    if (showcaseList.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % showcaseList.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [showcaseList.length]);

  const currentCar = showcaseList[activeIndex % Math.max(1, showcaseList.length)];
  const availableCount = vehicles.filter((v) => v.status !== 'Sold').length;

  const handleSubmit = (e) => {
    e.preventDefault();
    onHeroSearch({
      make: selectedMake,
      bodyType: selectedBody,
      maxPrice: selectedMaxPrice,
    });
    document.getElementById('showroom')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" className="hero">
      <div className="hero-media">
        {!videoPlaying && <div className="hero-poster-fallback" />}
        {!videoFailed && (
          <video
            className="hero-video"
            src={HERO_VIDEO_URL}
            poster="/assets/cars/bmw-520d.webp"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onPlaying={() => setVideoPlaying(true)}
            onError={() => setVideoFailed(true)}
          />
        )}
      </div>
      <div className="hero-overlay" />

      <div className="container hero-content">
        <div className="hero-top-grid">
          <div>
            <div className="hero-eyebrow">
              <span className="pulse-dot" />
              Kempton Park’s Premier Pre-Owned Showroom
            </div>

            <h1 className="hero-title">
              Drive Your <span>Dreams Today.</span>
            </h1>

            <p className="hero-subtitle">
              Hand-picked, DEKRA-certified pre-owned vehicles with instant South African bank
              finance, video walkarounds, and nationwide delivery from 19 Monument Road, Kempton Park.
            </p>

            <div className="hero-cta-row">
              <a href="#showroom" className="btn btn-primary">
                Explore {availableCount} Vehicles
                <ArrowRight size={17} />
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

            <div className="hero-stats">
              <div className="hero-stat">
                <strong>5 Major Banks</strong>
                <span>Fast Finance Approval</span>
              </div>
              <div className="hero-stat">
                <strong>100% Certified</strong>
                <span>Roadworthy &amp; Verified</span>
              </div>
              <div className="hero-stat">
                <strong>Same-Day</strong>
                <span>Trade-In Valuations</span>
              </div>
            </div>
          </div>

          {/* ROTATING NEW ARRIVALS MINI-SHOWCASE */}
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
        </div>

        {/* FLOATING AUTOTRADER-STYLE QUICK SEARCH */}
        <form className="hero-search-card" onSubmit={handleSubmit}>
          <div className="hero-search-grid">
            <div className="search-field">
              <label htmlFor="hero-make">Make</label>
              <select
                id="hero-make"
                value={selectedMake}
                onChange={(e) => setSelectedMake(e.target.value)}
              >
                <option value="All">All Makes</option>
                {makes.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div className="search-field">
              <label htmlFor="hero-body">Body Type</label>
              <select
                id="hero-body"
                value={selectedBody}
                onChange={(e) => setSelectedBody(e.target.value)}
              >
                <option value="All">All Body Types</option>
                {bodyTypes.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div className="search-field">
              <label htmlFor="hero-price">Max Price (ZAR)</label>
              <select
                id="hero-price"
                value={selectedMaxPrice}
                onChange={(e) => setSelectedMaxPrice(e.target.value)}
              >
                <option value="All">Any Price</option>
                <option value="150000">Up to R 150 000</option>
                <option value="200000">Up to R 200 000</option>
                <option value="250000">Up to R 250 000</option>
                <option value="350000">Up to R 350 000</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary hero-search-btn">
              <Search size={18} />
              Search Stock
            </button>
          </div>

          <div className="quick-pills">
            <span className="quick-pills-label">Popular Searches:</span>
            <button
              type="button"
              className="quick-pill"
              onClick={() => onQuickFilter({ bodyType: 'Hatchback' })}
            >
              Hatchbacks
            </button>
            <button
              type="button"
              className="quick-pill"
              onClick={() => onQuickFilter({ bodyType: 'SUV' })}
            >
              SUVs &amp; Crossovers
            </button>
            <button
              type="button"
              className="quick-pill"
              onClick={() => onQuickFilter({ bodyType: 'Bakkie' })}
            >
              Bakkies
            </button>
            <button
              type="button"
              className="quick-pill"
              onClick={() => onQuickFilter({ maxPrice: '160000' })}
            >
              Under R 160 000
            </button>
            <button
              type="button"
              className="quick-pill"
              onClick={() => onQuickFilter({ videoOnly: true })}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
            >
              <PlayCircle size={14} />
              With Video Tour
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
