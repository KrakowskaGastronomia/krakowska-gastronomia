'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Venue, WeekendCategory } from '../../types';

type Day = 'Piątek' | 'Sobota' | 'Niedziela';
const DAYS: Day[] = ['Piątek', 'Sobota', 'Niedziela'];
const CATS: WeekendCategory[] = ['Brunch', 'Kolacja', 'Koktajle', 'Na wynos', 'Ogródek', 'Live Music'];

function ImagePlaceholder({ alt }: { alt: string }) {
  return (
    <div style={{ aspectRatio: '4/3', background: 'radial-gradient(ellipse at 50% 40%, rgba(139,32,50,0.12) 0%, transparent 60%), linear-gradient(to bottom, #2a1218 0%, #3d1a20 40%, #1a0e12 100%)', position: 'relative', overflow: 'hidden' }} role="img" aria-label={alt}>
      <p style={{ position: 'absolute', bottom: '0.75rem', left: '0.75rem', right: '0.75rem', color: 'rgba(250,248,244,0.2)', fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '0.75rem', lineHeight: 1.4 }}>{alt}</p>
    </div>
  );
}

export default function WeekendExplorer({ venues }: { venues: Venue[] }) {
  const [day, setDay] = useState<Day>('Sobota');
  const [cat, setCat] = useState<WeekendCategory | null>(null);

  const filtered = venues.filter(v => !cat || v.weekendCategories.includes(cat));

  const pill = (active: boolean) => ({
    padding: '0.5rem 1.125rem',
    border: `1px solid ${active ? '#C4784A' : 'rgba(107,101,96,0.3)'}`,
    background: active ? 'rgba(196,120,74,0.08)' : 'transparent',
    color: active ? '#C4784A' : '#6B6560',
    fontSize: '0.65rem',
    letterSpacing: '0.12em',
    textTransform: 'uppercase' as const,
    cursor: 'pointer',
    transition: 'all 0.2s',
    fontFamily: "'Barlow Condensed', system-ui, sans-serif",
  });

  const dayPill = (active: boolean) => ({
    padding: '0.625rem 1.5rem',
    border: `1px solid ${active ? '#1A1614' : 'rgba(26,22,20,0.2)'}`,
    background: active ? '#1A1614' : 'transparent',
    color: active ? '#FAF8F4' : '#6B6560',
    fontSize: '0.8rem',
    letterSpacing: '0.1em',
    fontFamily: "'Barlow Condensed', system-ui, sans-serif",
    cursor: 'pointer',
    transition: 'all 0.25s',
  });

  return (
    <div>
      {/* Day selector */}
      <div style={{ background: '#1A1614', padding: '3rem 2rem', borderBottom: '1px solid rgba(139,32,50,0.15)' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          {DAYS.map(d => (
            <button key={d} onClick={() => setDay(d)} style={dayPill(day === d)}>{d}</button>
          ))}
        </div>
      </div>

      {/* Category filters */}
      <div style={{ background: '#FAF8F4', padding: '2rem', borderBottom: '1px solid rgba(26,22,20,0.1)' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ color: '#6B6560', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginRight: '0.5rem', fontFamily: "'Barlow Condensed', system-ui, sans-serif" }}>Filtruj:</span>
            <button onClick={() => setCat(null)} style={pill(!cat)}>Wszystko</button>
            {CATS.map(c => <button key={c} onClick={() => setCat(cat === c ? null : c)} style={pill(cat === c)}>{c}</button>)}
          </div>
        </div>
      </div>

      {/* Context header */}
      <div style={{ background: '#FAF8F4', padding: '2rem 2rem 0' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto', borderBottom: '1px solid rgba(26,22,20,0.1)', paddingBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <div>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.75rem', fontWeight: 700, color: '#1A1614' }}>
              {day} w Krakowie
            </h2>
            {cat && <p style={{ color: '#6B6560', fontSize: '0.75rem', marginTop: '0.25rem', fontFamily: "'Barlow', system-ui, sans-serif" }}>Filtr: {cat}</p>}
          </div>
          <span style={{ color: '#6B6560', fontSize: '0.75rem', fontFamily: "'Barlow', system-ui, sans-serif" }}>{filtered.length} lokali</span>
        </div>
      </div>

      {/* Grid */}
      <div style={{ background: '#FAF8F4', padding: '2.5rem 2rem 5rem' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem' }}>
          <AnimatePresence mode="popLayout">
            {filtered.map((venue, i) => (
              <motion.a key={venue.id} href={`/lokale/${venue.slug}`} style={{ textDecoration: 'none', display: 'block' }} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3, delay: i * 0.03 }} whileHover={{ y: -5 }}>
                <article
                  style={{ borderRadius: '1rem', overflow: 'hidden', background: 'white', border: '1px solid rgba(26,22,20,0.1)', transition: 'border-color 0.2s' }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = '#C4784A')}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(26,22,20,0.1)')}
                >
                  <ImagePlaceholder alt={venue.imageAlt} />
                  <div style={{ padding: '1.25rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.25rem' }}>
                      <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.2rem', fontWeight: 400, color: '#1A1614' }}>{venue.name}</h3>
                      <span style={{ color: '#6B6560', fontSize: '0.8rem', fontFamily: "'Barlow', system-ui, sans-serif" }}>{venue.priceRange}</span>
                    </div>
                    <p style={{ color: '#6B6560', fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.625rem', fontFamily: "'Barlow Condensed', system-ui, sans-serif" }}>{venue.district} · {venue.cuisine}</p>
                    <div style={{ display: 'flex', gap: '0.375rem', flexWrap: 'wrap' }}>
                      {venue.weekendCategories.slice(0, 3).map(c => (
                        <span key={c} onClick={(e) => { e.preventDefault(); setCat(c); }} style={{ fontSize: '0.55rem', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0.2rem 0.5rem', border: `1px solid ${cat === c ? '#C4784A' : 'rgba(107,101,96,0.25)'}`, color: cat === c ? '#C4784A' : '#6B6560', cursor: 'pointer', fontFamily: "'Barlow Condensed', system-ui, sans-serif" }}>{c}</span>
                      ))}
                    </div>
                  </div>
                </article>
              </motion.a>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
