'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { District, CuisineType, PriceRange, Venue } from '../../types';

const districts: District[] = ['Kazimierz', 'Stare Miasto', 'Podgórze', 'Krowodrza', 'Grzegórzki', 'Zabłocie'];
const cuisines: CuisineType[] = ['Włoska', 'Polska', 'Azjatycka', 'Fusion', 'Kawiarnia', 'Winiarnia', 'Burger', 'Pizza', 'Sushi'];
const prices: PriceRange[] = ['€', '€€', '€€€', '€€€€'];

function ImagePlaceholder({ alt }: { alt: string }) {
  return (
    <div
      style={{
        aspectRatio: '4/3',
        background: 'radial-gradient(ellipse at 50% 40%, rgba(139,32,50,0.12) 0%, transparent 60%), linear-gradient(to bottom, #2a1218 0%, #3d1a20 40%, #1a0e12 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
      role="img"
      aria-label={alt}
    >
      <p style={{ position: 'absolute', bottom: '0.75rem', left: '0.75rem', right: '0.75rem', color: 'rgba(250,248,244,0.2)', fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '0.75rem', lineHeight: 1.4 }}>{alt}</p>
    </div>
  );
}

export default function VenueGrid({ venues }: { venues: Venue[] }) {
  const [district, setDistrict] = useState<District | null>(null);
  const [cuisine, setCuisine] = useState<CuisineType | null>(null);
  const [price, setPrice] = useState<PriceRange | null>(null);

  const filtered = venues.filter(v =>
    (!district || v.district === district) &&
    (!cuisine || v.cuisine === cuisine) &&
    (!price || v.priceRange === price)
  );

  const pillStyle = (active: boolean) => ({
    padding: '0.4rem 0.875rem',
    border: `1px solid ${active ? '#C4784A' : 'rgba(107,101,96,0.3)'}`,
    background: active ? 'rgba(196,120,74,0.08)' : 'transparent',
    color: active ? '#C4784A' : '#6B6560',
    fontSize: '0.65rem',
    letterSpacing: '0.1em',
    textTransform: 'uppercase' as const,
    cursor: 'pointer',
    transition: 'all 0.2s',
    fontFamily: "'Barlow Condensed', system-ui, sans-serif",
  });

  return (
    <div>
      {/* Filters */}
      <div style={{ background: '#FAF8F4', padding: '2rem', borderBottom: '1px solid rgba(26,22,20,0.1)' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            {/* District */}
            <div>
              <p style={{ color: '#6B6560', fontSize: '0.6rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem', fontFamily: "'Barlow Condensed', system-ui, sans-serif" }}>Dzielnica</p>
              <div style={{ display: 'flex', gap: '0.375rem', flexWrap: 'wrap' }}>
                <button onClick={() => setDistrict(null)} style={pillStyle(!district)}>Wszystkie</button>
                {districts.map(d => <button key={d} onClick={() => setDistrict(district === d ? null : d)} style={pillStyle(district === d)}>{d}</button>)}
              </div>
            </div>
            {/* Cuisine */}
            <div>
              <p style={{ color: '#6B6560', fontSize: '0.6rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem', fontFamily: "'Barlow Condensed', system-ui, sans-serif" }}>Kuchnia</p>
              <div style={{ display: 'flex', gap: '0.375rem', flexWrap: 'wrap' }}>
                <button onClick={() => setCuisine(null)} style={pillStyle(!cuisine)}>Wszystkie</button>
                {cuisines.map(c => <button key={c} onClick={() => setCuisine(cuisine === c ? null : c)} style={pillStyle(cuisine === c)}>{c}</button>)}
              </div>
            </div>
            {/* Price */}
            <div>
              <p style={{ color: '#6B6560', fontSize: '0.6rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem', fontFamily: "'Barlow Condensed', system-ui, sans-serif" }}>Cena</p>
              <div style={{ display: 'flex', gap: '0.375rem' }}>
                <button onClick={() => setPrice(null)} style={pillStyle(!price)}>Wszystkie</button>
                {prices.map(p => <button key={p} onClick={() => setPrice(price === p ? null : p)} style={pillStyle(price === p)}>{p}</button>)}
              </div>
            </div>
          </div>
          <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ color: '#6B6560', fontSize: '0.75rem', fontFamily: "'Barlow', system-ui, sans-serif" }}>
              Znaleziono: <strong style={{ color: '#1A1614' }}>{filtered.length}</strong> lokali
            </span>
            {(district || cuisine || price) && (
              <button
                onClick={() => { setDistrict(null); setCuisine(null); setPrice(null); }}
                style={{ color: '#C4784A', fontSize: '0.65rem', letterSpacing: '0.1em', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline', fontFamily: "'Barlow Condensed', system-ui, sans-serif" }}
              >
                Wyczyść filtry
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '3rem 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
          <AnimatePresence mode="popLayout">
            {filtered.map((venue, i) => (
              <motion.a
                key={venue.id}
                href={`/lokale/${venue.slug}`}
                style={{ textDecoration: 'none', display: 'block' }}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                whileHover={{ y: -6 }}
              >
                <article
                  style={{ borderRadius: '1rem', overflow: 'hidden', background: 'white', border: '1px solid rgba(26,22,20,0.1)', height: '100%', transition: 'border-color 0.2s' }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = '#C4784A')}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(26,22,20,0.1)')}
                >
                  <div style={{ position: 'relative' }}>
                    <ImagePlaceholder alt={venue.imageAlt} />
                    <div style={{ position: 'absolute', top: '0.75rem', left: '0.75rem', display: 'flex', gap: '0.375rem' }}>
                      {venue.isNew && <span style={{ background: '#C4784A', color: '#FAF8F4', fontSize: '0.55rem', letterSpacing: '0.15em', textTransform: 'uppercase', padding: '0.2rem 0.6rem', fontFamily: "'Barlow Condensed', system-ui, sans-serif" }}>Nowe</span>}
                      {venue.isPremium && (
                        <span style={{ background: 'rgba(196,120,74,0.12)', border: '1px solid rgba(196,120,74,0.5)', color: '#C4784A', fontSize: '0.55rem', letterSpacing: '0.15em', textTransform: 'uppercase', padding: '0.2rem 0.6rem', display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontFamily: "'Barlow Condensed', system-ui, sans-serif" }}>
                          <svg width="7" height="7" viewBox="0 0 10 10" fill="#C4784A"><path d="M5 0L6.18 3.18L9.51 3.18L6.82 5.14L7.94 8.09L5 6.09L2.06 8.09L3.18 5.14L0.49 3.18L3.82 3.18L5 0Z"/></svg>
                          Premium
                        </span>
                      )}
                    </div>
                  </div>
                  <div style={{ padding: '1.25rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.25rem' }}>
                      <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.25rem', fontWeight: 400, color: '#1A1614' }}>{venue.name}</h2>
                      <span style={{ color: '#6B6560', fontSize: '0.875rem', fontFamily: "'Barlow', system-ui, sans-serif" }}>{venue.priceRange}</span>
                    </div>
                    <p style={{ color: '#6B6560', fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem', fontFamily: "'Barlow Condensed', system-ui, sans-serif" }}>
                      {venue.district} · {venue.cuisine}
                    </p>
                    <p style={{ color: '#1A1614', fontSize: '0.875rem', fontWeight: 300, lineHeight: 1.5, marginBottom: '0.875rem', fontFamily: "'Barlow', system-ui, sans-serif" }}>
                      {venue.shortDescription}
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ color: '#C4784A', fontSize: '0.8rem', fontFamily: "'Barlow', system-ui, sans-serif" }}>★ {venue.rating} <span style={{ color: '#6B6560' }}>({venue.reviewCount})</span></span>
                      <span style={{ color: '#1A1614', fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', fontFamily: "'Barlow Condensed', system-ui, sans-serif" }}>Zobacz →</span>
                    </div>
                  </div>
                </article>
              </motion.a>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '5rem 2rem' }}>
            <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', color: '#6B6560', fontWeight: 300 }}>Brak lokali spełniających kryteria</p>
            <p style={{ color: '#6B6560', fontSize: '0.875rem', marginTop: '0.5rem', fontFamily: "'Barlow', system-ui, sans-serif" }}>Spróbuj zmienić filtry</p>
          </div>
        )}
      </div>
    </div>
  );
}
