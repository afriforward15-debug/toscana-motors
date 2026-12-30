import React, { useEffect, useState } from 'react';
import { Search, SlidersHorizontal, PlayCircle, Heart } from 'lucide-react';
import VehicleCard from './VehicleCard';

export default function InventorySection({
  vehicles,
  makes,
  bodyTypes,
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
            <h2 className="section-title">Explore Certified Pre-Owned Vehicles</h2>
            <p className="section-subtitle">
              Hover over any vehicle with a <strong>Video Tour</strong> badge for an instant
              walkaround preview, or open any car to customize your South African bank finance.
            </p>
          </div>
        </div>

        <div className="filter-bar">
          <div className="filter-grid">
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
              {makes.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>

            <select
              className="filter-input"
              value={filters.bodyType}
              onChange={(e) => onChangeFilter('bodyType', e.target.value)}
              aria-label="Filter by body type"
            >
              <option value="All">All Body Types</option>
              {bodyTypes.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>

            <select
              className="filter-input"
              value={filters.maxPrice}
              onChange={(e) => onChangeFilter('maxPrice', e.target.value)}
              aria-label="Filter by max price"
            >
              <option value="All">Any Price</option>
              <option value="150000">Up to R 150 000</option>
              <option value="200000">Up to R 200 000</option>
              <option value="250000">Up to R 250 000</option>
              <option value="350000">Up to R 350 000</option>
            </select>

            <select
              className="filter-input"
              value={filters.fuel}
              onChange={(e) => onChangeFilter('fuel', e.target.value)}
              aria-label="Filter by fuel type"
            >
              <option value="All">All Fuel Types</option>
              <option value="Diesel">Diesel</option>
              <option value="Petrol">Petrol</option>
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
                className={`toggle-chip ${filters.videoOnly ? 'active' : ''}`}
                onClick={() => onChangeFilter('videoOnly', !filters.videoOnly)}
              >
                <PlayCircle size={14} />
                Video Tours Only
              </button>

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
              padding: '56px 24px',
              textAlign: 'center',
              border: '1px solid #e2e8f0',
            }}
          >
            <h3 style={{ color: '#0a1a40', marginBottom: 8 }}>
              No vehicles match your current filters
            </h3>
            <p style={{ color: '#64748b', marginBottom: 18 }}>
              Try widening your price or body type selection, or reset all filters.
            </p>
            <button type="button" className="btn btn-primary" onClick={onResetFilters}>
              Show All Vehicles
            </button>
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
