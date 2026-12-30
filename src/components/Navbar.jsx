import React, { useEffect, useState } from 'react';
import { Heart, Phone, ShieldCheck, Menu, X } from 'lucide-react';
import { DEALER_INFO } from '../data/vehicles';

export default function Navbar({
  savedCount,
  showSavedOnly,
  onToggleSavedOnly,
  onOpenDealerPortal,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a href="#top" className="nav-brand" aria-label="Toscana Motors Home">
          <img src="/assets/logo.webp" alt="Toscana Motors (PTY) LTD" decoding="async" />
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          <a href="#showroom">Showroom</a>
          <a href="#finance-trade">Bank Finance</a>
          <a href="#finance-trade">Trade-In</a>
          <a href="#location">Kempton Park</a>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="nav-icon-btn"
            onClick={() => {
              onToggleSavedOnly();
              document.getElementById('showroom')?.scrollIntoView({ behavior: 'smooth' });
            }}
            title={showSavedOnly ? 'Showing Saved Vehicles' : 'View Saved Vehicles'}
            aria-label="Saved vehicles"
          >
            <Heart size={18} fill={showSavedOnly ? 'currentColor' : 'none'} />
            {savedCount > 0 && <span className="nav-badge">{savedCount}</span>}
          </button>

          <a href={DEALER_INFO.phoneHref} className="nav-phone tabular">
            <Phone size={15} />
            {DEALER_INFO.phoneDisplay}
          </a>

          <button
            type="button"
            className="nav-dealer-btn"
            onClick={onOpenDealerPortal}
          >
            <ShieldCheck size={15} />
            Dealer Portal
          </button>

          <button
            type="button"
            className="nav-icon-btn mobile-menu-btn"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer">
          <div className="mobile-drawer-links">
            <a href="#showroom" onClick={() => setMobileOpen(false)}>Showroom</a>
            <a href="#finance-trade" onClick={() => setMobileOpen(false)}>Bank Finance &amp; Trade-In</a>
            <a href="#location" onClick={() => setMobileOpen(false)}>19 Monument Rd, Kempton Park</a>
            <a href={DEALER_INFO.phoneHref} className="tabular" style={{ color: '#7ab4ff', fontWeight: 700 }}>
              Call {DEALER_INFO.phoneDisplay}
            </a>
            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%', marginTop: 4 }}
              onClick={() => {
                setMobileOpen(false);
                onOpenDealerPortal();
              }}
            >
              <ShieldCheck size={16} />
              Open Dealer Portal
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
