import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import type { Article, Venue } from '../../types';

let venues: Venue[] = [];
let premiumVenues: Venue[] = [];
let articles: Article[] = [];
let pageData: any = {};

const f = {
  playfair: "'Playfair Display', Georgia, serif",
  barlow: "'Barlow', system-ui, sans-serif",
  condensed: "'Barlow Condensed', system-ui, sans-serif",
};

const c = {
  ink: '#1A1614',
  white: '#FFFFFF',
  warmWhite: '#FAF8F4',
  paper: '#F2EDE5',
  burgundy: '#C4784A',
  stone: '#6B6560',
  border: 'rgba(26,22,20,0.1)',
};

const paperTexture = `url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.18'/%3E%3C/svg%3E")`;
const layout = {
  maxWidth: '80rem',
  x: 'clamp(1.5rem, 5vw, 4rem)',
};

function SectionHeader({
  title,
  cta,
  href,
  light = false,
  kicker,
  size = 'standard',
  align = 'row',
}: {
  title: string;
  cta?: string;
  href?: string;
  light?: boolean;
  kicker?: string;
  size?: 'standard' | 'large' | 'compact';
  align?: 'row' | 'stack';
}) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: align === 'stack' ? 'flex-start' : 'flex-end',
      flexDirection: align === 'stack' ? 'column' : 'row',
      marginBottom: size === 'large' ? '3.25rem' : size === 'compact' ? '1.35rem' : '2.35rem',
      flexWrap: 'wrap',
      gap: align === 'stack' ? '1rem' : '1.1rem',
    }}>
      <div>
        {kicker && (
          <p style={{
            display: 'flex', alignItems: 'center', gap: '0.8rem',
            fontFamily: f.condensed, fontSize: '0.68rem',
            letterSpacing: '0.28em', textTransform: 'uppercase',
            color: light ? 'rgba(250,248,244,0.55)' : c.burgundy,
            marginBottom: '0.75rem',
          }}>
            <span style={{ width: '2.6rem', height: '1px', background: light ? 'rgba(250,248,244,0.35)' : c.burgundy }} />
            {kicker}
          </p>
        )}
        <h2 style={{
          fontFamily: f.playfair,
          fontSize: size === 'large' ? 'clamp(2.8rem, 7vw, 5.4rem)' : size === 'compact' ? 'clamp(1.55rem, 3vw, 2.2rem)' : 'clamp(2.15rem, 4vw, 3.4rem)',
          fontWeight: 400,
          fontStyle: size === 'large' ? 'italic' : 'normal',
          color: light ? c.white : c.ink,
          lineHeight: size === 'large' ? 0.94 : 1.02,
          letterSpacing: '0',
          margin: 0,
        }}>{title}</h2>
        {size !== 'compact' && (
          <span style={{
            display: 'block',
            width: size === 'large' ? '8.5rem' : '5.5rem',
            height: '1px',
            background: light ? 'rgba(250,248,244,0.28)' : c.burgundy,
            marginTop: '1.1rem',
          }} />
        )}
      </div>
      {cta && href && (
        <a href={href} style={{
          fontFamily: f.condensed, fontSize: '0.7rem', letterSpacing: '0.18em',
          textTransform: 'uppercase', color: c.burgundy, textDecoration: 'none',
          display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
          borderBottom: `1px solid ${c.burgundy}`, paddingBottom: '0.125rem',
          whiteSpace: 'nowrap',
        }}>{cta} →</a>
      )}
    </div>
  );
}

// ─── Section 1: Hero ─────────────────────────────────────────────────────────

interface HeroSlide {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaHref: string;
  image: string;
  gradient: string;
  isActive: boolean;
}

let _heroSlides: HeroSlide[] = [];

