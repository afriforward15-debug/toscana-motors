import React, { useState } from 'react';
import { X, PlusCircle, CheckCircle2, Trash2, RotateCcw } from 'lucide-react';
import { formatZAR, formatKm } from '../data/vehicles';

export default function DealerPortalModal({
  vehicles,
  onAddVehicle,
  onToggleSold,
  onDeleteVehicle,
  onResetDemo,
  onClose,
}) {
  const [form, setForm] = useState({
    make: 'BMW',
    model: 'X3 xDrive20d M Sport',
    year: 2023,
    price: 749900,
    mileage: 24500,
    bodyType: 'SUV',
    transmission: 'Automatic',
    fuel: 'Diesel',
    image: '/assets/cars/bmw-520d.jpg',
    videoUrl: 'https://assets.mixkit.co/videos/41538/41538-720.mp4',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newCar = {
      id: 'tm-' + Date.now(),
      stockNo: 'TM-2026-' + Math.floor(200 + Math.random() * 799),
      make: form.make.trim(),
      model: form.model.trim(),
      year: Number(form.year),
      price: Number(form.price),
      mileage: Number(form.mileage),
      bodyType: form.bodyType,
      transmission: form.transmission,
      fuel: form.fuel,
      engine: '2.0L Turbo',
      power: '140 kW / 400 Nm',
      color: 'Showroom Metallic',
      serviceHistory: 'Full Service History',
      condition: 'DEKRA Certified • Roadworthy',
      image: form.image || '/assets/cars/bmw-520d.jpg',
      gallery: [form.image || '/assets/cars/bmw-520d.jpg'],
      videoUrl: form.videoUrl.trim(),
      isNewArrival: true,
      featured: true,
      status: 'Available',
      highlights: ['Just Listed', 'Bank Finance Available', 'Roadworthy Included'],
      description: `Freshly listed ${form.year} ${form.make} ${form.model} now available at Toscana Motors, 19 Monument Road, Kempton Park.`,
    };
    onAddVehicle(newCar);
  };

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
    >
      <div className="modal-panel" style={{ maxWidth: 1020 }}>
        <div className="modal-header">
          <div>
            <div style={{ fontSize: '0.75rem', color: '#93c5fd', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Live Dealership CMS Preview
            </div>
            <h3 style={{ fontSize: '1.24rem', fontWeight: 800 }}>
              Toscana Motors — Stock Management Portal
            </h3>
          </div>
          <button type="button" className="modal-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <div className="detail-grid" style={{ gridTemplateColumns: '0.95fr 1.05fr' }}>
            {/* ADD NEW VEHICLE */}
            <form
              onSubmit={handleSubmit}
              style={{
                background: '#f4f7fc',
                padding: 20,
                borderRadius: 16,
                border: '1px solid #e2e8f0',
              }}
            >
              <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0a1a40', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                <PlusCircle size={18} color="#003eb8" />
                Publish New Vehicle Listing
              </h4>

              <div className="form-grid-2">
                <div className="form-group">
                  <label>Make</label>
                  <input
                    required
                    value={form.make}
                    onChange={(e) => setForm({ ...form, make: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Model</label>
                  <input
                    required
                    value={form.model}
                    onChange={(e) => setForm({ ...form, model: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label>Year</label>
                  <input
                    type="number"
                    required
                    value={form.year}
                    onChange={(e) => setForm({ ...form, year: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Price (ZAR)</label>
                  <input
                    type="number"
                    required
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label>Mileage (km)</label>
                  <input
                    type="number"
                    required
                    value={form.mileage}
                    onChange={(e) => setForm({ ...form, mileage: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Body Type</label>
                  <select
                    value={form.bodyType}
                    onChange={(e) => setForm({ ...form, bodyType: e.target.value })}
                  >
                    <option>Bakkie</option>
                    <option>SUV</option>
                    <option>Sedan</option>
                    <option>Hatchback</option>
                  </select>
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label>Transmission</label>
                  <select
                    value={form.transmission}
                    onChange={(e) => setForm({ ...form, transmission: e.target.value })}
                  >
                    <option>Automatic</option>
                    <option>Manual</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Fuel</label>
                  <select
                    value={form.fuel}
                    onChange={(e) => setForm({ ...form, fuel: e.target.value })}
                  >
                    <option>Diesel</option>
                    <option>Petrol</option>
                  </select>
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: 12 }}>
                <label>Showroom Photo Preset or URL</label>
                <select
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                >
                  <option value="/assets/cars/bmw-520d.jpg">BMW Royal Blue Studio</option>
                  <option value="/assets/cars/toyota-hilux.jpg">Toyota Hilux White Studio</option>
                  <option value="/assets/cars/vw-amarok.jpg">VW Amarok White Studio</option>
                  <option value="/assets/cars/mercedes-c200.jpg">Mercedes-Benz Black Studio</option>
                  <option value="/assets/cars/ford-ranger.jpg">Ford Ranger Grey Studio</option>
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: 16 }}>
                <label>Walkaround Video URL (Optional MP4)</label>
                <input
                  placeholder="https://...mp4"
                  value={form.videoUrl}
                  onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                <PlusCircle size={17} />
                Publish Live to Showroom &amp; Hero
              </button>
            </form>

            {/* MANAGE CURRENT STOCK */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0a1a40' }}>
                  Active Showroom Stock ({vehicles.length})
                </h4>
                <button
                  type="button"
                  className="btn btn-outline"
                  style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                  onClick={onResetDemo}
                >
                  <RotateCcw size={13} />
                  Reset Demo Stock
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxHeight: 470, overflowY: 'auto', paddingRight: 4 }}>
                {vehicles.map((v) => {
                  const isSold = v.status === 'Sold';
                  return (
                    <div
                      key={v.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 12,
                        padding: 12,
                        borderRadius: 12,
                        border: '1px solid #e2e8f0',
                        background: isSold ? '#fef2f2' : '#ffffff',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <img
                          src={v.image}
                          alt={v.model}
                          style={{ width: 64, height: 44, objectFit: 'cover', borderRadius: 8 }}
                        />
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '0.88rem', color: '#0a1a40' }}>
                            {v.year} {v.make} {v.model}
                          </div>
                          <div className="tabular" style={{ fontSize: '0.78rem', color: '#64748b' }}>
                            {formatZAR(v.price)} • {formatKm(v.mileage)}
                          </div>
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <button
                          type="button"
                          onClick={() => onToggleSold(v.id)}
                          style={{
                            padding: '6px 10px',
                            borderRadius: 8,
                            fontSize: '0.76rem',
                            fontWeight: 700,
                            background: isSold ? '#059669' : '#dc2626',
                            color: '#fff',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 4,
                          }}
                        >
                          <CheckCircle2 size={13} />
                          {isSold ? 'Mark Available' : 'Mark Sold'}
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteVehicle(v.id)}
                          style={{
                            width: 30,
                            height: 30,
                            borderRadius: 8,
                            background: '#f1f5f9',
                            color: '#64748b',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                          title="Remove listing"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
