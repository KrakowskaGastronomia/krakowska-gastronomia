import { useState, useEffect } from 'react';
import { AdminLayout } from './AdminLayout';
import { useToast } from './Toast';

const f = {
  playfair: "'Playfair Display', Georgia, serif",
  barlow: "'Barlow', system-ui, sans-serif",
  condensed: "'Barlow Condensed', system-ui, sans-serif",
};

const c = {
  ink: '#1A1614',
  bg: '#FAF8F4',
  burgundy: '#8B2032',
  border: 'rgba(26,22,20,0.12)',
  stone: '#6B6560',
};

function StatCard({ icon, label, value, href }: { icon: string; label: string; value: number; href: string }) {
  return (
    <a href={href} style={{ textDecoration: 'none' }}>
      <div style={{
        background: '#fff',
        border: `1px solid ${c.border}`,
        padding: '1.5rem',
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        transition: 'border-color 0.2s',
        cursor: 'pointer',
      }}
        onMouseEnter={e => (e.currentTarget.style.borderColor = c.burgundy)}
        onMouseLeave={e => (e.currentTarget.style.borderColor = c.border)}
      >
        <span style={{ fontSize: '2rem' }}>{icon}</span>
        <div>
          <div style={{ fontFamily: f.playfair, fontSize: '2rem', fontWeight: 400, color: c.ink, lineHeight: 1 }}>{value}</div>
          <div style={{ fontFamily: f.condensed, fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: c.stone, marginTop: '0.25rem' }}>{label}</div>
        </div>
      </div>
    </a>
  );
}

function QuickAction({ icon, label, href }: { icon: string; label: string; href: string }) {
  return (
    <a
      href={href}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.875rem 1.25rem',
        border: `1px solid ${c.border}`,
        background: '#fff',
        textDecoration: 'none',
        color: c.ink,
        fontFamily: f.barlow,
        fontSize: '0.9rem',
        transition: 'all 0.2s',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = c.burgundy;
        e.currentTarget.style.color = c.burgundy;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = c.border;
        e.currentTarget.style.color = c.ink;
      }}
    >
      <span>{icon}</span>
      {label}
      <span style={{ marginLeft: 'auto', opacity: 0.4 }}>→</span>
    </a>
  );
}

export function Dashboard() {
  const [counts, setCounts] = useState({ venues: 0, articles: 0, rankings: 0, slides: 3 });
  const { ToastComponent } = useToast();

  useEffect(() => {
    Promise.all([
      fetch('/api/cms/venues').then(r => r.json()),
      fetch('/api/cms/articles').then(r => r.json()),
      fetch('/api/cms/rankings').then(r => r.json()),
    ]).then(([venues, articles, rankings]) => {
      setCounts({
        venues: venues.length,
        articles: articles.length,
        rankings: rankings.length,
        slides: 3,
      });
    }).catch(() => {});
  }, []);

  return (
    <AdminLayout currentPath="/admin/dashboard" title="Dashboard">
      {ToastComponent}

      <div style={{ maxWidth: 900 }}>
        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2.5rem' }}>
          <StatCard icon="🏪" label="Lokale" value={counts.venues} href="/admin/venues" />
          <StatCard icon="📝" label="Artykuły" value={counts.articles} href="/admin/articles" />
          <StatCard icon="🏆" label="Rankingi" value={counts.rankings} href="/admin/rankings" />
          <StatCard icon="📰" label="Slajdy Hero" value={counts.slides} href="/admin/hero" />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          {/* Quick actions */}
          <div>
            <h2 style={{ fontFamily: f.condensed, fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: c.stone, marginBottom: '1rem' }}>
              Szybkie akcje
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <QuickAction icon="📰" label="Edytuj slider Hero" href="/admin/hero" />
              <QuickAction icon="🏪" label="Dodaj nowy lokal" href="/admin/venues" />
              <QuickAction icon="📝" label="Dodaj artykuł" href="/admin/articles" />
              <QuickAction icon="🏆" label="Dodaj ranking" href="/admin/rankings" />
              <QuickAction icon="🏠" label="Edytuj stronę główną" href="/admin/strona-glowna" />
            </div>
          </div>

          {/* Subpages */}
          <div>
            <h2 style={{ fontFamily: f.condensed, fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: c.stone, marginBottom: '1rem' }}>
              Edytuj podstrony
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <QuickAction icon="🆕" label="Nowe Lokale" href="/admin/nowe-lokale" />
              <QuickAction icon="⭐" label="Premium" href="/admin/premium-page" />
              <QuickAction icon="🗓️" label="Weekend" href="/admin/weekend-page" />
              <QuickAction icon="👥" label="O Nas" href="/admin/o-nas" />
              <QuickAction icon="🤝" label="Współpraca" href="/admin/wspolpraca" />
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
