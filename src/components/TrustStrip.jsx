import React from 'react';
import { ShieldCheck, Landmark, Award, MapPin } from 'lucide-react';

export default function TrustStrip() {
  return (
    <div className="trust-strip">
      <div className="container trust-grid">
        <div className="trust-item">
          <div className="trust-icon">
            <Award size={20} />
          </div>
          <div>
            <strong>Quality Used Cars</strong>
            <span>Multi-point inspected &amp; verified mileage</span>
          </div>
        </div>

        <div className="trust-item">
          <div className="trust-icon">
            <Landmark size={20} />
          </div>
          <div>
            <strong>Bank Finance Available</strong>
            <span>WesBank, MFC, Absa, Standard Bank &amp; FNB</span>
          </div>
        </div>

        <div className="trust-item">
          <div className="trust-icon">
            <ShieldCheck size={20} />
          </div>
          <div>
            <strong>Trusted &amp; Reliable</strong>
            <span>Transparent pricing &amp; roadworthy included</span>
          </div>
        </div>

        <div className="trust-item">
          <div className="trust-icon">
            <MapPin size={20} />
          </div>
          <div>
            <strong>Kempton Park Showroom</strong>
            <span>19 Monument Road • Nationwide Delivery</span>
          </div>
        </div>
      </div>
    </div>
  );
}