function HeroSection() {
  const slides = _heroSlides.filter(s => s.isActive);
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;
    const t = setInterval(() => setCurrent(p => (p + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [slides.length, isPaused]);

  if (slides.length === 0) return null;

  const slide = slides[current] ?? slides[0];
  const bg = slide.image ? `url("${slide.image}")` : slide.gradient;

  const prevSlide = () => setCurrent(p => (p - 1 + slides.length) % slides.length);
  const nextSlide = () => setCurrent(p => (p + 1) % slides.length);

  const arrowButtonStyle: React.CSSProperties = {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    zIndex: 5,
    width: '3.2rem',
    height: '3.2rem',
    borderRadius: '50%',
    background: 'rgba(255, 255, 255, 0.08)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    border: '1px solid rgba(255, 255, 255, 0.22)',
    color: '#FFFFFF',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
    outline: 'none',
    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.2)',
  };

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      style={{ position: 'relative', width: '100%', height: '92vh', minHeight: '640px', overflow: 'hidden' }}
    >
      {/* Background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: bg,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        />
      </AnimatePresence>

      {/* Overlay gradient */}
      <div style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        background: 'radial-gradient(ellipse at 48% 38%, transparent 0%, transparent 42%, rgba(0,0,0,0.52) 100%), linear-gradient(90deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.18) 48%, rgba(0,0,0,0.55) 100%)',
      }} />

      {/* Grain overlay */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.45,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.06'/%3E%3C/svg%3E")`,
      }} />

      {/* Left Arrow Button */}
      {slides.length > 1 && (
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Poprzedni slajd"
          style={{ ...arrowButtonStyle, left: 'clamp(1rem, 3vw, 2.5rem)' }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.5)';
            e.currentTarget.style.transform = 'translateY(-50%) scale(1.08)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.22)';
            e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
      )}

      {/* Right Arrow Button */}
      {slides.length > 1 && (
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Następny slajd"
          style={{ ...arrowButtonStyle, right: 'clamp(1rem, 3vw, 2.5rem)' }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.5)';
            e.currentTarget.style.transform = 'translateY(-50%) scale(1.08)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.22)';
            e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      )}

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 1, height: '100%',
        display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
        width: `calc(100% - (${layout.x} * 2))`,
        maxWidth: layout.maxWidth,
        margin: '0 auto',
        padding: '0 0 clamp(4.5rem, 8vh, 7rem)',
      }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.65 }}
          >
            <p style={{
              display: 'flex', alignItems: 'center', gap: '0.95rem',
              fontFamily: f.condensed, fontSize: '0.7rem', letterSpacing: '0.25em',
              textTransform: 'uppercase', color: c.burgundy,
              marginBottom: '1.4rem',
            }}>
              <span style={{ width: '3.5rem', height: '1px', background: c.burgundy }} />
              {slide.label}
            </p>

            <h1 style={{
              fontFamily: f.playfair,
              fontSize: 'clamp(3.25rem, 8.8vw, 7.4rem)',
              fontWeight: 400, fontStyle: 'italic', color: '#FFFFFF',
              lineHeight: 0.92, whiteSpace: 'pre-line',
              marginBottom: '1.65rem',
              letterSpacing: '0',
            }}>{slide.title}</h1>

            <p style={{
              fontFamily: f.barlow, fontSize: 'clamp(1rem, 1.4vw, 1.18rem)', fontWeight: 300,
              color: 'rgba(250,248,244,0.72)', lineHeight: 1.75,
              maxWidth: '32rem', marginBottom: '2rem',
            }}>{slide.subtitle}</p>

            <a
              href={slide.ctaHref}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.625rem',
                padding: '0.75rem 1.75rem',
                border: '1px solid rgba(250,248,244,0.5)',
                color: '#FFFFFF',
                fontFamily: f.condensed, fontSize: '0.7rem',
                letterSpacing: '0.18em', textTransform: 'uppercase',
                textDecoration: 'none', transition: 'all 0.25s',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = '#C4784A';
                (e.currentTarget as HTMLElement).style.borderColor = '#C4784A';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = 'transparent';
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(250,248,244,0.5)';
              }}
            >
              {slide.ctaText}
            </a>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide pagination dots and counter */}
      <div style={{
        position: 'absolute', bottom: '2.35rem', right: `max(${layout.x}, calc((100vw - ${layout.maxWidth}) / 2))`,
        display: 'flex', alignItems: 'center', gap: '1rem', zIndex: 4,
        background: 'rgba(26,22,20,0.3)', backdropFilter: 'blur(8px)', padding: '0.4rem 0.8rem', borderRadius: '2rem', border: '1px solid rgba(255,255,255,0.1)',
      }}>
        <span style={{ fontFamily: f.condensed, fontSize: '0.7rem', color: 'rgba(255,255,255,0.75)', letterSpacing: '0.15em' }}>
          0{current + 1} / 0{slides.length}
        </span>
        <div style={{ display: 'flex', gap: '0.55rem', alignItems: 'center' }}>
          {slides.map((_: HeroSlide, i: number) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Slajd ${i + 1}`}
              style={{
                width: i === current ? '2.8rem' : '1.4rem',
                height: '2px',
                background: i === current ? '#FFFFFF' : 'rgba(255,255,255,0.35)',
                border: 'none', padding: 0,
                transition: 'all 0.4s ease', cursor: 'pointer',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Section 2: Nowe Lokale ───────────────────────────────────────────────────

const VENUE_IMAGES: Record<string, string> = {
  'karakter':    'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format&fit=crop',
  'euskadi':     'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?q=80&w=600&auto=format&fit=crop',
  'ramen-people':'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=600&auto=format&fit=crop',
  'mazi':        'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600&auto=format&fit=crop',
  'nolio':       'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=600&auto=format&fit=crop',
  'fiorentina':  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=600&auto=format&fit=crop',
  'zazie-bistro':'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=600&auto=format&fit=crop',
  'karma-specialty-coffee':'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=600&auto=format&fit=crop',
};
const FALLBACK_IMG = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=600&auto=format&fit=crop';

function VenueCard({ venue, isNew }: { venue: Venue; isNew: boolean }) {
  const [hovered, setHovered] = useState(false);
  const img = VENUE_IMAGES[venue.slug] || FALLBACK_IMG;

  return (
    <a
      href={`/lokale/${venue.slug}`}
      style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '4/3' }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url("${img}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transform: hovered ? 'scale(1.04)' : 'scale(1)',
          transition: 'transform 0.55s ease',
        }} />
        {isNew && (
          <div style={{
            position: 'absolute', top: '0.875rem', left: '0.875rem', zIndex: 1,
            background: c.burgundy, color: '#fff',
            fontFamily: f.condensed, fontSize: '0.62rem', letterSpacing: '0.15em',
            textTransform: 'uppercase', padding: '0.3rem 0.65rem',
          }}>
            Nowy
          </div>
        )}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(26,22,20,0.45) 0%, transparent 50%)',
        }} />
      </div>

      {/* Content */}
      <div style={{
        border: `1px solid ${hovered ? c.burgundy : c.border}`,
        borderTop: 'none',
        padding: '1.25rem 1.1rem 1.35rem',
        flex: 1,
        transition: 'border-color 0.25s',
        background: c.white,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <p style={{
            fontFamily: f.condensed, fontSize: '0.65rem', letterSpacing: '0.18em',
            textTransform: 'uppercase', color: c.burgundy,
          }}>
            {venue.cuisine}
          </p>
          <span style={{ fontFamily: f.condensed, fontSize: '0.72rem', color: c.stone, whiteSpace: 'nowrap' }}>
            ★ {venue.rating}
          </span>
        </div>
        <h3 style={{
          fontFamily: f.playfair, fontSize: 'clamp(1.05rem, 1.5vw, 1.3rem)',
          fontWeight: 400, color: c.ink, lineHeight: 1.18, marginBottom: '0.5rem',
        }}>
          {venue.name}
        </h3>
        <p style={{
          fontFamily: f.barlow, fontSize: '0.82rem', color: c.stone,
          lineHeight: 1.55, margin: 0,
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
        }}>
          {venue.shortDescription}
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.875rem' }}>
          <span style={{
            fontFamily: f.condensed, fontSize: '0.62rem', letterSpacing: '0.12em',
            textTransform: 'uppercase', color: c.stone,
          }}>
            {venue.district}
          </span>
          <span style={{ color: c.border, fontSize: '0.7rem' }}>·</span>
          <span style={{ fontFamily: f.condensed, fontSize: '0.72rem', color: c.stone }}>{venue.priceRange}</span>
        </div>
      </div>
    </a>
  );
}

function NoweLocaleSection() {
  // Always exactly 4 cards: isNew first, fill with others if needed
  const isNewVenues = venues.filter(v => v.isNew);
  const rest = venues.filter(v => !v.isNew);
  const displayVenues = [...isNewVenues, ...rest].slice(0, 4);

  const kicker = pageData?.sections?.noweLocale?.kicker || 'Otwarcia';
  const title = pageData?.sections?.noweLocale?.title || 'Nowe lokale';
  const cta = pageData?.sections?.noweLocale?.cta || 'Zobacz wszystkie';

  return (
    <section style={{
      background: c.white,
      padding: `6.5rem ${layout.x} 5.25rem`,
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{ maxWidth: layout.maxWidth, margin: '0 auto', position: 'relative' }}>
        <SectionHeader title={title} cta={cta} href="/nowe-lokale" kicker={kicker} size="large" />
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1.25rem',
        }}>
          {displayVenues.map(venue => (
            <VenueCard key={venue.id} venue={venue} isNew={venue.isNew} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Section 3: Premium ───────────────────────────────────────────────────────

function PremiumSection() {
  const premiumItems = premiumVenues.slice(0, 5);
  const [activePremium, setActivePremium] = useState(0);
  const activeVenue = premiumItems[activePremium] ?? premiumItems[0];
  const premiumImages = [
    '/lokale%20premium.png',
    '/Zdjecia%20HERO/Strona%20Glowna%202.jpg',
    '/Zdjecia%20HERO/Strona%20Glowna%203.webp',
    '/Zdjecia%20HERO/Strona%20Glowna%201.jpg',
    '/lokale%20premium.png',
  ];

  const kicker = pageData?.sections?.premium?.kicker || 'Selekcja Premium';
  const title = pageData?.sections?.premium?.title || 'Lokale Premium';
  const cta = pageData?.sections?.premium?.cta || 'Zobacz wszystkie';

  return (
    <section style={{
      background: c.white,
      padding: `7.25rem ${layout.x} 7.5rem`,
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        maxWidth: layout.maxWidth,
        margin: '0 auto',
        position: 'relative',
      }}>
        <div style={{
          textAlign: 'center',
          marginBottom: '4rem',
        }}>
          <p style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.8rem',
            fontFamily: f.condensed,
            fontSize: '0.68rem',
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: c.burgundy,
            marginBottom: '0.9rem',
          }}>
            <span style={{ width: '2.8rem', height: '1px', background: c.burgundy }} />
            {kicker}
            <span style={{ width: '2.8rem', height: '1px', background: c.burgundy }} />
          </p>
          <h2 style={{
            fontFamily: f.playfair,
            fontSize: 'clamp(3.4rem, 6vw, 5.6rem)',
            fontWeight: 400,
            color: c.ink,
            lineHeight: 0.96,
            margin: 0,
          }}>{title}</h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(min(100%, 17rem), 0.8fr) minmax(min(100%, 24rem), 1.28fr) minmax(min(100%, 18rem), 0.92fr)',
          gap: 'clamp(1.5rem, 3.4vw, 3rem)',
          alignItems: 'center',
        }}>
          <div>
            {premiumItems.map((venue, i) => {
              const isActive = i === activePremium;

              return (
                <button
                  type="button"
                  key={venue.id}
                  onMouseEnter={() => setActivePremium(i)}
                  onFocus={() => setActivePremium(i)}
                  onClick={() => setActivePremium(i)}
                  aria-pressed={isActive}
                  style={{
                    display: 'block',
                    width: '100%',
                    minHeight: '4.4rem',
                    padding: '0.55rem 0',
                    border: 'none',
                    borderBottom: `1px solid ${isActive ? 'rgba(196,120,74,0.36)' : 'rgba(26,22,20,0.09)'}`,
                    background: 'transparent',
                    textAlign: 'left',
                    cursor: 'pointer',
                    color: isActive ? c.ink : 'rgba(26,22,20,0.22)',
                    fontFamily: f.playfair,
                    fontSize: isActive ? 'clamp(2.1rem, 4.2vw, 3.8rem)' : 'clamp(1.9rem, 3.6vw, 3.2rem)',
                    fontWeight: 400,
                    lineHeight: 0.94,
                    transition: 'color 0.25s ease, border-color 0.25s ease, transform 0.25s ease',
                  }}
                >
                  {venue.name}
                </button>
              );
            })}
            <a
              href="/premium"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                width: '100%',
                maxWidth: '17rem',
                minHeight: '44px',
                marginTop: '2.2rem',
                padding: '0.8rem 1.15rem',
                border: `1px solid ${c.burgundy}`,
                color: c.burgundy,
                fontFamily: f.condensed,
                fontSize: '0.72rem',
                letterSpacing: '0.13em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                transition: 'background 0.25s ease, color 0.25s ease',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = c.burgundy;
                (e.currentTarget as HTMLElement).style.color = '#FFFFFF';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = 'transparent';
                (e.currentTarget as HTMLElement).style.color = c.burgundy;
              }}
            >
              {cta}
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div style={{
            minHeight: 'clamp(28rem, 42vw, 38rem)',
            position: 'relative',
            borderRadius: '1rem',
            overflow: 'hidden',
          }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeVenue.id}
                role="img"
                aria-label={activeVenue.imageAlt}
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '1rem',
                  backgroundImage: `linear-gradient(180deg, rgba(26,22,20,0.02) 0%, rgba(26,22,20,0.1) 100%), url("${premiumImages[activePremium] ?? premiumImages[0]}")`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  border: '1px solid rgba(26,22,20,0.08)',
                  boxShadow: '0 2rem 3.5rem rgba(26,22,20,0.1)',
                }}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              />
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeVenue.id}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={{
                paddingTop: '1.5rem',
              }}
            >
              <p style={{
                fontFamily: f.condensed,
                fontSize: '0.68rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'rgba(26,22,20,0.36)',
                marginBottom: '1.35rem',
              }}>
                {String(activePremium + 1).padStart(2, '0')} / {String(premiumItems.length).padStart(2, '0')}
              </p>
              <h3 style={{
                fontFamily: f.playfair,
                fontSize: 'clamp(2.2rem, 4vw, 4rem)',
                fontWeight: 400,
                color: c.ink,
                lineHeight: 0.98,
                marginBottom: '1.3rem',
              }}>{activeVenue.name}</h3>
              <p style={{
                fontFamily: f.condensed,
                fontSize: '0.72rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: c.burgundy,
                marginBottom: '1.4rem',
              }}>{activeVenue.district} · {activeVenue.cuisine} · {activeVenue.priceRange} · ★ {activeVenue.rating}</p>
              <p style={{
                fontFamily: f.barlow,
                fontSize: '0.98rem',
                fontWeight: 300,
                color: c.stone,
                lineHeight: 1.9,
                marginBottom: '2rem',
              }}>{activeVenue.shortDescription}</p>
              <a
                href={`/lokale/${activeVenue.slug}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  minHeight: '44px',
                  gap: '0.65rem',
                  color: c.burgundy,
                  textDecoration: 'none',
                  fontFamily: f.condensed,
                  fontSize: '0.72rem',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  borderBottom: `1px solid ${c.burgundy}`,
                  paddingBottom: '0.15rem',
                }}
              >
                Zobacz lokal →
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

