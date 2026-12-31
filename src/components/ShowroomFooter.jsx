import React from 'react';
import {
  MapPin,
  Phone,
  Printer,
  MessageCircle,
  Mail,
  Clock,
  Star,
} from 'lucide-react';
import { DEALER_INFO, buildWhatsAppUrl } from '../data/vehicles';

const REVIEWS = [
  {
    name: 'Thabo Mokoena',
    car: 'VW Tiguan R-Line',
    text: 'Best dealership experience in Kempton Park. The team helped us smoothly through the bank finance process and the car was spotless on collection.',
  },
  {
    name: 'Pieter van der Merwe',
    car: 'Audi A5 S-Line Coupe',
    text: 'Transparent pricing, helpful sales consultants, and zero pressure. Answered all my questions on WhatsApp before I drove through from Pretoria.',
  },
  {
    name: 'Naledi Khumalo',
    car: 'VW Polo TSI',
    text: 'They gave me a fair trade-in offer on my old car and handled all licensing and roadworthy seamlessly. Truly trusted & reliable.',
  },
];

export default function ShowroomFooter() {
  return (
    <>
      <section id="location" className="section section-showroom">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">
                <MapPin size={14} />
                Visit Our Showroom
              </div>
              <h2 className="section-title">Your Trusted Car Dealership in Kempton Park</h2>
              <p className="section-subtitle">
                Pop in for a coffee and test drive at 19 Monument Road, or message our sales desk
                directly on WhatsApp for instant assistance.
              </p>
            </div>
          </div>

          <div className="showroom-grid">
            <div className="contact-card">
              <h3 className="font-display" style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0a1a40' }}>
                {DEALER_INFO.name}
              </h3>
              <p style={{ color: '#64748b', fontSize: '0.9rem', marginTop: 4 }}>
                {DEALER_INFO.tagline}
              </p>

              <div className="contact-list">
                <div className="contact-row">
                  <div className="contact-icon"><MapPin size={18} /></div>
                  <div>
                    <div style={{ fontWeight: 700, color: '#0a1a40', fontSize: '0.92rem' }}>Showroom Address</div>
                    <div style={{ color: '#475569', fontSize: '0.9rem' }}>{DEALER_INFO.address}</div>
                  </div>
                </div>

                <div className="contact-row">
                  <div className="contact-icon"><Phone size={18} /></div>
                  <div>
                    <div style={{ fontWeight: 700, color: '#0a1a40', fontSize: '0.92rem' }}>Sales Telephone</div>
                    <a href={DEALER_INFO.phoneHref} className="tabular" style={{ color: '#003eb8', fontWeight: 700 }}>
                      {DEALER_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="contact-row">
                  <div className="contact-icon"><MessageCircle size={18} /></div>
                  <div>
                    <div style={{ fontWeight: 700, color: '#0a1a40', fontSize: '0.92rem' }}>WhatsApp Direct</div>
                    <a
                      href={buildWhatsAppUrl('Hi Toscana Motors, I have a general enquiry.')}
                      target="_blank"
                      rel="noreferrer"
                      className="tabular"
                      style={{ color: '#059669', fontWeight: 700 }}
                    >
                      {DEALER_INFO.whatsappDisplay}
                    </a>
                  </div>
                </div>

                <div className="contact-row">
                  <div className="contact-icon"><Printer size={18} /></div>
                  <div>
                    <div style={{ fontWeight: 700, color: '#0a1a40', fontSize: '0.92rem' }}>Office / Fax</div>
                    <div className="tabular" style={{ color: '#475569', fontSize: '0.9rem' }}>{DEALER_INFO.faxDisplay}</div>
                  </div>
                </div>

                <div className="contact-row">
                  <div className="contact-icon"><Mail size={18} /></div>
                  <div>
                    <div style={{ fontWeight: 700, color: '#0a1a40', fontSize: '0.92rem' }}>Email</div>
                    <a href={`mailto:${DEALER_INFO.email}`} style={{ color: '#003eb8', fontWeight: 600 }}>
                      {DEALER_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="contact-row">
                  <div className="contact-icon"><Clock size={18} /></div>
                  <div>
                    <div style={{ fontWeight: 700, color: '#0a1a40', fontSize: '0.92rem' }}>Trading Hours</div>
                    <div style={{ color: '#475569', fontSize: '0.88rem' }}>
                      Mon–Fri: 08:00 – 17:30 • Sat: 08:30 – 14:00
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="map-frame">
              <iframe
                title="Toscana Motors Kempton Park Location"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=19%20Monument%20Road%2C%20Kempton%20Park%2C%20South%20Africa&output=embed"
              />
            </div>
          </div>

          {/* CLIENT REVIEWS */}
          <div className="reviews-grid">
            {REVIEWS.map((r) => (
              <div key={r.name} className="review-card">
                <div style={{ display: 'flex', gap: 3, color: '#f59e0b', marginBottom: 10 }}>
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} size={15} fill="currentColor" />
                  ))}
                </div>
                <p style={{ color: '#334155', fontSize: '0.9rem', marginBottom: 14 }}>
                  “{r.text}”
                </p>
                <div style={{ fontWeight: 800, color: '#0a1a40', fontSize: '0.9rem' }}>{r.name}</div>
                <div style={{ fontSize: '0.78rem', color: '#003eb8', fontWeight: 600 }}>
                  Purchased: {r.car}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-logo-wrap">
                <img src="/assets/logo.webp" alt="Toscana Motors" loading="lazy" decoding="async" />
              </div>
              <p style={{ fontSize: '0.88rem', lineHeight: 1.65, maxWidth: 320 }}>
                Quality used cars, bank finance with all major South African institutions, and
                trusted dealership service at 19 Monument Road, Kempton Park.
              </p>
            </div>

            <div>
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#showroom">Browse Showroom</a></li>
                <li><a href="#finance-trade">Bank Finance</a></li>
                <li><a href="#finance-trade">Sell / Trade-In Your Car</a></li>
                <li><a href="#location">Showroom &amp; Directions</a></li>
              </ul>
            </div>

            <div>
              <h4>Contact Desk</h4>
              <ul className="tabular">
                <li><a href={DEALER_INFO.phoneHref}>Tel: {DEALER_INFO.phoneDisplay}</a></li>
                <li>Fax: {DEALER_INFO.faxDisplay}</li>
                <li>WhatsApp: {DEALER_INFO.whatsappDisplay}</li>
                <li><a href={`mailto:${DEALER_INFO.email}`}>{DEALER_INFO.email}</a></li>
              </ul>
            </div>

            <div>
              <h4>Visit Our Showroom</h4>
              <p style={{ fontSize: '0.84rem', marginBottom: 12 }}>
                Mon–Fri: 08:00 – 17:30<br />
                Sat: 08:30 – 14:00<br />
                19 Monument Road, Kempton Park
              </p>
              <a
                href={buildWhatsAppUrl('Hi Toscana Motors, I would like to visit your showroom in Kempton Park.')}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp"
                style={{ padding: '9px 14px', fontSize: '0.84rem' }}
              >
                <MessageCircle size={15} />
                WhatsApp Sales Desk
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} {DEALER_INFO.name}. All rights reserved.</span>
            <span>{DEALER_INFO.website} • 19 Monument Road, Kempton Park</span>
          </div>
        </div>
      </footer>
    </>
  );
}
