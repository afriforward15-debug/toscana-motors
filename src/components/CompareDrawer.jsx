import React, { useState } from 'react';
import { GitCompareArrows, X } from 'lucide-react';
import { formatZAR, formatKm, calculateMonthlyPayment } from '../data/vehicles';

export default function CompareDrawer({ vehicles, onRemove, onClear, onOpenDetail }) {
  const [modalOpen, setModalOpen] = useState(false);

  if (vehicles.length === 0) return null;

  return (
    <>
      <div className="compare-tray">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <GitCompareArrows size={18} color="#3385ff" />
          <strong style={{ fontSize: '0.88rem' }}>Compare ({vehicles.length}/3)</strong>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {vehicles.map((v) => (
            <div
              key={v.id}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                background: 'rgba(255,255,255,0.1)',
                padding: '5px 10px',
                borderRadius: 9,
                fontSize: '0.8rem',
              }}
            >
              <span>{v.make} {v.model.split(' ')[0]}</span>
              <button
                type="button"
                onClick={() => onRemove(v.id)}
                style={{ color: '#cbd5e1', display: 'flex' }}
                aria-label={`Remove ${v.make}`}
              >
                <X size={13} />
              </button>
            </div>
          ))}
        </div>

        <button
          type="button"
          className="btn btn-primary"
          style={{ padding: '8px 14px', fontSize: '0.82rem' }}
          onClick={() => setModalOpen(true)}
          disabled={vehicles.length < 2}
        >
          Compare Now
        </button>

        <button
          type="button"
          onClick={onClear}
          style={{ color: '#94a3b8', fontSize: '0.8rem', fontWeight: 600 }}
        >
          Clear
        </button>
      </div>

      {modalOpen && (
        <div
          className="modal-backdrop"
          onClick={(e) => e.target === e.currentTarget && setModalOpen(false)}
        >
          <div className="modal-panel" style={{ maxWidth: 960 }}>
            <div className="modal-header">
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>
                Side-by-Side Vehicle Comparison
              </h3>
              <button
                type="button"
                className="modal-close"
                onClick={() => setModalOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="modal-body" style={{ overflowX: 'auto' }}>
              <table className="compare-table">
                <thead>
                  <tr>
                    <th>Specification</th>
                    {vehicles.map((v) => (
                      <td key={v.id}>
                        <img
                          src={v.image}
                          alt={v.model}
                          style={{ width: '100%', maxWidth: 220, borderRadius: 10, marginBottom: 8 }}
                        />
                        <div style={{ fontWeight: 800, color: '#0a1a40' }}>
                          {v.year} {v.make} {v.model}
                        </div>
                      </td>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Price', (v) => <strong className="tabular" style={{ color: '#003eb8' }}>{formatZAR(v.price)}</strong>],
                    ['Est. Monthly', (v) => <span className="tabular">{formatZAR(calculateMonthlyPayment({ price: v.price }))} p/m</span>],
                    ['Year', (v) => v.year],
                    ['Mileage', (v) => <span className="tabular">{formatKm(v.mileage)}</span>],
                    ['Body Type', (v) => v.bodyType],
                    ['Engine', (v) => v.engine],
                    ['Power', (v) => v.power],
                    ['Transmission', (v) => v.transmission],
                    ['Fuel Type', (v) => v.fuel],
                    ['Service History', (v) => v.serviceHistory],
                  ].map(([label, getter]) => (
                    <tr key={label}>
                      <th>{label}</th>
                      {vehicles.map((v) => (
                        <td key={v.id}>{getter(v)}</td>
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <th>Action</th>
                    {vehicles.map((v) => (
                      <td key={v.id}>
                        <button
                          type="button"
                          className="btn btn-primary"
                          style={{ padding: '8px 14px', fontSize: '0.82rem' }}
                          onClick={() => {
                            setModalOpen(false);
                            onOpenDetail(v);
                          }}
                        >
                          View &amp; Finance
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