// ─── Section 4: Weekend ───────────────────────────────────────────────────────

const weekendCategories = [
  { label: 'Na randkę', emoji: '🕯️', filter: 'Kolacja', image: '/co%20zjesc%20w%20krakowe%20w%20weekend/1.Na%20randke%CC%A8.png' },
  { label: 'Z rodziną', emoji: '👨‍👩‍👧', filter: 'Brunch', image: '/co%20zjesc%20w%20krakowe%20w%20weekend/2.Z%20rodzina%CC%A8.png' },
  { label: 'Wege', emoji: '🌿', filter: null, image: '/co%20zjesc%20w%20krakowe%20w%20weekend/3.Wege.png' },
  { label: 'Do 50 zł', emoji: '💰', filter: null, image: '/co%20zjesc%20w%20krakowe%20w%20weekend/4.Do%2050z%C5%82.png' },
  { label: 'Na śniadanie', emoji: '☕', filter: 'Brunch', image: '/co%20zjesc%20w%20krakowe%20w%20weekend/5.Na%20s%CC%81niadanie.png' },
  { label: 'Na deser', emoji: '🍰', filter: null, image: '/co%20zjesc%20w%20krakowe%20w%20weekend/6.Na%20deser.png' },
];

function WeekendSection() {
  const isWideWeekendTile = (i: number) => i === 0 || i === 3 || i === 4 || i === 5;
  const kicker = pageData?.sections?.weekend?.kicker || 'Weekend';
  const title = pageData?.sections?.weekend?.title || 'Co zjeść w Krakowie w ten weekend?';
  const cta = pageData?.sections?.weekend?.cta || 'Zobacz wszystkie';

  return (
    <section style={{
      background: c.warmWhite,
      backgroundImage: paperTexture,
      backgroundBlendMode: 'multiply',
      padding: `7rem ${layout.x} 6rem`,
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{ maxWidth: layout.maxWidth, margin: '0 auto', position: 'relative' }}>
        <SectionHeader title={title} cta={cta} href="/weekend" kicker={kicker} size="standard" align="stack" />
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(6, 1fr)',
          gridAutoRows: 'minmax(12rem, auto)',
          gap: '1rem',
        }}>
          {weekendCategories.map((cat, i) => (
            <a
              key={cat.label}
              href="/weekend"
              style={{
                textDecoration: 'none',
                display: 'block',
                gridColumn: isWideWeekendTile(i) ? 'span 2' : 'span 1',
              }}
            >
              <motion.div
                style={{
                  overflow: 'hidden',
                  borderRadius: '1rem',
                  border: `1px solid ${c.border}`,
                  background: c.ink,
                  transition: 'border-color 0.2s',
                  height: '100%',
                  minHeight: isWideWeekendTile(i) ? '15.5rem' : '12rem',
                  position: 'relative',
                }}
                whileHover={{ y: -3 }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = c.burgundy;
                  const overlay = el.querySelector('[data-weekend-overlay]') as HTMLElement | null;
                  if (overlay) overlay.style.opacity = '0.9';
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = c.border;
                  const overlay = el.querySelector('[data-weekend-overlay]') as HTMLElement | null;
                  if (overlay) overlay.style.opacity = '0';
                }}
              >
                <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
                  <div
                    role="img"
                    aria-label={cat.label}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      backgroundImage: `url("${cat.image}")`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      transform: isWideWeekendTile(i) ? 'scale(1.04)' : 'scale(1)',
                      transition: 'transform 0.35s ease',
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, rgba(13,10,8,0.05) 0%, rgba(13,10,8,0.78) 100%)',
                  }} />
                  <div
                    data-weekend-overlay
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, rgba(196,120,74,0.15) 0%, rgba(196,120,74,0.95) 100%)',
                      opacity: 0,
                      transition: 'opacity 0.25s ease',
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    fontSize: isWideWeekendTile(i) ? '2.8rem' : '2.25rem',
                    filter: 'grayscale(1)',
                    opacity: 0,
                  }}>{cat.emoji}</div>
                </div>
                <div style={{
                  position: 'absolute',
                  left: '1rem',
                  right: '1rem',
                  bottom: '1rem',
                  zIndex: 1,
                }}>
                  <p style={{
                    fontFamily: f.playfair,
                    fontSize: isWideWeekendTile(i) ? 'clamp(1.65rem, 3vw, 2.35rem)' : '1.2rem',
                    fontWeight: 400,
                    fontStyle: isWideWeekendTile(i) ? 'italic' : 'normal',
                    color: '#FFFFFF',
                    lineHeight: 1.02,
                  }}>{cat.label}</p>
                  <span style={{
                    display: 'block',
                    width: '2.4rem',
                    height: '1px',
                    background: c.burgundy,
                    marginTop: '0.8rem',
                  }} />
                </div>
              </motion.div>
            </a>
          ))}
          <a
            href="/weekend"
            style={{
              textDecoration: 'none',
              display: 'block',
              gridColumn: 'span 2',
            }}
          >
            <motion.div
              style={{
                height: '100%',
                minHeight: '15.5rem',
                border: `1px solid ${c.burgundy}`,
                borderRadius: '1rem',
                background: c.white,
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'flex-end',
                padding: '1.35rem',
                transition: 'background 0.25s ease, border-color 0.25s ease',
              }}
              whileHover={{ y: -3 }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = c.burgundy;
                const title = el.querySelector('[data-weekend-all-title]') as HTMLElement | null;
                const line = el.querySelector('[data-weekend-all-line]') as HTMLElement | null;
                const arrow = el.querySelector('[data-weekend-all-arrow]') as HTMLElement | null;
                if (title) title.style.color = '#FFFFFF';
                if (line) line.style.background = '#FFFFFF';
                if (arrow) {
                  arrow.style.color = '#FFFFFF';
                  arrow.style.transform = 'translateX(6px)';
                }
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = c.white;
                const title = el.querySelector('[data-weekend-all-title]') as HTMLElement | null;
                const line = el.querySelector('[data-weekend-all-line]') as HTMLElement | null;
                const arrow = el.querySelector('[data-weekend-all-arrow]') as HTMLElement | null;
                if (title) title.style.color = c.burgundy;
                if (line) line.style.background = c.burgundy;
                if (arrow) {
                  arrow.style.color = c.burgundy;
                  arrow.style.transform = 'translateX(0)';
                }
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1.15rem',
                  fontFamily: f.playfair,
                  fontStyle: 'italic',
                  fontSize: 'clamp(3.5rem, 8vw, 6.5rem)',
                  lineHeight: 0.8,
                  color: c.burgundy,
                  opacity: 0.08,
                }}
              >
                all
              </span>
              <div style={{ position: 'relative', zIndex: 1 }}>
                <p
                  data-weekend-all-title
                  style={{
                    fontFamily: f.playfair,
                    fontSize: 'clamp(1.8rem, 3.2vw, 2.75rem)',
                    fontStyle: 'italic',
                    fontWeight: 400,
                    color: c.burgundy,
                    lineHeight: 0.98,
                    transition: 'color 0.25s ease',
                  }}
                >
                  Zobacz wszystkie
                </p>
                <span
                  data-weekend-all-line
                  style={{
                    display: 'block',
                    width: '3.2rem',
                    height: '1px',
                    background: c.burgundy,
                    marginTop: '1rem',
                    transition: 'background 0.25s ease',
                  }}
                />
              </div>
              <span
                data-weekend-all-arrow
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  right: '1.35rem',
                  bottom: '1.2rem',
                  fontFamily: f.condensed,
                  fontSize: '1.4rem',
                  color: c.burgundy,
                  transition: 'color 0.25s ease, transform 0.25s ease',
                }}
              >
                →
              </span>
            </motion.div>
          </a>
        </div>
      </div>
    </section>
  );
}


