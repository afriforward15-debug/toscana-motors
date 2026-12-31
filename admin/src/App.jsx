import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  PlusCircle,
  Car,
  Upload,
  Trash2,
  CheckCircle2,
  Pencil,
  Download,
  LogOut,
  Lock,
  X,
  ExternalLink,
} from 'lucide-react';
import {
  supabase,
  DEALER_EMAIL,
  SA_MAKES,
  SA_BODY_TYPES,
  formatZAR,
  formatKm,
} from './lib/supabase';
import { compressToWebP } from './lib/compressImage';

const EMPTY_FORM = {
  id: null,
  stockNo: '',
  make: 'Volkswagen',
  model: '',
  year: new Date().getFullYear(),
  price: '',
  mileage: '',
  bodyType: 'Hatchback',
  transmission: 'Automatic',
  fuel: 'Petrol',
  color: 'White',
  description: '',
  isNewArrival: true,
};

export default function App() {
  const [session, setSession] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState('inventory'); // 'inventory' | 'form'
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const [form, setForm] = useState(EMPTY_FORM);
  const [photos, setPhotos] = useState([]); // [{ url, file?, preview, isExisting }]
  const [removedUrls, setRemovedUrls] = useState([]);
  const [saving, setSaving] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('');
  const [toast, setToast] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [installPrompt, setInstallPrompt] = useState(null);
  const fileInputRef = useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  // Capture PWA install prompt (Android / Chrome)
  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  // Persistent session check (log in once, stay logged in forever)
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session || null);
      setAuthReady(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession || null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const fetchVehicles = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('vehicles')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && Array.isArray(data)) {
      setVehicles(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (session) fetchVehicles();
  }, [session]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: DEALER_EMAIL,
      password: passcode.trim(),
    });
    setLoggingIn(false);
    if (error) {
      setLoginError('Incorrect dealer passcode. Please try again.');
    } else {
      setPasscode('');
      showToast('Signed in! This device will stay logged in.');
    }
  };

  const handleInstallApp = async () => {
    if (!installPrompt) {
      showToast('On iPhone: tap Share → Add to Home Screen.');
      return;
    }
    installPrompt.prompt();
    const res = await installPrompt.userChoice;
    if (res.outcome === 'accepted') {
      setInstallPrompt(null);
      showToast('Toscana Admin installed to your home screen!');
    }
  };

  const handlePickPhotos = (e) => {
    const selected = Array.from(e.target.files || []);
    if (!selected.length) return;
    const remainingSlots = Math.max(0, 20 - photos.length);
    const toAdd = selected.slice(0, remainingSlots).map((file) => ({
      file,
      preview: URL.createObjectURL(file),
      isExisting: false,
    }));
    setPhotos((prev) => [...prev, ...toAdd]);
    e.target.value = '';
  };

  const makeCover = (idx) => {
    if (idx === 0) return;
    setPhotos((prev) => {
      const next = [...prev];
      const [picked] = next.splice(idx, 1);
      next.unshift(picked);
      return next;
    });
  };

  const removePhoto = (idx) => {
    setPhotos((prev) => {
      const target = prev[idx];
      if (target?.isExisting && target.url) {
        setRemovedUrls((r) => [...r, target.url]);
      }
      return prev.filter((_, i) => i !== idx);
    });
  };

  const startAddNew = () => {
    setForm({
      ...EMPTY_FORM,
      stockNo: 'TM-' + Math.floor(700000 + Math.random() * 299999),
    });
    setPhotos([]);
    setRemovedUrls([]);
    setTab('form');
  };

  const startEdit = (v) => {
    setForm({
      id: v.id,
      stockNo: v.stock_no,
      make: v.make,
      model: v.model,
      year: v.year,
      price: String(v.price),
      mileage: String(v.mileage),
      bodyType: v.body_type,
      transmission: v.transmission,
      fuel: v.fuel,
      color: v.color || 'White',
      description: v.description || '',
      isNewArrival: Boolean(v.is_new_arrival),
    });
    const existingGallery = Array.isArray(v.gallery) && v.gallery.length ? v.gallery : [v.cover_image];
    setPhotos(
      existingGallery.filter(Boolean).map((url) => ({
        url,
        preview: url,
        isExisting: true,
      }))
    );
    setRemovedUrls([]);
    setTab('form');
  };

  const handleSaveVehicle = async (e) => {
    e.preventDefault();
    if (photos.length === 0) {
      showToast('Please add at least 1 photo of the vehicle.');
      return;
    }

    setSaving(true);
    try {
      const stockNo = form.stockNo.trim() || 'TM-' + Date.now();
      const uploadedUrls = [];
      let thumbUrl = '';

      for (let i = 0; i < photos.length; i++) {
        const item = photos[i];
        if (item.isExisting && item.url) {
          uploadedUrls.push(item.url);
          continue;
        }
        setUploadStatus(`Compressing & uploading photo ${i + 1} of ${photos.length}...`);
        const webpBlob = await compressToWebP(item.file, { maxWidth: 1200, quality: 0.78 });
        const filePath = `${stockNo}/${Date.now()}-${i}.webp`;
        const { error: upErr } = await supabase.storage
          .from('vehicle-photos')
          .upload(filePath, webpBlob, {
            contentType: 'image/webp',
            cacheControl: '31536000',
            upsert: true,
          });
        if (upErr) throw upErr;
        const { data: pub } = supabase.storage.from('vehicle-photos').getPublicUrl(filePath);
        uploadedUrls.push(pub.publicUrl);

        // Also upload tiny 240px thumbnail for cover photo
        if (i === 0) {
          const thumbBlob = await compressToWebP(item.file, { maxWidth: 240, quality: 0.72 });
          const thumbPath = `${stockNo}/thumb-${Date.now()}.webp`;
          const { error: tErr } = await supabase.storage
            .from('vehicle-photos')
            .upload(thumbPath, thumbBlob, {
              contentType: 'image/webp',
              cacheControl: '31536000',
              upsert: true,
            });
          if (!tErr) {
            const { data: tPub } = supabase.storage.from('vehicle-photos').getPublicUrl(thumbPath);
            thumbUrl = tPub.publicUrl;
          }
        }
      }

      const cleanPrice = Number(String(form.price).replace(/[^\d]/g, ''));
      const cleanMileage = Number(String(form.mileage).replace(/[^\d]/g, '') || 0);
      if (!cleanPrice || cleanPrice < 1000) {
        showToast('Please enter a valid price in ZAR (e.g. 189999).');
        setSaving(false);
        return;
      }

      setUploadStatus('Publishing to live website...');
      const payload = {
        stock_no: stockNo,
        make: form.make.trim(),
        model: form.model.trim(),
        year: Number(form.year),
        price: cleanPrice,
        mileage: cleanMileage,
        body_type: form.bodyType,
        transmission: form.transmission,
        fuel: form.fuel,
        color: form.color.trim() || 'Showroom Finish',
        description:
          form.description.trim() ||
          `Quality ${form.year} ${form.make} ${form.model} available now at Toscana Motors, 19 Monument Road, Kempton Park. Bank finance and trade-ins welcome.`,
        is_new_arrival: Boolean(form.isNewArrival),
        highlights: [`${form.year} Model`, form.transmission, form.fuel, 'Bank Finance Available', 'Trade-Ins Welcome'],
        cover_image: uploadedUrls[0],
        thumb_image: thumbUrl || uploadedUrls[0],
        gallery: uploadedUrls,
      };

      if (form.id) {
        const { error } = await supabase.from('vehicles').update(payload).eq('id', form.id);
        if (error) throw error;
        // Clean up any removed existing photos from Supabase Storage
        if (removedUrls.length > 0) {
          const marker = '/storage/v1/object/public/vehicle-photos/';
          const pathsToRemove = removedUrls
            .map((u) => (u.includes(marker) ? decodeURIComponent(u.split(marker)[1]) : null))
            .filter(Boolean);
          if (pathsToRemove.length > 0) {
            await supabase.storage.from('vehicle-photos').remove(pathsToRemove).catch(() => {});
          }
          setRemovedUrls([]);
        }
        showToast('Vehicle updated live!');
      } else {
        const { error } = await supabase.from('vehicles').insert([{ ...payload, status: 'Available' }]);
        if (error) throw error;
        showToast('Vehicle published live to Toscana Motors!');
      }

      await fetchVehicles();
      setTab('inventory');
    } catch (err) {
      showToast('Error saving vehicle: ' + (err.message || 'Please try again'));
    } finally {
      setSaving(false);
      setUploadStatus('');
    }
  };

  const handleToggleSold = async (v) => {
    const nextStatus = v.status === 'Sold' ? 'Available' : 'Sold';
    const { error } = await supabase
      .from('vehicles')
      .update({ status: nextStatus })
      .eq('id', v.id);
    if (!error) {
      setVehicles((prev) => prev.map((x) => (x.id === v.id ? { ...x, status: nextStatus } : x)));
      showToast(`Marked as ${nextStatus}`);
    }
  };

  const handleDelete = (v) => {
    setDeleteTarget(v);
  };

  const confirmDelete = async () => {
    if (!deleteTarget || deleting) return;
    const v = deleteTarget;
    setDeleting(true);

    try {
      // 1. Delete Storage folder files
      try {
        const { data: files } = await supabase.storage.from('vehicle-photos').list(v.stock_no);
        if (files && files.length > 0) {
          await supabase.storage
            .from('vehicle-photos')
            .remove(files.map((f) => `${v.stock_no}/${f.name}`));
        }
      } catch {
        // continue deleting DB row even if folder already empty
      }

      // 2. Delete DB row
      const { error } = await supabase.from('vehicles').delete().eq('id', v.id);
      if (error) throw error;
      setVehicles((prev) => prev.filter((x) => x.id !== v.id));
      setDeleteTarget(null);
      showToast('Vehicle & photos permanently deleted.');
    } catch (err) {
      showToast('Could not delete vehicle: ' + (err.message || 'Please try again'));
    } finally {
      setDeleting(false);
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return vehicles.filter((v) => {
      if (statusFilter !== 'All' && v.status !== statusFilter) return false;
      if (!q) return true;
      return `${v.year} ${v.make} ${v.model} ${v.stock_no}`.toLowerCase().includes(q);
    });
  }, [vehicles, search, statusFilter]);

  const availableCount = vehicles.filter((v) => v.status !== 'Sold').length;
  const soldCount = vehicles.filter((v) => v.status === 'Sold').length;

  if (!authReady) {
    return (
      <div className="login-shell">
        <div style={{ color: '#fff', fontWeight: 700 }}>Loading Toscana Admin...</div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="login-shell">
        <form className="login-card" onSubmit={handleLogin}>
          <img src="/logo.webp" alt="Toscana Motors" className="login-logo" />
          <h1 className="font-display" style={{ fontSize: '1.35rem', color: '#0a1a40' }}>
            Dealer Admin App
          </h1>
          <p style={{ fontSize: '0.86rem', color: '#64748b', marginTop: 4 }}>
            Enter your dealer passcode once — this device will stay signed in automatically.
          </p>

          <input
            type="password"
            inputMode="numeric"
            className="login-input"
            placeholder="Dealer Passcode"
            value={passcode}
            onChange={(e) => setPasscode(e.target.value)}
            required
            autoFocus
          />

          {loginError && (
            <div style={{ color: '#dc2626', fontSize: '0.84rem', fontWeight: 600, marginBottom: 12 }}>
              {loginError}
            </div>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: '100%', height: 48 }} disabled={loggingIn}>
            <Lock size={16} />
            {loggingIn ? 'Unlocking...' : 'Unlock Dealer App'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <>
      <header className="app-header">
        <div className="app-header-inner">
          <div className="brand-pill">
            <img src="/logo.webp" alt="Toscana Motors Admin" />
          </div>

          <div className="header-actions">
            <button type="button" className="icon-btn icon-btn-blue" onClick={handleInstallApp}>
              <Download size={14} />
              Install App
            </button>
            <a
              href="https://toscana-motors.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              title="Open Live Website"
            >
              <ExternalLink size={14} />
              Live Site
            </a>
            <button
              type="button"
              className="icon-btn"
              onClick={() => supabase.auth.signOut()}
              title="Sign Out"
              aria-label="Sign Out"
            >
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="stats-row">
          <div className="stat-card">
            <span>Total Stock</span>
            <strong className="tabular">{vehicles.length}</strong>
          </div>
          <div className="stat-card">
            <span>Available</span>
            <strong className="tabular" style={{ color: '#059669' }}>{availableCount}</strong>
          </div>
          <div className="stat-card">
            <span>Sold</span>
            <strong className="tabular" style={{ color: '#dc2626' }}>{soldCount}</strong>
          </div>
        </div>

        <div className="tabs-bar">
          <button
            type="button"
            className={`tab-btn ${tab === 'inventory' ? 'active' : ''}`}
            onClick={() => setTab('inventory')}
          >
            <Car size={17} />
            Stock ({vehicles.length})
          </button>
          <button
            type="button"
            className={`tab-btn ${tab === 'form' ? 'active' : ''}`}
            onClick={startAddNew}
          >
            <PlusCircle size={17} />
            Add New Car
          </button>
        </div>

        {tab === 'inventory' ? (
          <>
            <div className="search-row">
              <input
                className="input"
                placeholder="Search make, model, stock #..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <select
                className="select"
                style={{ width: 130, flexShrink: 0 }}
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All</option>
                <option value="Available">Available</option>
                <option value="Sold">Sold</option>
              </select>
            </div>

            {loading ? (
              <div style={{ textAlign: 'center', padding: 40, color: '#64748b' }}>
                Loading live inventory...
              </div>
            ) : filtered.length === 0 ? (
              <div className="form-card" style={{ textAlign: 'center', padding: '36px 20px' }}>
                <div style={{ fontWeight: 800, color: '#0a1a40', marginBottom: 6 }}>
                  {vehicles.length === 0 ? 'No vehicles in showroom yet' : 'No matching vehicles'}
                </div>
                <p style={{ fontSize: '0.86rem', color: '#64748b', marginBottom: 14 }}>
                  {vehicles.length === 0
                    ? 'Tap below to publish your first car live to Toscana Motors.'
                    : 'Try clearing your search or status filter.'}
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
                  {vehicles.length > 0 && (
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => {
                        setSearch('');
                        setStatusFilter('All');
                      }}
                    >
                      Clear Search
                    </button>
                  )}
                  <button type="button" className="btn btn-primary" onClick={startAddNew}>
                    <PlusCircle size={16} />
                    Add New Car
                  </button>
                </div>
              </div>
            ) : (
              <div className="stock-list">
                {filtered.map((v) => {
                  const isSold = v.status === 'Sold';
                  return (
                    <div key={v.id} className={`stock-card ${isSold ? 'sold' : ''}`}>
                      <div className="stock-top">
                        <img
                          src={v.thumb_image || v.cover_image}
                          alt={v.model}
                          className="stock-thumb"
                          loading="lazy"
                        />
                        <div className="stock-info">
                          <div className="stock-title">
                            {v.year} {v.make} {v.model}
                          </div>
                          <div className="stock-meta tabular">
                            {v.stock_no} • {formatKm(v.mileage)} • {v.gallery?.length || 1} photo{(v.gallery?.length || 1) === 1 ? '' : 's'}
                          </div>
                          <div className="stock-price tabular">{formatZAR(v.price)}</div>
                        </div>
                      </div>

                      <div className="stock-actions">
                        <button type="button" className="btn btn-outline" onClick={() => startEdit(v)}>
                          <Pencil size={13} />
                          Edit
                        </button>
                        <button
                          type="button"
                          className={`btn ${isSold ? 'btn-success' : 'btn-danger'}`}
                          onClick={() => handleToggleSold(v)}
                        >
                          <CheckCircle2 size={13} />
                          {isSold ? 'Mark Available' : 'Mark Sold'}
                        </button>
                        <button
                          type="button"
                          className="btn btn-outline"
                          style={{ color: '#dc2626' }}
                          onClick={() => handleDelete(v)}
                          aria-label="Delete vehicle"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        ) : (
          <form className="form-card" onSubmit={handleSaveVehicle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 className="font-display" style={{ fontSize: '1.15rem', color: '#0a1a40' }}>
                {form.id ? 'Edit Vehicle' : 'Add New Vehicle'}
              </h2>
              <span style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 700 }}>
                {form.stockNo}
              </span>
            </div>

            {/* MULTI-PHOTO UPLOADER */}
            <div>
              <div
                className="upload-box"
                onClick={() => fileInputRef.current?.click()}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && fileInputRef.current?.click()}
              >
                <Upload size={24} color="#003eb8" style={{ margin: '0 auto 6px' }} />
                <div style={{ fontWeight: 700, color: '#0a1a40', fontSize: '0.92rem' }}>
                  Tap to Add Car Photos ({photos.length}/20)
                </div>
                <div style={{ fontSize: '0.76rem', color: '#64748b', marginTop: 2 }}>
                  Auto-compressed to fast WebP before upload • Tap any photo to set as Cover
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  hidden
                  onChange={handlePickPhotos}
                />
              </div>

              {photos.length > 0 && (
                <div className="photo-grid">
                  {photos.map((p, idx) => (
                    <div
                      key={idx}
                      className={`photo-tile ${idx === 0 ? 'cover' : ''}`}
                      onClick={() => makeCover(idx)}
                    >
                      <img src={p.preview} alt={`Car ${idx + 1}`} />
                      {idx === 0 && <span className="photo-cover-tag">COVER</span>}
                      <button
                        type="button"
                        className="photo-remove"
                        onClick={(e) => {
                          e.stopPropagation();
                          removePhoto(idx);
                        }}
                      >
                        <X size={13} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="grid-2">
              <div className="field">
                <label>Make</label>
                <select
                  className="select"
                  value={form.make}
                  onChange={(e) => setForm({ ...form, make: e.target.value })}
                >
                  {SA_MAKES.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label>Model &amp; Variant</label>
                <input
                  required
                  className="input"
                  placeholder="e.g. Polo 1.0 TSI Life"
                  value={form.model}
                  onChange={(e) => setForm({ ...form, model: e.target.value })}
                />
              </div>
            </div>

            <div className="grid-2">
              <div className="field">
                <label>Year</label>
                <input
                  required
                  type="number"
                  min="1995"
                  max="2027"
                  className="input tabular"
                  value={form.year}
                  onChange={(e) => setForm({ ...form, year: e.target.value })}
                />
              </div>
              <div className="field">
                <label>
                  Price (ZAR){' '}
                  {String(form.price).replace(/[^\d]/g, '') && (
                    <span className="tabular" style={{ color: '#003eb8' }}>
                      — {formatZAR(String(form.price).replace(/[^\d]/g, ''))}
                    </span>
                  )}
                </label>
                <input
                  required
                  type="text"
                  inputMode="numeric"
                  className="input tabular"
                  placeholder="e.g. 199 999"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                />
              </div>
            </div>

            <div className="grid-2">
              <div className="field">
                <label>
                  Mileage (km){' '}
                  {String(form.mileage).replace(/[^\d]/g, '') && (
                    <span className="tabular" style={{ color: '#003eb8' }}>
                      — {formatKm(String(form.mileage).replace(/[^\d]/g, ''))}
                    </span>
                  )}
                </label>
                <input
                  required
                  type="text"
                  inputMode="numeric"
                  className="input tabular"
                  placeholder="e.g. 68 000"
                  value={form.mileage}
                  onChange={(e) => setForm({ ...form, mileage: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Body Type</label>
                <select
                  className="select"
                  value={form.bodyType}
                  onChange={(e) => setForm({ ...form, bodyType: e.target.value })}
                >
                  {SA_BODY_TYPES.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid-2">
              <div className="field">
                <label>Transmission</label>
                <select
                  className="select"
                  value={form.transmission}
                  onChange={(e) => setForm({ ...form, transmission: e.target.value })}
                >
                  <option>Automatic</option>
                  <option>Manual</option>
                </select>
              </div>
              <div className="field">
                <label>Fuel Type</label>
                <select
                  className="select"
                  value={form.fuel}
                  onChange={(e) => setForm({ ...form, fuel: e.target.value })}
                >
                  <option>Petrol</option>
                  <option>Diesel</option>
                  <option>Hybrid</option>
                  <option>Electric</option>
                </select>
              </div>
            </div>

            <div className="field">
              <label>Exterior Color</label>
              <input
                className="input"
                placeholder="e.g. Pure White, Metallic Silver"
                value={form.color}
                onChange={(e) => setForm({ ...form, color: e.target.value })}
              />
            </div>

            <div className="field">
              <label>Description (Optional)</label>
              <textarea
                rows={3}
                className="textarea"
                placeholder="Service history, extras, condition notes..."
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.88rem', fontWeight: 600 }}>
              <input
                type="checkbox"
                checked={form.isNewArrival}
                onChange={(e) => setForm({ ...form, isNewArrival: e.target.checked })}
                style={{ width: 18, height: 18, accentColor: '#003eb8' }}
              />
              Feature in Hero "New Arrivals" Live Showcase
            </label>

            {uploadStatus && (
              <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#003eb8', textAlign: 'center' }}>
                {uploadStatus}
              </div>
            )}

            <div className="grid-2">
              <button type="button" className="btn btn-outline" onClick={() => setTab('inventory')} disabled={saving}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Saving...' : form.id ? 'Save Changes' : 'Publish Live'}
              </button>
            </div>
          </form>
        )}
      </main>

      {deleteTarget && (
        <div
          className="confirm-backdrop"
          onClick={(e) => !deleting && e.target === e.currentTarget && setDeleteTarget(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-delete-title"
        >
          <div className="confirm-card">
            <div className="confirm-icon">
              <Trash2 size={24} />
            </div>
            <h3 id="confirm-delete-title" className="font-display" style={{ fontSize: '1.15rem', color: '#0a1a40', marginBottom: 6 }}>
              Delete This Vehicle?
            </h3>
            <p style={{ fontSize: '0.86rem', color: '#64748b', marginBottom: 14, lineHeight: 1.5 }}>
              This will permanently remove the listing and all of its photos from the live Toscana
              Motors website. This action cannot be undone.
            </p>

            <div className="confirm-preview">
              <img
                src={deleteTarget.thumb_image || deleteTarget.cover_image}
                alt={deleteTarget.model}
                className="stock-thumb"
              />
              <div style={{ minWidth: 0, textAlign: 'left' }}>
                <div className="stock-title">
                  {deleteTarget.year} {deleteTarget.make} {deleteTarget.model}
                </div>
                <div className="stock-meta tabular">
                  {deleteTarget.stock_no} • {formatZAR(deleteTarget.price)}
                </div>
              </div>
            </div>

            <div className="grid-2" style={{ marginTop: 18 }}>
              <button
                type="button"
                className="btn btn-outline"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger-solid"
                disabled={deleting}
                onClick={confirmDelete}
              >
                <Trash2 size={15} />
                {deleting ? 'Deleting...' : 'Yes, Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </>
  );
}
