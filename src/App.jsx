import React, { useEffect, useMemo, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { DEALER_INFO, buildWhatsAppUrl } from './data/vehicles';
import { supabase, mapVehicleRow } from './lib/supabase';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustStrip from './components/TrustStrip';
import InventorySection from './components/InventorySection';
import VehicleModal from './components/VehicleModal';
import CompareDrawer from './components/CompareDrawer';
import FinanceTradeIn from './components/FinanceTradeIn';
import ShowroomFooter from './components/ShowroomFooter';

const DEFAULT_FILTERS = {
  query: '',
  make: 'All',
  bodyType: 'All',
  minPrice: 'All',
  maxPrice: 'All',
  minYear: 'All',
  maxYear: 'All',
  maxMileage: 'All',
  transmission: 'All',
  fuel: 'All',
  sort: 'featured',
  savedOnly: false,
};

export default function App() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(false);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [savedIds, setSavedIds] = useState(() => {
    try {
      const s = localStorage.getItem('toscana_saved_v1');
      return s ? JSON.parse(s) : [];
    } catch {
      return [];
    }
  });
  const [compareIds, setCompareIds] = useState([]);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [toast, setToast] = useState('');

  const loadVehicles = async () => {
    if (!supabase) {
      setFetchError(true);
      setLoading(false);
      return;
    }
    setLoading(true);
    setFetchError(false);
    try {
      const { data, error } = await supabase
        .from('vehicles')
        .select('*')
        .order('created_at', { ascending: false });

      if (error || !Array.isArray(data)) {
        setFetchError(true);
      } else {
        setVehicles(data.map(mapVehicleRow));
      }
    } catch {
      setFetchError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVehicles();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('toscana_saved_v1', JSON.stringify(savedIds));
    } catch {
      // ignore storage errors
    }
  }, [savedIds]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  const filteredVehicles = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    const list = vehicles.filter((v) => {
      if (filters.make !== 'All' && v.make !== filters.make) return false;
      if (filters.bodyType !== 'All' && v.bodyType !== filters.bodyType) return false;
      if (filters.fuel !== 'All' && v.fuel !== filters.fuel) return false;
      if (filters.transmission !== 'All' && v.transmission !== filters.transmission) return false;
      if (filters.minPrice !== 'All' && v.price < Number(filters.minPrice)) return false;
      if (filters.maxPrice !== 'All' && v.price > Number(filters.maxPrice)) return false;
      if (filters.minYear !== 'All' && v.year < Number(filters.minYear)) return false;
      if (filters.maxYear !== 'All' && v.year > Number(filters.maxYear)) return false;
      if (filters.maxMileage !== 'All' && v.mileage > Number(filters.maxMileage)) return false;
      if (filters.savedOnly && !savedIds.includes(v.id)) return false;
      if (q) {
        const hay = `${v.year} ${v.make} ${v.model} ${v.stockNo} ${v.bodyType} ${v.color}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (filters.sort) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'year-asc':
        sorted.sort((a, b) => a.year - b.year);
        break;
      case 'year-desc':
        sorted.sort((a, b) => b.year - a.year);
        break;
      case 'mileage-asc':
        sorted.sort((a, b) => a.mileage - b.mileage);
        break;
      case 'mileage-desc':
        sorted.sort((a, b) => b.mileage - a.mileage);
        break;
      case 'recent':
        sorted.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
        break;
      default:
        sorted.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
    }
    return sorted;
  }, [vehicles, filters, savedIds]);

  const handleChangeFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleHeroSearch = (partialFilters) => {
    setFilters({ ...DEFAULT_FILTERS, ...partialFilters });
  };

  const handleQuickFilter = (partial) => {
    setFilters({ ...DEFAULT_FILTERS, ...partial });
    document.getElementById('showroom')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleToggleSave = (id) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? 'Removed from saved vehicles' : 'Saved to your shortlist');
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const handleToggleCompare = (id) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) {
        showToast('You can compare up to 3 vehicles at once.');
        return prev;
      }
      return [...prev, id];
    });
  };

  const comparedVehicles = vehicles.filter((v) => compareIds.includes(v.id));

  return (
    <>
      <Navbar
        savedCount={savedIds.length}
        showSavedOnly={filters.savedOnly}
        onToggleSavedOnly={() => handleChangeFilter('savedOnly', !filters.savedOnly)}
      />

      <main>
        <Hero
          vehicles={vehicles}
          onHeroSearch={handleHeroSearch}
          onQuickFilter={handleQuickFilter}
          onSelectVehicle={(car) => setSelectedVehicle(car)}
        />

        <TrustStrip />

        <InventorySection
          vehicles={filteredVehicles}
          allVehicles={vehicles}
          loading={loading}
          fetchError={fetchError}
          onRetry={loadVehicles}
          filters={filters}
          onChangeFilter={handleChangeFilter}
          onResetFilters={() => setFilters(DEFAULT_FILTERS)}
          savedIds={savedIds}
          compareIds={compareIds}
          onToggleSave={handleToggleSave}
          onToggleCompare={handleToggleCompare}
          onOpenDetail={(car) => setSelectedVehicle(car)}
        />

        <FinanceTradeIn onShowToast={showToast} />
      </main>

      <ShowroomFooter />

      {selectedVehicle && (
        <VehicleModal
          vehicle={selectedVehicle}
          onClose={() => setSelectedVehicle(null)}
          onShowToast={showToast}
        />
      )}

      <CompareDrawer
        vehicles={comparedVehicles}
        onRemove={(id) => setCompareIds((prev) => prev.filter((x) => x !== id))}
        onClear={() => setCompareIds([])}
        onOpenDetail={(car) => setSelectedVehicle(car)}
      />

      <a
        href={buildWhatsAppUrl(
          `Hi ${DEALER_INFO.name}, I'm browsing your website and would like some assistance.`
        )}
        target="_blank"
        rel="noreferrer"
        className="floating-whatsapp"
        title={`WhatsApp Toscana Motors (${DEALER_INFO.whatsappDisplay})`}
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={26} />
      </a>

      {toast && <div className="toast">{toast}</div>}
    </>
  );
}