// ─── Section 6: Map + Articles ────────────────────────────────────────────────

function MapComponent() {
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);

  useEffect(() => {
    if (!ref.current || mapRef.current) return;
    const container = ref.current;

    import('leaflet').then(L => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);

      const style = document.createElement('style');
      style.textContent = `
        .leaflet-popup-content-wrapper { border-radius: 0 !important; box-shadow: 0 4px 24px rgba(26,22,20,0.13) !important; border: 1px solid rgba(26,22,20,0.1) !important; padding: 0 !important; }
        .leaflet-popup-content { margin: 0 !important; }
        .leaflet-popup-tip-container { display: none !important; }
        .leaflet-popup-close-button { top: 10px !important; right: 10px !important; color: #6B6560 !important; font-size: 18px !important; }
      `;
      document.head.appendChild(style);

      setTimeout(() => {
        if (!container) return;
        delete (L.Icon.Default.prototype as any)._getIconUrl;

        const icon = L.divIcon({
          html: `<div style="width:12px;height:12px;border-radius:50%;background:#8B2032;border:2px solid rgba(139,32,50,0.2);box-shadow:0 0 8px rgba(139,32,50,0.35)"></div>`,
          className: '', iconSize: [12, 12], iconAnchor: [6, 6],
        });

        mapRef.current = L.map(container, { center: [50.0614, 19.9366], zoom: 13, zoomControl: false, attributionControl: false });
        L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', { maxZoom: 19 }).addTo(mapRef.current);

        venues.forEach((v) => {
          const filledStars = Math.round(v.rating);
          const starsHtml = Array.from({ length: 5 }, (_, i) =>
            `<span style="color:${i < filledStars ? '#8B2032' : 'rgba(26,22,20,0.18)'};font-size:0.8rem">★</span>`
          ).join('');

          const popup = `
            <div style="font-family:'Barlow',system-ui,sans-serif;width:240px;padding:1rem 1.1rem 0.9rem">
              <div style="font-family:'Playfair Display',Georgia,serif;font-size:1rem;font-weight:400;color:#1A1614;line-height:1.25;margin-bottom:0.65rem">${v.name}</div>
              ${v.address ? `
                <div style="display:flex;align-items:flex-start;gap:0.4rem;margin-bottom:0.3rem">
                  <span style="color:#8B2032;font-size:0.75rem;margin-top:0.05rem;flex-shrink:0">◎</span>
                  <span style="font-size:0.78rem;color:#6B6560;line-height:1.4">${v.address}</span>
                </div>` : ''}
              ${v.openHours ? `
                <div style="display:flex;align-items:center;gap:0.4rem;margin-bottom:0.3rem">
                  <span style="color:#8B2032;font-size:0.72rem;flex-shrink:0">◷</span>
                  <span style="font-size:0.78rem;color:#6B6560">${v.openHours}</span>
                </div>` : ''}
              <div style="display:flex;align-items:center;gap:0.5rem;margin-top:0.7rem;padding-top:0.7rem;border-top:1px solid rgba(26,22,20,0.1)">
                <div style="display:flex;gap:1px">${starsHtml}</div>
                <span style="font-size:0.82rem;color:#1A1614;font-weight:500">${v.rating.toFixed(1)}</span>
                ${v.reviewCount ? `<span style="font-size:0.75rem;color:#6B6560">(${v.reviewCount} opinii)</span>` : ''}
              </div>
            </div>
          `;

          L.marker([v.lat, v.lng], { icon })
            .bindPopup(popup, { maxWidth: 260, minWidth: 240, offset: [0, -4] })
            .addTo(mapRef.current!);
        });
      }, 150);
    });

    return () => { if (mapRef.current) { mapRef.current.remove(); mapRef.current = null; } };
  }, []);

  return <div ref={ref} style={{ width: '100%', height: '100%', minHeight: '380px' }} />;
}

