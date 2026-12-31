import React, { useState } from 'react';
import { Landmark, CheckCircle2, ArrowRight, RefreshCw, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/vehicles';

export default function FinanceTradeIn({ onShowToast }) {
  const [form, setForm] = useState({
    makeModel: '',
    year: '2020',
    mileage: '',
    condition: 'Excellent (Full Service History)',
    name: '',
    phone: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const waUrl = buildWhatsAppUrl(
      `Hi Toscana Motors, I'd like a trade-in valuation for my vehicle.\n\n` +
        `• Vehicle: ${form.year} ${form.makeModel}\n` +
        `• Mileage: ${form.mileage} km\n` +
        `• Condition: ${form.condition}\n` +
        `• Name: ${form.name}\n` +
        `• Phone: ${form.phone}`
    );
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
    onShowToast('Opening WhatsApp with your trade-in details...');
  };

  return (
    <section id="finance-trade" className="section">
      <div className="container">
        <div className="finance-trade-grid">
          {/* BANK FINANCE PANEL */}
          <div className="finance-panel">
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: '#93c5fd',
                  marginBottom: 12,
                }}
              >
                <Landmark size={15} />
                South African Bank Finance
              </div>

              <h2 className="font-display finance-panel-title">
                Finance Available Through Major South African Banks
              </h2>

              <p style={{ color: 'rgba(226, 232, 240, 0.88)', fontSize: '0.96rem' }}>
                Our team assists with submitting your finance application to major South African
                banks — terms, deposit, and interest rates are subject to individual bank approval.
              </p>

              <div className="banks-grid">
                {['WesBank', 'MFC / Nedbank', 'Absa Vehicle', 'Standard Bank', 'FNB Finance', 'Marquis'].map(
                  (bank) => (
                    <div key={bank} className="bank-chip">
                      {bank}
                    </div>
                  )
                )}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 18 }}>
                {[
                  'Application assistance with 3 months bank statements, payslips & ID',
                  'Optional extended mechanical warranties available',
                  'Nationwide vehicle delivery arrangements across South Africa',
                ].map((item) => (
                  <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.88rem', color: '#e2e8f0' }}>
                    <CheckCircle2 size={16} color="#3385ff" style={{ flexShrink: 0 }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 28 }}>
              <a
                href={buildWhatsAppUrl(
                  'Hi Toscana Motors, I would like to enquire about vehicle bank finance.'
                )}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp"
                style={{ width: '100%' }}
              >
                <MessageCircle size={17} />
                Enquire About Finance on WhatsApp
                <ArrowRight size={17} />
              </a>
            </div>
          </div>

          {/* TRADE-IN VALUATION CARD */}
          <div className="tradein-card">
            <div className="section-eyebrow">
              <RefreshCw size={14} />
              Trade-In or Sell Your Car
            </div>
            <h3 className="font-display tradein-card-title">
              Get a Top Trade-In Valuation Today
            </h3>
            <p style={{ color: '#475569', fontSize: '0.92rem', marginBottom: 22 }}>
              Upgrading to your next vehicle? Submit your current car details and receive a fast,
              no-obligation offer from our Kempton Park buying team.
            </p>

            {submitted ? (
              <div
                style={{
                  padding: 24,
                  borderRadius: 16,
                  background: '#f4f7fc',
                  border: '1px solid #cbd5e1',
                  textAlign: 'center',
                }}
              >
                <CheckCircle2 size={38} color="#003eb8" style={{ margin: '0 auto 10px' }} />
                <h4 style={{ color: '#0a1a40', fontSize: '1.15rem', marginBottom: 6 }}>
                  Valuation Request Sent!
                </h4>
                <p style={{ color: '#475569', fontSize: '0.9rem', marginBottom: 16 }}>
                  Thank you, <strong>{form.name}</strong>. Our buyer will contact you on{' '}
                  <strong>{form.phone}</strong> regarding your {form.year} {form.makeModel}.
                </p>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setSubmitted(false)}
                >
                  Submit Another Vehicle
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-grid-2">
                  <div className="form-group">
                    <label>Vehicle Make &amp; Model</label>
                    <input
                      required
                      placeholder="e.g. VW Polo 1.0 TSI Comfortline"
                      value={form.makeModel}
                      onChange={(e) => setForm({ ...form, makeModel: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Model Year</label>
                    <input
                      required
                      type="number"
                      min="2005"
                      max="2026"
                      value={form.year}
                      onChange={(e) => setForm({ ...form, year: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="form-group">
                    <label>Current Mileage (km)</label>
                    <input
                      required
                      placeholder="e.g. 78 000"
                      value={form.mileage}
                      onChange={(e) => setForm({ ...form, mileage: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Vehicle Condition</label>
                    <select
                      value={form.condition}
                      onChange={(e) => setForm({ ...form, condition: e.target.value })}
                    >
                      <option>Excellent (Full Service History)</option>
                      <option>Good (Minor Wear)</option>
                      <option>Fair (Needs TLC)</option>
                    </select>
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="form-group">
                    <label>Your Name</label>
                    <input
                      required
                      placeholder="Full Name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone / WhatsApp Number</label>
                    <input
                      required
                      placeholder="e.g. 082 555 1234"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn-whatsapp" style={{ width: '100%', marginTop: 8 }}>
                  <MessageCircle size={17} />
                  Send Trade-In Details via WhatsApp
                  <ArrowRight size={17} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
