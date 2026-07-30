import { useState } from 'react';

const f = {
  playfair: "'Playfair Display', Georgia, serif",
  barlow: "'Barlow', system-ui, sans-serif",
  condensed: "'Barlow Condensed', system-ui, sans-serif",
};

const c = {
  ink: '#1A1614',
  bg: '#FAF8F4',
  burgundy: '#8B2032',
  burgundyLight: 'rgba(139,32,50,0.12)',
  sidebarText: 'rgba(250,248,244,0.7)',
  sidebarTextActive: '#FAF8F4',
  border: 'rgba(26,22,20,0.12)',
};

const navSections = [
  {
    label: 'GŁÓWNE',
    items: [
      { icon: '🗂️', label: 'Dashboard', href: '/admin/dashboard' },
    ],
  },
  {
    label: 'PODSTRONY',
    items: [
      { icon: '🏠', label: 'Strona Główna', href: '/admin/strona-glowna' },
      { icon: '🆕', label: 'Nowe Lokale', href: '/admin/nowe-lokale' },
      { icon: '🏆', label: 'Rankingi', href: '/admin/rankings' },
      { icon: '⭐', label: 'Premium', href: '/admin/premium-page' },
      { icon: '🗓️', label: 'Weekend', href: '/admin/weekend-page' },
      { icon: '👥', label: 'O Nas', href: '/admin/o-nas' },
      { icon: '🤝', label: 'Współpraca', href: '/admin/wspolpraca' },
    ],
  },
  {
    label: 'TREŚCI',
    items: [
      { icon: '🏪', label: 'Baza Lokali', href: '/admin/venues' },
      { icon: '📝', label: 'Baza Artykułów', href: '/admin/articles' },
    ],
  },
  {
    label: 'SYSTEM',
    items: [
      { icon: '🧭', label: 'Nawigacja & Footer', href: '/admin/nawigacja' },
      { icon: '⚙️', label: 'Ustawienia', href: '/admin/ustawienia' },
    ],
  },
];

async function logout() {
  await fetch('/api/cms/auth/logout', { method: 'POST' });
  window.location.href = '/admin/login';
}

export function AdminLayout({ children, currentPath, title }: {
  children: React.ReactNode;
  currentPath: string;
  title: string;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: c.bg, fontFamily: f.barlow }}>
      {/* Overlay mobile */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 40, display: 'none' }}
          className="mobile-overlay"
        />
      )}

      {/* Sidebar */}
      <aside style={{
        width: 260,
        minHeight: '100vh',
        background: c.ink,
        display: 'flex',
        flexDirection: 'column',
        flexShrink: 0,
        position: 'sticky',
        top: 0,
        height: '100vh',
        overflowY: 'auto',
      }}>
        {/* Logo */}
        <div style={{
          padding: '1.75rem 1.5rem 1.25rem',
          borderBottom: '1px solid rgba(250,248,244,0.08)',
        }}>
          <div style={{ fontFamily: f.condensed, fontSize: '0.65rem', letterSpacing: '0.22em', color: c.burgundy, textTransform: 'uppercase', marginBottom: '0.35rem' }}>Panel CMS</div>
          <div style={{ fontFamily: f.playfair, fontSize: '1.1rem', color: '#FAF8F4', lineHeight: 1.2 }}>Krakowska<br />Gastronomia</div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '1rem 0' }}>
          {navSections.map(section => (
            <div key={section.label} style={{ marginBottom: '0.5rem' }}>
              <div style={{
                fontFamily: f.condensed,
                fontSize: '0.6rem',
                letterSpacing: '0.25em',
                color: 'rgba(250,248,244,0.35)',
                padding: '0.75rem 1.5rem 0.35rem',
                textTransform: 'uppercase',
              }}>
                {section.label}
              </div>
              {section.items.map(item => {
                const isActive = currentPath === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      padding: '0.6rem 1.5rem',
                      fontFamily: f.barlow,
                      fontSize: '0.875rem',
                      color: isActive ? c.sidebarTextActive : c.sidebarText,
                      textDecoration: 'none',
                      background: isActive ? c.burgundyLight : 'transparent',
                      borderLeft: isActive ? `3px solid ${c.burgundy}` : '3px solid transparent',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <span style={{ fontSize: '0.95rem', width: 20, textAlign: 'center' }}>{item.icon}</span>
                    {item.label}
                  </a>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Logout */}
        <div style={{ padding: '1rem 0', borderTop: '1px solid rgba(250,248,244,0.08)' }}>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex', alignItems: 'center', gap: '0.75rem',
              padding: '0.6rem 1.5rem', color: c.sidebarText,
              textDecoration: 'none', fontSize: '0.875rem', fontFamily: f.barlow,
            }}
          >
            <span style={{ fontSize: '0.95rem', width: 20, textAlign: 'center' }}>↗</span>
            Podgląd strony
          </a>
          <button
            onClick={logout}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.75rem',
              padding: '0.6rem 1.5rem', color: c.sidebarText,
              background: 'none', border: 'none', cursor: 'pointer',
              fontSize: '0.875rem', fontFamily: f.barlow, width: '100%',
            }}
          >
            <span style={{ fontSize: '0.95rem', width: 20, textAlign: 'center' }}>🚪</span>
            Wyloguj się
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* Topbar */}
        <header style={{
          height: 56,
          background: '#fff',
          borderBottom: `1px solid ${c.border}`,
          display: 'flex',
          alignItems: 'center',
          padding: '0 2rem',
          position: 'sticky',
          top: 0,
          zIndex: 10,
        }}>
          <h1 style={{ fontFamily: f.playfair, fontSize: '1.25rem', fontWeight: 400, color: c.ink, margin: 0 }}>
            {title}
          </h1>
        </header>

        {/* Page content */}
        <main style={{ flex: 1, padding: '2rem' }}>
          {children}
        </main>
      </div>
    </div>
  );
}
