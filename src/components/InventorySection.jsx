import React, { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, Heart, MessageCircle } from 'lucide-react';
import {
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
import VehicleCard from './VehicleCard';

export default function InventorySection({
  vehicles,
  allVehicles = [],
  filters,
  onChangeFilter,
  onResetFilters,
  savedIds,
  compareIds,
  onToggleSave,
  onToggleCompare,
  onOpenDetail,
}) {
  const [visibleCount, setVisibleCount] = useState(12);

  useEffect(() => {
    setVisibleCount(12);
  }, [filters]);

  const makeCounts = useMemo(() => {
    const map = {};
    allVehicles.forEach((v) => {
      map[v.make] = (map[v.make] || 0) + 1;
    });
    return map;
  }, [allVehicles]);

  const allMakes = useMemo(() => {
    const set = new Set([...SA_MAKES, ...Object.keys(makeCounts)]);
    return Array.from(set).sort();
  }, [makeCounts]);

  const inStockMakes = allMakes.filter((m) => makeCounts[m] > 0);
  const otherMakes = allMakes.filter((m) => !makeCounts[m]);

  const visibleVehicles = vehicles.slice(0, visibleCount);
  const remaining = Math.max(0, vehicles.length - visibleCount);

  return (
    <section id="showroom" className="section section-showroom">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-eyebrow">
              <SlidersHorizontal size={14} />
              Live Showroom Inventory
            </div>
            <h2 className="section-title">Explore Quality Pre-Owned Vehicles</h2>
            <p className="section-subtitle">
              Filter by make, price range, year, mileage, body type, or transmission — or open any
              vehicle for full photo galleries and direct WhatsApp finance enquiries.
            </p>
          </div>
        </div>

        <div className="filter-bar">
          <div className="filter-grid filter-grid-expanded">
            <div className="filter-input-wrap">
              <Search size={16} />
              <input
                type="text"
                className="filter-input with-icon"
                placeholder="Search make, model, stock #..."
                value={filters.query}
                onChange={(e) => onChangeFilter('query', e.target.value)}
              />
            </div>

            <select
              className="filter-input"
              value={filters.make}
              onChange={(e) => onChangeFilter('make', e.target.value)}
              aria-label="Filter by make"
            >
              <option value="All">All Makes</option>
              <optgroup label="In Stock Now">
                {inStockMakes.map((m) => (
                  <option key={m} value={m}>
                    {m} ({makeCounts[m]})
                  </option>
                ))}
              </optgroup>
              <optgroup label="All SA Makes">
                {otherMakes.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </optgroup>
            </select>

            <select
              className="filter-input"
              value={filters.bodyType}
              onChange={(e) => onChangeFilter('bodyType', e.target.value)}
              aria-label="Filter by body type"
            >
              <option value="All">All Body Types</option>
              {SA_BODY_TYPES.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>

            <select
              className="filter-input tabular"
              value={filters.minPrice}
              onChange={(e) => onChangeFilter('minPrice', e.target.value)}
              aria-label="Filter by min price"
            >
              <option value="All">Min Price</option>
              {SA_PRICE_STEPS.map((p) => (
                <option key={p} value={p}>{formatZAR(p)}</option>
              ))}
            </select>

            <select
              className="filter-input tabular"
              value={filters.maxPrice}
              onChange={(e) => onChangeFilter('maxPrice', e.target.value)}
              aria-label="Filter by max price"
            >
              <option value="All">Max Price</option>
              {SA_PRICE_STEPS.map((p) => (
                <option key={p} value={p}>{formatZAR(p)}</option>
              ))}
            </select>

            <select
              className="filter-input tabular"
              value={filters.minYear}
              onChange={(e) => onChangeFilter('minYear', e.target.value)}
              aria-label="Filter by min year"
            >
              <option value="All">Min Year</option>
              {SA_YEAR_OPTIONS.map((y) => (
                <option key={y} value={y}>{y}+</option>
              ))}
            </select>

            <select
              className="filter-input tabular"
              value={filters.maxMileage}
              onChange={(e) => onChangeFilter('maxMileage', e.target.value)}
              aria-label="Filter by max mileage"
            >
              <option value="All">Max Mileage</option>
              {SA_MILEAGE_OPTIONS.map((km) => (
                <option key={km} value={km}>Up to {formatKm(km)}</option>
              ))}
            </select>

            <select
              className="filter-input"
              value={filters.transmission}
              onChange={(e) => onChangeFilter('transmission', e.target.value)}
              aria-label="Filter by transmission"
            >
              <option value="All">Transmission</option>
              <option value="Automatic">Automatic</option>
              <option value="Manual">Manual</option>
            </select>

            <select
              className="filter-input"
              value={filters.fuel}
              onChange={(e) => onChangeFilter('fuel', e.target.value)}
              aria-label="Filter by fuel type"
            >
              <option value="All">All Fuel Types</option>
              {SA_FUEL_TYPES.map((f) => (
                <option key={f} value={f}>{f}</option>
              ))}
            </select>

            <select
              className="filter-input"
              value={filters.sort}
              onChange={(e) => onChangeFilter('sort', e.target.value)}
              aria-label="Sort vehicles"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="year-desc">Newest Year</option>
              <option value="mileage-asc">Lowest Mileage</option>
            </select>
          </div>

          <div className="filter-footer">
            <div className="results-count tabular">
              Showing <span>{vehicles.length}</span> quality vehicle{vehicles.length === 1 ? '' : 's'}
            </div>

            <div className="filter-toggles">
              <button
                type="button"
                className={`toggle-chip ${filters.savedOnly ? 'active' : ''}`}
                onClick={() => onChangeFilter('savedOnly', !filters.savedOnly)}
              >
                <Heart size={14} />
                Saved ({savedIds.length})
              </button>

              <button type="button" className="reset-link" onClick={onResetFilters}>
                Reset Filters
              </button>
            </div>
          </div>
        </div>

        {vehicles.length === 0 ? (
          <div
            style={{
              background: '#fff',
              borderRadius: 18,
              padding: '48px 20px',
              textAlign: 'center',
              border: '1px solid #e2e8f0',
            }}
          >
            <h3 style={{ color: '#0a1a40', marginBottom: 8 }}>
              No vehicles match your current filters
            </h3>
            <p style={{ color: '#64748b', marginBottom: 20, maxWidth: 480, marginInline: 'auto' }}>
              Looking for a specific {filters.make !== 'All' ? filters.make : 'vehicle'}? Message
              our Kempton Park team on WhatsApp and we’ll help source it for you, or reset filters
              to browse all available stock.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10 }}>
              <button type="button" className="btn btn-primary" onClick={onResetFilters}>
                Show All Vehicles
              </button>
              <a
                href={buildWhatsAppUrl(
                  `Hi Toscana Motors, I'm looking for a ${filters.make !== 'All' ? filters.make : 'car'}${filters.bodyType !== 'All' ? ' ' + filters.bodyType : ''}. Do you have anything coming in?`
                )}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={16} />
                Ask Us to Source It on WhatsApp
              </a>
            </div>
          </div>
        ) : (
          <>
            <div className="vehicles-grid">
              {visibleVehicles.map((vehicle) => (
                <VehicleCard
                  key={vehicle.id}
                  vehicle={vehicle}
                  isSaved={savedIds.includes(vehicle.id)}
                  isCompared={compareIds.includes(vehicle.id)}
                  onToggleSave={onToggleSave}
                  onToggleCompare={onToggleCompare}
                  onOpenDetail={onOpenDetail}
                />
              ))}
            </div>

            {remaining > 0 && (
              <div style={{ textAlign: 'center', marginTop: 32 }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setVisibleCount((c) => c + 12)}
                >
                  Load More Vehicles ({remaining} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
