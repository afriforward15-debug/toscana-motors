import React, { useState } from 'react';
import {
  X,
  Camera,
  PlayCircle,
  CheckCircle2,
  Calculator,
  MessageCircle,
  Phone,
  CalendarCheck,
} from 'lucide-react';
import {
  DEALER_INFO,
  formatZAR,
  formatKm,
  calculateMonthlyPayment,
  buildWhatsAppUrl,
} from '../data/vehicles';

export default function VehicleModal({ vehicle, onClose, onShowToast }) {
  const [mediaTab, setMediaTab] = useState('photos');
  const [activePhoto, setActivePhoto] = useState(0);

  // SA Finance Calculator state
  const [deposit, setDeposit] = useState(Math.round(vehicle.price * 0.1));
  const [interestRate, setInterestRate] = useState(11.75);
  const [months, setMonths] = useState(72);
  const [balloonPercent, setBalloonPercent] = useState(0);

  // Test drive booking state
  const [tdName, setTdName] = useState('');
  const [tdPhone, setTdPhone] = useState('');
  const [tdDate, setTdDate] = useState('');
  const [tdBooked, setTdBooked] = useState(false);

  const photos = vehicle.gallery?.length ? vehicle.gallery : [vehicle.image];
  const monthly = calculateMonthlyPayment({
    price: vehicle.price,
    deposit,
    interestRate,
    months,
    balloonPercent,
  });

  const balloonAmount = Math.round(vehicle.price * (balloonPercent / 100));

  const financeWaUrl = buildWhatsAppUrl(
    `Hi Toscana Motors, I'd like to apply for finance on the ${vehicle.year} ${vehicle.make} ${vehicle.model} (${vehicle.stockNo}) at ${formatZAR(vehicle.price)}.\n\nMy estimate:\n• Deposit: ${formatZAR(deposit)}\n• Term: ${months} months @ ${interestRate}%\n• Balloon: ${balloonPercent}% (${formatZAR(balloonAmount)})\n• Est. Monthly: ${formatZAR(monthly)} p/m`
  );

  const handleBookTestDrive = (e) => {
    e.preventDefault();
    setTdBooked(true);
    onShowToast(`Test drive requested for ${vehicle.year} ${vehicle.make} ${vehicle.model}!`);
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
          <div>
            <div style={{ fontSize: '0.76rem', color: '#93c5fd', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Stock #{vehicle.stockNo} • {vehicle.condition}
            </div>
            <h3 style={{ fontSize: '1.28rem', fontWeight: 800 }}>
              {vehicle.year} {vehicle.make} {vehicle.model}
            </h3>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <div className="detail-grid">
            {/* LEFT COLUMN: GALLERY + VIDEO + SPECS */}
            <div>
              <div className="media-tabs">
                <button
                  type="button"
                  className={`media-tab ${mediaTab === 'photos' ? 'active' : ''}`}
                  onClick={() => setMediaTab('photos')}
                >
                  <Camera size={15} />
                  Photos ({photos.length})
                </button>
                {vehicle.videoUrl && (
                  <button
                    type="button"
                    className={`media-tab ${mediaTab === 'video' ? 'active' : ''}`}
                    onClick={() => setMediaTab('video')}
                  >
                    <PlayCircle size={15} />
                    Video Walkaround
                  </button>
                )}
              </div>

              <div className="detail-stage">
                {mediaTab === 'video' && vehicle.videoUrl ? (
                  <video
                    src={vehicle.videoUrl}
                    poster={vehicle.image}
                    controls
                    autoPlay
                    playsInline
                  />
                ) : (
                  <img
                    src={photos[activePhoto] || vehicle.image}
                    alt={`${vehicle.make} ${vehicle.model}`}
                  />
                )}
              </div>

              {photos.length > 0 && (
                <div className="detail-thumbs">
                  {photos.map((src, i) => (
                    <button
                      key={i}
                      type="button"
                      className={`detail-thumb ${mediaTab === 'photos' && i === activePhoto ? 'active' : ''}`}
                      onClick={() => {
                        setMediaTab('photos');
                        setActivePhoto(i);
                      }}
                    >
                      <img src={src} alt={`View ${i + 1}`} />
                    </button>
                  ))}
                  {vehicle.videoUrl && (
                    <button
                      type="button"
                      className={`detail-thumb detail-thumb-video ${mediaTab === 'video' ? 'active' : ''}`}
                      onClick={() => setMediaTab('video')}
                      title="Watch Car Video Tour"
                    >
                      <img src={vehicle.image} alt="Video tour preview" />
                      <span className="detail-thumb-play">
                        <PlayCircle size={18} />
                        <span>Tour</span>
                      </span>
                    </button>
                  )}
                </div>
              )}

              <p style={{ marginTop: 18, color: '#475569', fontSize: '0.94rem' }}>
                {vehicle.description}
              </p>

              {/* SPECS GRID */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: 10,
                  marginTop: 18,
                  padding: 16,
                  background: '#f4f7fc',
                  borderRadius: 14,
                  border: '1px solid #e2e8f0',
                }}
              >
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
                  <div key={label}>
                    <div style={{ fontSize: '0.73rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>
                      {label}
                    </div>
                    <div className="tabular" style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0a1a40' }}>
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

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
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

              {/* LIVE SA FINANCE CALCULATOR */}
              <div className="calc-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                  <Calculator size={17} color="#003eb8" />
                  <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#0a1a40' }}>
                    SA Bank Finance Calculator
                  </h4>
                </div>

                <div className="calc-result">
                  <div>
                    <div style={{ fontSize: '0.74rem', opacity: 0.8 }}>Estimated Installment</div>
                    <div className="font-display tabular" style={{ fontSize: '1.55rem', fontWeight: 800 }}>
                      {formatZAR(monthly)} <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>p/m</span>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', fontSize: '0.76rem', opacity: 0.85 }}>
                    <div>{months} Months</div>
                    <div>@ {interestRate}% p.a.</div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 600, marginBottom: 4 }}>
                      <span>Deposit</span>
                      <span className="tabular" style={{ color: '#003eb8' }}>{formatZAR(deposit)}</span>
                    </div>
                    <input
                      type="range"
                      className="calc-range"
                      min={0}
                      max={Math.round(vehicle.price * 0.5)}
                      step={5000}
                      value={deposit}
                      onChange={(e) => setDeposit(Number(e.target.value))}
                    />
                  </div>

                  <div className="form-grid-2" style={{ marginBottom: 0 }}>
                    <div className="form-group">
                      <label>Term (Months)</label>
                      <select value={months} onChange={(e) => setMonths(Number(e.target.value))}>
                        {[36, 48, 60, 72].map((m) => (
                          <option key={m} value={m}>{m} Months</option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Interest Rate (%)</label>
                      <input
                        type="number"
                        step="0.25"
                        min="8"
                        max="20"
                        value={interestRate}
                        onChange={(e) => setInterestRate(Number(e.target.value) || 11.75)}
                      />
                    </div>
                  </div>

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 600, marginBottom: 4 }}>
                      <span>Balloon / Residual ({balloonPercent}%)</span>
                      <span className="tabular" style={{ color: '#003eb8' }}>{formatZAR(balloonAmount)}</span>
                    </div>
                    <input
                      type="range"
                      className="calc-range"
                      min={0}
                      max={35}
                      step={5}
                      value={balloonPercent}
                      onChange={(e) => setBalloonPercent(Number(e.target.value))}
                    />
                  </div>

                  <a
                    href={financeWaUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                    style={{ width: '100%', marginTop: 4 }}
                  >
                    Pre-Approve This Finance Deal
                  </a>
                </div>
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
                    <button type="submit" className="btn btn-navy" style={{ width: '100%' }}>
                      Reserve Test Drive Slot
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
