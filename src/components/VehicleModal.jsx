import React, { useEffect, useState } from 'react';
import {
  X,
  Camera,
  CheckCircle2,
  Landmark,
  MessageCircle,
  Phone,
  CalendarCheck,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  DEALER_INFO,
  formatZAR,
  formatKm,
  buildWhatsAppUrl,
} from '../data/vehicles';

export default function VehicleModal({ vehicle, onClose, onShowToast }) {
  const [activePhoto, setActivePhoto] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  // Test drive booking state
  const [tdName, setTdName] = useState('');
  const [tdPhone, setTdPhone] = useState('');
  const [tdDate, setTdDate] = useState('');
  const [tdBooked, setTdBooked] = useState(false);

  const photos = vehicle.gallery?.length ? vehicle.gallery : [vehicle.image];

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
        setZoomed(false);
      } else if (e.key === 'ArrowRight' && photos.length > 1) {
        setZoomed(false);
        setActivePhoto((i) => (i + 1) % photos.length);
      } else if (e.key === 'ArrowLeft' && photos.length > 1) {
        setZoomed(false);
        setActivePhoto((i) => (i - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, photos.length]);

  const financeWaUrl = buildWhatsAppUrl(
    `Hi Toscana Motors, I'd like to enquire about bank finance for the ${vehicle.year} ${vehicle.make} ${vehicle.model} (Stock: ${vehicle.stockNo}) listed at ${formatZAR(vehicle.price)}.`
  );

  const handleBookTestDrive = (e) => {
    e.preventDefault();
    const waUrl = buildWhatsAppUrl(
      `Hi Toscana Motors, I'd like to book a test drive in Kempton Park.\n\n` +
        `• Vehicle: ${vehicle.year} ${vehicle.make} ${vehicle.model} (Stock: ${vehicle.stockNo})\n` +
        `• Price: ${formatZAR(vehicle.price)}\n` +
        `• Name: ${tdName}\n` +
        `• Phone: ${tdPhone}\n` +
        `• Preferred Date: ${tdDate}`
    );
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setTdBooked(true);
    onShowToast('Opening WhatsApp with your test drive booking...');
  };

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-label={`${vehicle.year} ${vehicle.make} ${vehicle.model} details`}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: '0.74rem', color: '#93c5fd', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Stock #{vehicle.stockNo} • {vehicle.condition}
            </div>
            <h3 className="modal-title-heading">
              {vehicle.year} {vehicle.make} {vehicle.model}
            </h3>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <div className="detail-grid">
            {/* LEFT COLUMN: PHOTO GALLERY + SPECS */}
            <div>
              <div className="media-tabs">
                <span className="media-tab active">
                  <Camera size={15} />
                  Gallery ({photos.length} Photo{photos.length === 1 ? '' : 's'})
                </span>
              </div>

              <div
                className="detail-stage detail-stage-zoomable"
                onClick={() => {
                  setZoomed(false);
                  setLightboxOpen(true);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    setZoomed(false);
                    setLightboxOpen(true);
                  }
                }}
                title="Click to zoom photo"
              >
                <img
                  src={photos[activePhoto] || vehicle.image}
                  alt={`${vehicle.make} ${vehicle.model}`}
                />
                <span className="detail-zoom-hint">
                  <ZoomIn size={14} />
                  Tap to Zoom
                </span>
              </div>

              {photos.length > 1 && (
                <div className="detail-thumbs">
                  {photos.map((src, i) => (
                    <button
                      key={i}
                      type="button"
                      className={`detail-thumb ${i === activePhoto ? 'active' : ''}`}
                      onClick={() => setActivePhoto(i)}
                    >
                      <img src={src} alt={`View ${i + 1}`} />
                    </button>
                  ))}
                </div>
              )}

              <p style={{ marginTop: 18, color: '#475569', fontSize: '0.94rem' }}>
                {vehicle.description}
              </p>

              {/* SPECS GRID */}
              <div className="detail-specs-grid">
                {[
                  ['Year', vehicle.year],
                  ['Mileage', formatKm(vehicle.mileage)],
                  ['Transmission', vehicle.transmission],
                  ['Fuel Type', vehicle.fuel],
                  ['Engine', vehicle.engine],
                  ['Power', vehicle.power],
                  ['Exterior Color', vehicle.color],
                  ['Service History', vehicle.serviceHistory],
                ].map(([label, val]) => (
                  <div key={label} style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>
                      {label}
                    </div>
                    <div className="tabular" style={{ fontSize: '0.88rem', fontWeight: 700, color: '#0a1a40', overflowWrap: 'anywhere' }}>
                      {val}
                    </div>
                  </div>
                ))}
              </div>

              {/* HIGHLIGHTS */}
              {vehicle.highlights?.length > 0 && (
                <div style={{ marginTop: 16 }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0a1a40', marginBottom: 8 }}>
                    Key Features &amp; Extras
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {vehicle.highlights.map((h) => (
                      <span
                        key={h}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 5,
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          color: '#0a1a40',
                          background: '#e9f0fa',
                          padding: '6px 11px',
                          borderRadius: 99,
                        }}
                      >
                        <CheckCircle2 size={13} color="#003eb8" />
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT COLUMN: PRICE + SA FINANCE CALCULATOR + TEST DRIVE */}
            <div>
              <div
                style={{
                  background: '#050e24',
                  color: '#fff',
                  borderRadius: 16,
                  padding: '18px 20px',
                }}
              >
                <div style={{ fontSize: '0.78rem', color: '#93c5fd', fontWeight: 700, textTransform: 'uppercase' }}>
                  Retail Price (Incl. VAT)
                </div>
                <div
                  className="font-display tabular"
                  style={{ fontSize: '2rem', fontWeight: 800, margin: '2px 0 12px' }}
                >
                  {formatZAR(vehicle.price)}
                </div>

                <div className="detail-cta-grid">
                  <a
                    href={financeWaUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-whatsapp"
                    style={{ width: '100%', fontSize: '0.86rem' }}
                  >
                    <MessageCircle size={16} />
                    WhatsApp Dealer
                  </a>
                  <a
                    href={DEALER_INFO.phoneHref}
                    className="btn btn-glass"
                    style={{ width: '100%', fontSize: '0.86rem' }}
                  >
                    <Phone size={15} />
                    {DEALER_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              {/* BANK FINANCE APPLICATION CARD (NO PREDICTED RATES) */}
              <div className="calc-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <Landmark size={17} color="#003eb8" />
                  <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#0a1a40' }}>
                    Bank Finance Available
                  </h4>
                </div>

                <p style={{ fontSize: '0.86rem', color: '#475569', marginBottom: 12, lineHeight: 1.55 }}>
                  We arrange finance through all major South African banks including{' '}
                  <strong>WesBank, MFC, Absa, Standard Bank &amp; FNB</strong>. Installments and
                  interest rates are tailored directly by the bank based on your profile.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 14 }}>
                  {[
                    'Finance applications submitted to major SA banks',
                    'Trade-ins welcome as deposit',
                    'Cash buyers also welcome',
                  ].map((item) => (
                    <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: '0.83rem', color: '#0a1a40', fontWeight: 600 }}>
                      <CheckCircle2 size={14} color="#003eb8" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <a
                  href={financeWaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                >
                  Apply for Finance on WhatsApp
                </a>
              </div>

              {/* BOOK A TEST DRIVE */}
              <div className="calc-card" style={{ marginTop: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <CalendarCheck size={17} color="#003eb8" />
                  <h4 style={{ fontSize: '0.96rem', fontWeight: 800, color: '#0a1a40' }}>
                    Book a Test Drive in Kempton Park
                  </h4>
                </div>

                {tdBooked ? (
                  <div
                    style={{
                      padding: 14,
                      borderRadius: 12,
                      background: '#ecfdf5',
                      border: '1px solid #a7f3d0',
                      color: '#065f46',
                      fontSize: '0.88rem',
                      fontWeight: 600,
                    }}
                  >
                    Thank you, {tdName}! Our Toscana Motors team will confirm your test drive slot
                    shortly via {tdPhone}.
                  </div>
                ) : (
                  <form onSubmit={handleBookTestDrive} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <div className="form-grid-2" style={{ marginBottom: 0 }}>
                      <input
                        required
                        className="filter-input"
                        placeholder="Your Full Name"
                        value={tdName}
                        onChange={(e) => setTdName(e.target.value)}
                      />
                      <input
                        required
                        className="filter-input"
                        placeholder="Phone / WhatsApp"
                        value={tdPhone}
                        onChange={(e) => setTdPhone(e.target.value)}
                      />
                    </div>
                    <input
                      type="date"
                      required
                      className="filter-input"
                      value={tdDate}
                      onChange={(e) => setTdDate(e.target.value)}
                    />
                    <button type="submit" className="btn btn-whatsapp" style={{ width: '100%' }}>
                      <MessageCircle size={16} />
                      Book Test Drive via WhatsApp
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {lightboxOpen && (
        <div
          className="lightbox-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setLightboxOpen(false);
              setZoomed(false);
            }
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Zoomed vehicle photo"
        >
          <div className="lightbox-topbar">
            <span className="lightbox-counter tabular">
              {activePhoto + 1} / {photos.length} — {vehicle.year} {vehicle.make} {vehicle.model}
            </span>
            <div className="lightbox-controls">
              <button
                type="button"
                className="lightbox-btn"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
              >
                {zoomed ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
              </button>
              <button
                type="button"
                className="lightbox-btn"
                onClick={() => {
                  setLightboxOpen(false);
                  setZoomed(false);
                }}
                aria-label="Close zoom"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                className="lightbox-nav lightbox-prev"
                onClick={() => {
                  setZoomed(false);
                  setActivePhoto((i) => (i - 1 + photos.length) % photos.length);
                }}
                aria-label="Previous photo"
              >
                <ChevronLeft size={26} />
              </button>
              <button
                type="button"
                className="lightbox-nav lightbox-next"
                onClick={() => {
                  setZoomed(false);
                  setActivePhoto((i) => (i + 1) % photos.length);
                }}
                aria-label="Next photo"
              >
                <ChevronRight size={26} />
              </button>
            </>
          )}

          <div className={`lightbox-stage ${zoomed ? 'is-zoomed' : ''}`}>
            <img
              src={photos[activePhoto] || vehicle.image}
              alt={`${vehicle.make} ${vehicle.model} view ${activePhoto + 1}`}
              onClick={() => setZoomed((z) => !z)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
