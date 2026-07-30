import { useState, useEffect } from 'react';
import { AdminLayout } from './AdminLayout';
import { useToast } from './Toast';

const f = {
  playfair: "'Playfair Display', Georgia, serif",
  barlow: "'Barlow', system-ui, sans-serif",
  condensed: "'Barlow Condensed', system-ui, sans-serif",
};
const c = {
  ink: '#1A1614', burgundy: '#8B2032', border: 'rgba(26,22,20,0.12)', stone: '#6B6560', bg: '#FAF8F4',
};

type Venue = {
  id: string; name: string; slug: string; district: string; cuisine: string; priceRange: string;
  isPremium: boolean; isNew: boolean; rating: number; reviewCount: number; address: string;
  lat: number; lng: number; shortDescription: string; description: string;
  openHours: string; phone: string; website: string; tags: string[]; imageAlt: string;
  weekendCategories: string[]; image: string;
};

export function VenuesManager() {
  const [venues, setVenues] = useState<Venue[]>([]);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const { showToast, ToastComponent } = useToast();

  useEffect(() => {
    fetch('/api/cms/venues').then(r => r.json()).then(setVenues).catch(() => {});
  }, []);

  const deleteVenue = async (id: string) => {
    try {
      const res = await fetch(`/api/cms/venues/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setVenues(prev => prev.filter(v => v.id !== id));
        setDeleteId(null);
        showToast('Lokal usunięty');
      } else {
        showToast('Błąd usuwania', 'error');
      }
    } catch {
      showToast('Błąd połączenia', 'error');
    }
  };

  const filtered = venues.filter(v =>
    !search || v.name.toLowerCase().includes(search.toLowerCase()) || v.district.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout currentPath="/admin/venues" title="Lokale">
      {ToastComponent}

      {/* Confirm delete */}
      {deleteId && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: '#fff', padding: '2rem', maxWidth: 400, width: '100%' }}>
            <h3 style={{ fontFamily: f.playfair, fontSize: '1.2rem', marginBottom: '1rem' }}>Usuń lokal?</h3>
            <p style={{ fontFamily: f.barlow, color: c.stone, marginBottom: '1.5rem', fontSize: '0.9rem' }}>Ta operacja jest nieodwracalna.</p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
              <button onClick={() => setDeleteId(null)} style={{ padding: '0.6rem 1.25rem', border: `1px solid ${c.border}`, background: '#fff', fontFamily: f.condensed, fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>Anuluj</button>
              <button onClick={() => deleteVenue(deleteId)} style={{ padding: '0.6rem 1.25rem', background: '#8B2032', color: '#FAF8F4', border: 'none', fontFamily: f.condensed, fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>Usuń</button>
            </div>
          </div>
        </div>
      )}

      <div style={{ maxWidth: 1000 }}>
        {/* Toolbar */}
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1.5rem' }}>
          <input
            type="search"
            placeholder="Szukaj po nazwie lub dzielnicy..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ flex: 1, padding: '0.6rem 0.875rem', border: `1px solid ${c.border}`, background: '#fff', fontFamily: f.barlow, fontSize: '0.875rem', outline: 'none' }}
          />
          <a
            href="/admin/venues/new"
            style={{ padding: '0.6rem 1.5rem', background: c.burgundy, color: '#FAF8F4', border: 'none', fontFamily: f.condensed, fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer', flexShrink: 0, textDecoration: 'none', display: 'inline-block' }}
          >
            + Dodaj lokal
          </a>
        </div>

        {/* Table */}
        <div style={{ background: '#fff', border: `1px solid ${c.border}`, overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: f.barlow, fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ borderBottom: `2px solid ${c.border}` }}>
                {['Nazwa', 'Dzielnica', 'Kuchnia', 'Cena', 'Ocena', 'Status', 'Akcje'].map(col => (
                  <th key={col} style={{ padding: '0.75rem 1rem', textAlign: 'left', fontFamily: f.condensed, fontSize: '0.68rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: c.stone, whiteSpace: 'nowrap' }}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((venue, i) => (
                <tr key={venue.id} style={{ borderBottom: `1px solid ${c.border}`, background: i % 2 === 0 ? '#fff' : 'rgba(250,248,244,0.4)' }}>
                  <td style={{ padding: '0.75rem 1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      {venue.image ? (
                        <img src={venue.image} alt="" style={{ width: 40, height: 28, objectFit: 'cover', flexShrink: 0 }} />
                      ) : (
                        <div style={{ width: 40, height: 28, background: c.border, flexShrink: 0 }} />
                      )}
                      <span style={{ fontWeight: 500, color: c.ink }}>{venue.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: '0.75rem 1rem', color: c.stone }}>{venue.district}</td>
                  <td style={{ padding: '0.75rem 1rem', color: c.stone }}>{venue.cuisine}</td>
                  <td style={{ padding: '0.75rem 1rem', fontFamily: f.condensed }}>{venue.priceRange}</td>
                  <td style={{ padding: '0.75rem 1rem' }}>⭐ {venue.rating}</td>
                  <td style={{ padding: '0.75rem 1rem' }}>
                    {venue.isPremium && <span style={{ padding: '0.2rem 0.5rem', background: '#FAF8F4', border: `1px solid ${c.border}`, fontFamily: f.condensed, fontSize: '0.65rem', letterSpacing: '0.08em', marginRight: '0.3rem' }}>PREMIUM</span>}
                    {venue.isNew && <span style={{ padding: '0.2rem 0.5rem', background: 'rgba(139,32,50,0.08)', border: `1px solid ${c.burgundy}`, color: c.burgundy, fontFamily: f.condensed, fontSize: '0.65rem', letterSpacing: '0.08em' }}>NOWY</span>}
                  </td>
                  <td style={{ padding: '0.75rem 1rem' }}>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <a
                        href={`/admin/venues/${venue.id}`}
                        style={{ padding: '0.3rem 0.7rem', border: `1px solid ${c.border}`, background: '#fff', fontFamily: f.condensed, fontSize: '0.7rem', letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer', textDecoration: 'none', color: c.ink, display: 'inline-block' }}
                      >
                        Edytuj
                      </a>
                      <button
                        onClick={() => setDeleteId(venue.id)}
                        style={{ padding: '0.3rem 0.7rem', border: `1px solid rgba(139,32,50,0.3)`, background: '#fff', color: c.burgundy, fontFamily: f.condensed, fontSize: '0.7rem', letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer' }}
                      >
                        Usuń
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div style={{ padding: '3rem', textAlign: 'center', color: c.stone, fontFamily: f.barlow }}>Brak wyników</div>
          )}
        </div>
        <div style={{ marginTop: '0.75rem', fontFamily: f.condensed, fontSize: '0.72rem', letterSpacing: '0.08em', color: c.stone, textTransform: 'uppercase' }}>
          {filtered.length} z {venues.length} lokali
        </div>
      </div>
    </AdminLayout>
  );
}