function ArticleThumb({ alt }: { alt: string }) {
  return (
    <div style={{
      width: '7.4rem',
      aspectRatio: '4/3',
      flexShrink: 0,
      borderRadius: '1rem',
      overflow: 'hidden',
      background: 'radial-gradient(ellipse at 50% 40%, rgba(196,120,74,0.18) 0%, transparent 60%), linear-gradient(160deg, #2a1b12 0%, #0d0a08 100%)',
      transition: 'transform 0.25s ease, opacity 0.25s ease',
    }} role="img" aria-label={alt} />
  );
}

function MapAndArticlesSection() {
  const miastoKicker = pageData?.sections?.miasto?.kicker || 'Miasto na talerzu';
  const miastoTitle = pageData?.sections?.miasto?.title || 'Odkrywaj Kraków z naszą redakcją';
  const mapaKicker = pageData?.sections?.mapa?.kicker || 'Interaktywna Mapa';
  const mapaTitle = pageData?.sections?.mapa?.title || 'Gastronomiczny Przewodnik';
  const mapaSubtitle = pageData?.sections?.mapa?.subtitle || '12 sprawdzonych restauracji w Krakowie';
  const mapaButtonText = pageData?.sections?.mapa?.buttonText || 'Otwórz mapę →';
  const artykulyKicker = pageData?.sections?.artykuly?.kicker || 'Redakcja poleca';
  const artykulyTitle = pageData?.sections?.artykuly?.title || 'Najnowsze publikacje';
  const artykulyButtonText = pageData?.sections?.artykuly?.buttonText || 'Wszystkie artykuły →';

  return (
    <section style={{
      background: c.warmWhite,
      backgroundImage: paperTexture,
      backgroundBlendMode: 'multiply',
      position: 'relative',
      overflow: 'hidden',
      padding: `6rem ${layout.x}`,
      borderTop: `1px solid ${c.border}`,
    }}>
      <div style={{ maxWidth: layout.maxWidth, margin: '0 auto' }}>
        {/* Section Header */}
        <div style={{ marginBottom: '3.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.9rem' }}>
            <span style={{ width: '3rem', height: '1px', background: c.burgundy }} />
            <span style={{
              fontFamily: f.condensed,
              fontSize: '0.66rem',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: c.burgundy,
            }}>{miastoKicker}</span>
          </div>
          <h2 style={{
            fontFamily: f.playfair,
            fontSize: 'clamp(2.45rem, 4.2vw, 3.5rem)',
            fontWeight: 400,
            color: c.ink,
            lineHeight: 1.1,
          }}>
            {miastoTitle}
          </h2>
        </div>

        {/* Two-Column Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
          gap: '2.5rem',
          alignItems: 'stretch',
        }}>
          {/* Left Column: Interactive Map Card */}
          <div style={{
            background: c.white,
            border: `1px solid ${c.border}`,
            borderRadius: '1rem',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: '0 4px 20px rgba(26,22,20,0.03)',
            minHeight: '520px',
          }}>
            <div style={{
              padding: '1.5rem 2rem',
              borderBottom: `1px solid ${c.border}`,
            }}>
              <p style={{
                fontFamily: f.condensed,
                fontSize: '0.6rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: c.burgundy,
                marginBottom: '0.35rem',
              }}>{mapaKicker}</p>
              <h3 style={{
                fontFamily: f.playfair,
                fontSize: '1.5rem',
                fontWeight: 400,
                color: c.ink,
              }}>{mapaTitle}</h3>
            </div>

            <div style={{ flex: 1, minHeight: '320px', position: 'relative' }}>
              <MapComponent />
            </div>

            <div style={{
              padding: '1.5rem 2rem',
              borderTop: `1px solid ${c.border}`,
              background: c.warmWhite,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              flexWrap: 'wrap',
            }}>
              <span style={{
                fontFamily: f.barlow,
                fontSize: '0.8rem',
                color: c.stone,
                fontWeight: 300,
              }}>{mapaSubtitle}</span>
              <a
                href="/nowe-lokale"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                  padding: '0.5rem 1rem',
                  border: `1px solid ${c.ink}`, color: c.ink,
                  fontFamily: f.condensed, fontSize: '0.65rem',
                  letterSpacing: '0.15em', textTransform: 'uppercase',
                  textDecoration: 'none', transition: 'all 0.25s',
                  borderRadius: '0.5rem',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = c.ink;
                  (e.currentTarget as HTMLElement).style.color = '#FFFFFF';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = 'transparent';
                  (e.currentTarget as HTMLElement).style.color = c.ink;
                }}
              >
                {mapaButtonText}
              </a>
            </div>
          </div>

          {/* Right Column: Articles List Card */}
          <div style={{
            background: c.white,
            border: `1px solid ${c.border}`,
            borderRadius: '1rem',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: '0 4px 20px rgba(26,22,20,0.03)',
            padding: '2rem',
            justifyContent: 'space-between',
          }}>
            <div>
              <div style={{
                paddingBottom: '1rem',
                borderBottom: `1px solid ${c.border}`,
                marginBottom: '1rem',
              }}>
                <p style={{
                  fontFamily: f.condensed,
                  fontSize: '0.6rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: c.burgundy,
                  marginBottom: '0.35rem',
                }}>{artykulyKicker}</p>
                <h3 style={{
                  fontFamily: f.playfair,
                  fontSize: '1.5rem',
                  fontWeight: 400,
                  color: c.ink,
                }}>{artykulyTitle}</h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                {articles.slice(0, 3).map((article, i) => (
                  <motion.a
                    key={article.id}
                    href={`/artykuly/${article.slug}`}
                    style={{
                      textDecoration: 'none', display: 'flex', gap: '1.35rem', alignItems: 'flex-start',
                      padding: '1.25rem 0',
                      borderBottom: i < 2 ? `1px solid ${c.border}` : 'none',
                    }}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    onMouseEnter={e => {
                      const thumb = e.currentTarget.querySelector('[role="img"]') as HTMLElement | null;
                      if (thumb) {
                        thumb.style.transform = 'scale(1.035)';
                        thumb.style.opacity = '0.9';
                      }
                    }}
                    onMouseLeave={e => {
                      const thumb = e.currentTarget.querySelector('[role="img"]') as HTMLElement | null;
                      if (thumb) {
                        thumb.style.transform = 'scale(1)';
                        thumb.style.opacity = '1';
                      }
                    }}
                  >
                    <ArticleThumb alt={article.imageAlt} />
                    <div>
                      <p style={{
                        fontFamily: f.condensed, fontSize: '0.6rem',
                        letterSpacing: '0.15em', textTransform: 'uppercase',
                        color: c.burgundy, marginBottom: '0.3rem',
                      }}>{article.category}</p>
                      <h3 style={{
                        fontFamily: f.playfair, fontSize: 'clamp(1.1rem, 1.6vw, 1.35rem)',
                        fontWeight: 400, color: c.ink, lineHeight: 1.35,
                        marginBottom: '0.45rem',
                      }}>{article.title}</h3>
                      <p style={{
                        fontFamily: f.condensed, fontSize: '0.6rem',
                        letterSpacing: '0.1em', color: c.stone,
                      }}>
                        {new Date(article.publishedAt).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            <div style={{
              borderTop: `1px solid ${c.border}`,
              paddingTop: '1.5rem',
              marginTop: '1.5rem',
              display: 'flex',
              justifyContent: 'flex-end',
            }}>
              <a
                href="/artykuly"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                  padding: '0.5rem 1.25rem',
                  border: `1px solid ${c.ink}`, color: c.ink,
                  fontFamily: f.condensed, fontSize: '0.65rem',
                  letterSpacing: '0.15em', textTransform: 'uppercase',
                  textDecoration: 'none', transition: 'all 0.25s',
                  borderRadius: '0.5rem',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = c.ink;
                  (e.currentTarget as HTMLElement).style.color = '#FFFFFF';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = 'transparent';
                  (e.currentTarget as HTMLElement).style.color = c.ink;
                }}
              >
                {artykulyButtonText}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Floating Social Icons ───────────────────────────────────────────────────

function FloatingSocial() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div style={{
      position: 'fixed',
      left: 0,
      top: '50%',
      transform: 'translateY(-50%)',
      zIndex: 100,
      display: 'flex',
      flexDirection: 'column',
      gap: '0.6rem',
      background: 'rgba(255, 255, 255, 0.96)',
      padding: '0.65rem 0.55rem 0.65rem 0.45rem',
      border: '1px solid rgba(26, 22, 20, 0.12)',
      borderLeft: 'none',
      borderRadius: '0 14px 14px 0',
      boxShadow: '0 10px 30px rgba(26, 22, 20, 0.08)',
      backdropFilter: 'blur(10px)',
    }}>
      {/* Facebook */}
      <a
        href="https://www.facebook.com/groups/311222070258295"
        target="_blank"
        rel="noopener noreferrer"
        title="Śledź nas na Facebooku"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 42,
          height: 42,
          borderRadius: '10px',
          background: hovered === 'fb' ? '#C4784A' : 'rgba(107, 101, 96, 0.1)',
          color: hovered === 'fb' ? '#FFFFFF' : '#4A443F',
          textDecoration: 'none',
          transform: hovered === 'fb' ? 'scale(1.06) translateX(2px)' : 'scale(1) translateX(0)',
          transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
          boxShadow: hovered === 'fb' ? '0 4px 14px rgba(196, 120, 74, 0.35)' : 'none',
        }}
        onMouseEnter={() => setHovered('fb')}
        onMouseLeave={() => setHovered(null)}
      >
        {/* Facebook rounded square icon */}
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
        </svg>
      </a>

      {/* Instagram */}
      <a
        href="https://www.instagram.com/krakowskagastronomia/"
        target="_blank"
        rel="noopener noreferrer"
        title="Śledź nas na Instagramie"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 42,
          height: 42,
          borderRadius: '10px',
          background: hovered === 'ig' ? '#C4784A' : 'rgba(107, 101, 96, 0.1)',
          color: hovered === 'ig' ? '#FFFFFF' : '#4A443F',
          textDecoration: 'none',
          transform: hovered === 'ig' ? 'scale(1.06) translateX(2px)' : 'scale(1) translateX(0)',
          transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
          boxShadow: hovered === 'ig' ? '0 4px 14px rgba(196, 120, 74, 0.35)' : 'none',
        }}
        onMouseEnter={() => setHovered('ig')}
        onMouseLeave={() => setHovered(null)}
      >
        {/* Instagram rounded contour camera icon */}
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="6" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      </a>
    </div>
  );
}

