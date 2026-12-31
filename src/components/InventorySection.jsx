import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  SlidersHorizontal,
  Heart,
  MessageCircle,
  ArrowDownWideNarrow,
  Check,
  X,
} from 'lucide-react';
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

const SORT_OPTIONS = [
  { value: 'featured', label: 'Default' },
  { value: 'price-asc', label: 'Price (low to high)' },
  { value: 'price-desc', label: 'Price (high to low)' },
  { value: 'year-asc', label: 'Year (low to high)' },
  { value: 'year-desc', label: 'Year (high to low)' },
  { value: 'mileage-asc', label: 'Mileage (low to high)' },
  { value: 'mileage-desc', label: 'Mileage (high to low)' },
  { value: 'recent', label: 'Most recent' },
];

export default function InventorySection({
  vehicles,
  allVehicles = [],
  loading = false,
  fetchError = false,
  onRetry,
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
  const [sortOpen, setSortOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const sortRef = useRef(null);

  useEffect(() => {
    setVisibleCount(12);
  }, [filters]);

  useEffect(() => {
    const onDocClick = (e) => {
      if (sortRef.current && !sortRef.current.contains(e.target)) {
        setSortOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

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

  const activeFilterCount = [
    filters.query.trim() !== '',
    filters.make !== 'All',
    filters.bodyType !== 'All',
    filters.minPrice !== 'All',
    filters.maxPrice !== 'All',
    filters.minYear !== 'All',
    filters.maxYear !== 'All',
    filters.maxMileage !== 'All',
    filters.transmission !== 'All',
    filters.fuel !== 'All',
  ].filter(Boolean).length;

  const currentSortLabel =
    SORT_OPTIONS.find((o) => o.value === filters.sort)?.label || 'Default';

  const visibleVehicles = vehicles.slice(0, visibleCount);
  const remaining = Math.max(0, vehicles.length - visibleCount);

  return (
    <section id="showroom" className="section section-showroom">
      <div className="container">
        <div className="section-header" style={{ marginBottom: 20 }}>
          <div>
            <div className="section-eyebrow">
              <SlidersHorizontal size={14} />
              Live Showroom Inventory
            </div>
            <h2 className="section-title">Cars For Sale</h2>
          </div>
        </div>

        {/* SLEEK SINGLE-ROW CARS.CO.ZA-STYLE TOOLBAR */}
        <div className="showroom-toolbar">
          <div className="showroom-count tabular">
            {loading ? (
          <div className="vehicles-grid">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                style={{
                  background: '#fff',
                  borderRadius: 16,
                  border: '1px solid #e2e8f0',
                  height: 390,
                  padding: 18,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                }}
              >
                <div style={{ height: 200, borderRadius: 12, background: '#e9f0fa' }} />
                <div style={{ height: 20, width: '72%', borderRadius: 8, background: '#e9f0fa' }} />
                <div style={{ height: 34, width: '50%', borderRadius: 8, background: '#e9f0fa' }} />
                <div style={{ height: 36, width: '100%', borderRadius: 10, background: '#f1f5f9', marginTop: 'auto' }} />
              </div>
            ))}
          </div>
        ) : fetchError ? (
          <div
            style={{
              background: '#fff',
              borderRadius: 18,
              padding: '48px 20px',
              textAlign: 'center',
              border: '1px solid #fecaca',
            }}
          >
            <h3 style={{ color: '#0a1a40', marginBottom: 8 }}>
              Could not load live showroom inventory
            </h3>
            <p style={{ color: '#64748b', marginBottom: 20 }}>
              Please check your internet connection and tap retry.
            </p>
            <button type="button" className="btn btn-primary" onClick={onRetry}>
              Retry Loading Vehicles
            </button>
          </div>
        ) : vehicles.length === 0 ? (
              <span>0 vehicles found</span>
            ) : (
              <span>
                <strong>1 - {visibleVehicles.length}</strong> of <strong>{vehicles.length}</strong>{' '}
                vehicles
              </span>
            )}
            {activeFilterCount > 0 && (
              <button type="button" className="toolbar-clear-btn" onClick={onResetFilters}>
                <X size={13} />
                Clear ({activeFilterCount})
              </button>
            )}
          </div>

          <div className="showroom-toolbar-actions">
            <button
              type="button"
              className={`toolbar-pill ${filtersOpen || activeFilterCount > 0 ? 'active' : ''}`}
              onClick={() => setFiltersOpen((v) => !v)}
            >
              <SlidersHorizontal size={15} />
              Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
            </button>

            <button
              type="button"
              className={`toolbar-pill ${filters.savedOnly ? 'active' : ''}`}
              onClick={() => onChangeFilter('savedOnly', !filters.savedOnly)}
            >
              <Heart size={15} fill={filters.savedOnly ? 'currentColor' : 'none'} />
              Saved ({savedIds.length})
            </button>

            {/* CARS.CO.ZA-STYLE SORT DROPDOWN POPOVER */}
            <div className="sort-dropdown-wrap" ref={sortRef}>
              <button
                type="button"
                className={`sort-trigger-btn ${sortOpen ? 'open' : ''}`}
                onClick={() => setSortOpen((v) => !v)}
                aria-expanded={sortOpen}
              >
                <ArrowDownWideNarrow size={16} />
                <span>Sort: {currentSortLabel}</span>
              </button>

              {sortOpen && (
                <div className="sort-popover" role="menu">
                  {SORT_OPTIONS.map((opt) => {
                    const selected = filters.sort === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        role="menuitemradio"
                        aria-checked={selected}
                        className={`sort-radio-item ${selected ? 'selected' : ''}`}
                        onClick={() => {
                          onChangeFilter('sort', opt.value);
                          setSortOpen(false);
                        }}
                      >
                        <span className={`sort-radio-circle ${selected ? 'checked' : ''}`}>
                          {selected && <Check size={12} strokeWidth={3} />}
                        </span>
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* COLLAPSIBLE FILTERS DRAWER (ONLY SHOWN WHEN CLICKED) */}
        {filtersOpen && (
          <div className="filter-bar filter-drawer-open">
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

              <button
                type="button"
                className="btn btn-outline"
                style={{ height: 42, padding: '0 14px', fontSize: '0.84rem' }}
                onClick={onResetFilters}
              >
                Reset All
              </button>
            </div>
          </div>
        )}

        {loading ? (
          <div className="vehicles-grid">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                style={{
                  background: '#fff',
                  borderRadius: 16,
                  border: '1px solid #e2e8f0',
                  height: 390,
                  padding: 18,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                }}
              >
                <div style={{ height: 200, borderRadius: 12, background: '#e9f0fa' }} />
                <div style={{ height: 20, width: '72%', borderRadius: 8, background: '#e9f0fa' }} />
                <div style={{ height: 34, width: '50%', borderRadius: 8, background: '#e9f0fa' }} />
                <div style={{ height: 36, width: '100%', borderRadius: 10, background: '#f1f5f9', marginTop: 'auto' }} />
              </div>
            ))}
          </div>
        ) : fetchError ? (
          <div
            style={{
              background: '#fff',
              borderRadius: 18,
              padding: '48px 20px',
              textAlign: 'center',
              border: '1px solid #fecaca',
            }}
          >
            <h3 style={{ color: '#0a1a40', marginBottom: 8 }}>
              Could not load live showroom inventory
            </h3>
            <p style={{ color: '#64748b', marginBottom: 20 }}>
              Please check your internet connection and tap retry.
            </p>
            <button type="button" className="btn btn-primary" onClick={onRetry}>
              Retry Loading Vehicles
            </button>
          </div>
        ) : vehicles.length === 0 ? (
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