// ─── Main export ─────────────────────────────────────────────────────────────

export default function Homepage(props: { venues: Venue[]; articles: Article[]; heroSlides: HeroSlide[]; pageData?: any }) {
  venues = props.venues;
  articles = props.articles;
  _heroSlides = props.heroSlides ?? [];
  pageData = props.pageData ?? {};
  premiumVenues = venues.filter(venue => venue.isPremium);

  const promocjaKicker = pageData?.sections?.promocja?.kicker || 'Krakowska Gastronomia';
  const promocjaTitle = pageData?.sections?.promocja?.title || 'Odkrywaj najlepsze smaki Krakowa';
  const promocjaDescription = pageData?.sections?.promocja?.description || 'Od ukrytych kawiarni na klimatycznym Kazimierzu po nowoczesny street food i wykwintny fine dining na Starym Mieście. Pomożemy Ci znaleźć idealne miejsce na każdą okazję.';
  const promocjaCta = pageData?.sections?.promocja?.cta || 'Zobacz ranking restauracji';
  const promocjaCtaHref = pageData?.sections?.promocja?.ctaHref || '/rankingi';

  return (
    <>
      <HeroSection />
      <NoweLocaleSection />
      <WeekendSection />
      <PremiumSection />
      <section style={{ background: c.warmWhite, padding: 'clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 4rem)', textAlign: 'center' }}>
        <div style={{ maxWidth: '44rem', margin: '0 auto' }}>
          <p style={{ fontFamily: f.condensed, fontSize: '0.68rem', letterSpacing: '0.28em', textTransform: 'uppercase', color: c.burgundy, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem' }}>
            <span style={{ width: '2.4rem', height: '1px', background: c.burgundy }} />
            {promocjaKicker}
            <span style={{ width: '2.4rem', height: '1px', background: c.burgundy }} />
          </p>
          <h2 style={{ fontFamily: f.playfair, fontSize: 'clamp(2.4rem, 5vw, 4rem)', fontWeight: 400, color: c.ink, lineHeight: 1.08, marginBottom: '1.6rem' }}>
            {promocjaTitle}
          </h2>
          <p style={{ fontFamily: f.barlow, fontSize: 'clamp(1rem, 1.3vw, 1.1rem)', fontWeight: 300, color: c.stone, lineHeight: 1.85, marginBottom: '2.5rem' }}>
            {promocjaDescription}
          </p>
          <a
            href={promocjaCtaHref}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', padding: '0.875rem 2.25rem', background: c.ink, color: '#FAF8F4', fontFamily: f.condensed, fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase', textDecoration: 'none' }}
          >
            {promocjaCta}
          </a>
        </div>
      </section>
      <MapAndArticlesSection />
      <FloatingSocial />
    </>
  );
}
