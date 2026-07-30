import { useState, useEffect } from 'react';
import { AdminLayout } from './AdminLayout';
import { useToast } from './Toast';

const f = { playfair: "'Playfair Display', Georgia, serif", barlow: "'Barlow', system-ui, sans-serif", condensed: "'Barlow Condensed', system-ui, sans-serif" };
const c = { ink: '#1A1614', burgundy: '#8B2032', border: 'rgba(26,22,20,0.12)', stone: '#6B6560', bg: '#FAF8F4' };

const CATEGORIES = ['pizza', 'sushi', 'burgery', 'brunch', 'fine-dining', 'kawiarnie', 'wino', 'tasting-menu'];
const PRESET_ICONS = ['🍕', '🍣', '🍔', '🥞', '🥂', '☕', '🍷', '✨', '🥩', '🍸', '🏆', '👑', '⭐', '🥐', '🍝', '🍦', '🍹', '🍺', '🌮', '🥗', '🍰', '🍜', '🥑', '🥖', '🧀', '🍤', '🥟', '🏮', '📍', '🍽️'];

interface RankingEntry { position: number; venueId: string; comment: string; }
interface Ranking { id: string; slug: string; title: string; subtitle: string; category: string; publishedAt: string; updatedAt: string; excerpt: string; icon: string; venues: RankingEntry[]; }
interface Venue { id: string; name: string; }

const EMPTY_RANKING: Ranking = { id: '', slug: '', title: '', subtitle: '', category: 'pizza', publishedAt: new Date().toISOString().split('T')[0], updatedAt: new Date().toISOString().split('T')[0], excerpt: '', icon: '🏆', venues: [] };

function RankingModal({ ranking, allVenues, onSave, onClose }: { ranking: Ranking; allVenues: Venue[]; onSave: (r: Ranking) => void; onClose: () => void }) {
  const [form, setForm] = useState<Ranking>(ranking);
  const up = (k: keyof Ranking, v: unknown) => setForm(p => ({ ...p, [k]: v }));
  const inputStyle = { width: '100%', padding: '0.6rem 0.8rem', border: `1px solid ${c.border}`, background: '#fff', fontFamily: f.barlow, fontSize: '0.875rem', color: c.ink, outline: 'none' };

  const updateEntry = (idx: number, key: keyof RankingEntry, val: unknown) => {
    const entries = [...form.venues];
    entries[idx] = { ...entries[idx], [key]: val };
    up('venues', entries);
  };

  const addEntry = () => {
    up('venues', [...form.venues, { position: form.venues.length + 1, venueId: '', comment: '' }]);
  };

  const removeEntry = (idx: number) => {
    up('venues', form.venues.filter((_, i) => i !== idx).map((e, i) => ({ ...e, position: i + 1 })));
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 1000, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', overflowY: 'auto', padding: '2rem' }}>
      <div style={{ background: c.bg, width: '100%', maxWidth: 700, padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.75rem' }}>
          <h2 style={{ fontFamily: f.playfair, fontSize: '1.3rem', fontWeight: 400 }}>{ranking.id ? 'Edytuj ranking' : 'Nowy ranking'}</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: c.stone }}>×</button>
        </div>
        <div style={{ display: 'grid', gap: '1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 5.5rem', gap: '0.75rem', alignItems: 'end' }}>
            <div>
              <label style={{ display: 'block', fontFamily: f.condensed, fontSize: '0.7rem', letterSpacing: '0.13em', textTransform: 'uppercase', color: c.stone, marginBottom: '0.35rem' }}>Tytuł *</label>
              <input style={inputStyle} value={form.title} onChange={e => { up('title', e.target.value); up('slug', e.target.value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')); }} />
            </div>
            <div>
              <label style={{ display: 'block', fontFamily: f.condensed, fontSize: '0.7rem', letterSpacing: '0.13em', textTransform: 'uppercase', color: c.stone, marginBottom: '0.35rem' }}>Ikona</label>
              <div style={{ display: 'flex', alignItems: 'center', background: '#fff', border: `1px solid ${c.border}` }}>
                <span style={{ fontSize: '1.25rem', padding: '0 0.4rem 0 0.6rem' }}>{form.icon || '🏆'}</span>
                <input
                  style={{ ...inputStyle, border: 'none', padding: '0.6rem 0.4rem', textAlign: 'center', fontSize: '1rem', width: '100%' }}
                  value={form.icon}
                  onChange={e => up('icon', e.target.value)}
                  placeholder="🏆"
                />
              </div>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontFamily: f.condensed, fontSize: '0.68rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: c.stone, marginBottom: '0.4rem' }}>Wybierz ikonę ze słownika:</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', background: '#FFFFFF', padding: '0.6rem', border: `1px solid ${c.border}`, borderRadius: '0.35rem', maxHeight: '110px', overflowY: 'auto' }}>
              {PRESET_ICONS.map(emoji => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => up('icon', emoji)}
                  style={{
                    padding: '0.35rem 0.5rem',
                    fontSize: '1.2rem',
                    border: form.icon === emoji ? `1px solid ${c.burgundy}` : `1px solid rgba(26,22,20,0.08)`,
                    background: form.icon === emoji ? 'rgba(139,32,50,0.08)' : '#FAF8F4',
                    borderRadius: '0.25rem',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                  title={emoji}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label style={{ display: 'block', fontFamily: f.condensed, fontSize: '0.7rem', letterSpacing: '0.13em', textTransform: 'uppercase', color: c.stone, marginBottom: '0.35rem' }}>Podtytuł</label>
            <input style={inputStyle} value={form.subtitle} onChange={e => up('subtitle', e.target.value)} />
          </div>
          <div>
            <label style={{ display: 'block', fontFamily: f.condensed, fontSize: '0.7rem', letterSpacing: '0.13em', textTransform: 'uppercase', color: c.stone, marginBottom: '0.35rem' }}>Excerpt</label>
            <textarea rows={2} style={{ ...inputStyle, resize: 'vertical' }} value={form.excerpt} onChange={e => up('excerpt', e.target.value)} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ display: 'block', fontFamily: f.condensed, fontSize: '0.7rem', letterSpacing: '0.13em', textTransform: 'uppercase', color: c.stone, marginBottom: '0.35rem' }}>Kategoria</label>
              <select style={inputStyle} value={form.category} onChange={e => up('category', e.target.value)}>
                {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontFamily: f.condensed, fontSize: '0.7rem', letterSpacing: '0.13em', textTransform: 'uppercase', color: c.stone, marginBottom: '0.35rem' }}>Data publikacji</label>
              <input type="date" style={inputStyle} value={form.publishedAt} onChange={e => up('publishedAt', e.target.value)} />
            </div>
          </div>

          {/* Entries */}
          <div style={{ marginTop: '0.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <label style={{ fontFamily: f.condensed, fontSize: '0.7rem', letterSpacing: '0.13em', textTransform: 'uppercase', color: c.stone }}>Pozycje rankingu</label>
              <button onClick={addEntry} style={{ padding: '0.35rem 0.875rem', background: c.ink, color: '#FAF8F4', border: 'none', fontFamily: f.condensed, fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>+ Dodaj</button>
            </div>
            {form.venues.map((entry, idx) => (
              <div key={idx} style={{ display: 'grid', gridTemplateColumns: '2rem 1fr 1fr auto', gap: '0.5rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                <div style={{ fontFamily: f.condensed, fontWeight: 600, color: c.burgundy, textAlign: 'center' }}>{idx + 1}</div>
                <select style={{ ...inputStyle, width: '100%' }} value={entry.venueId} onChange={e => updateEntry(idx, 'venueId', e.target.value)}>
                  <option value="">Wybierz lokal...</option>
                  {allVenues.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
                </select>
                <input style={{ ...inputStyle, width: '100%' }} placeholder="Komentarz redaktora..." value={entry.comment} onChange={e => updateEntry(idx, 'comment', e.target.value)} />
                <button onClick={() => removeEntry(idx)} style={{ padding: '0.4rem 0.5rem', border: `1px solid rgba(139,32,50,0.3)`, background: '#fff', color: c.burgundy, cursor: 'pointer', fontSize: '1rem', lineHeight: 1 }}>×</button>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.75rem', paddingTop: '1.5rem', borderTop: `1px solid ${c.border}` }}>
          <button onClick={onClose} style={{ padding: '0.65rem 1.25rem', border: `1px solid ${c.border}`, background: '#fff', fontFamily: f.condensed, fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', color: c.stone }}>Anuluj</button>
          <button onClick={() => onSave(form)} style={{ padding: '0.65rem 1.5rem', background: c.burgundy, color: '#FAF8F4', border: 'none', fontFamily: f.condensed, fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>{ranking.id ? 'Zapisz' : 'Dodaj ranking'}</button>
        </div>
      </div>
    </div>
  );
}

export function RankingsManager() {
  const [rankings, setRankings] = useState<Ranking[]>([]);
  const [venues, setVenues] = useState<Venue[]>([]);
  const [editRanking, setEditRanking] = useState<Ranking | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const { showToast, ToastComponent } = useToast();

  useEffect(() => {
    fetch('/api/cms/rankings').then(r => r.json()).then(setRankings).catch(() => {});
    fetch('/api/cms/venues').then(r => r.json()).then(setVenues).catch(() => {});
  }, []);

  const save = async (ranking: Ranking) => {
    try {
      let res;
      if (ranking.id) {
        res = await fetch(`/api/cms/rankings/${ranking.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(ranking) });
      } else {
        res = await fetch('/api/cms/rankings', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(ranking) });
      }
      if (res.ok) {
        const updated = await res.json() as Ranking;
        setRankings(prev => ranking.id ? prev.map(r => r.id === ranking.id ? updated : r) : [updated, ...prev]);
        setEditRanking(null);
        showToast(ranking.id ? 'Ranking zaktualizowany' : 'Ranking dodany');
      } else showToast('Błąd zapisu', 'error');
    } catch { showToast('Błąd połączenia', 'error'); }
  };

  const del = async (id: string) => {
    try {
      const res = await fetch(`/api/cms/rankings/${id}`, { method: 'DELETE' });
      if (res.ok) { setRankings(prev => prev.filter(r => r.id !== id)); setDeleteId(null); showToast('Ranking usunięty'); }
      else showToast('Błąd usuwania', 'error');
    } catch { showToast('Błąd połączenia', 'error'); }
  };

  return (
    <AdminLayout currentPath="/admin/rankings" title="Rankingi">
      {ToastComponent}
      {deleteId && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: '#fff', padding: '2rem', maxWidth: 380 }}>
            <h3 style={{ fontFamily: f.playfair, fontSize: '1.1rem', marginBottom: '0.75rem' }}>Usuń ranking?</h3>
            <p style={{ fontFamily: f.barlow, color: c.stone, fontSize: '0.875rem', marginBottom: '1.5rem' }}>Ta operacja jest nieodwracalna.</p>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
              <button onClick={() => setDeleteId(null)} style={{ padding: '0.5rem 1rem', border: `1px solid ${c.border}`, background: '#fff', fontFamily: f.condensed, fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>Anuluj</button>
              <button onClick={() => del(deleteId)} style={{ padding: '0.5rem 1rem', background: c.burgundy, color: '#FAF8F4', border: 'none', fontFamily: f.condensed, fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>Usuń</button>
            </div>
          </div>
        </div>
      )}
      {editRanking && <RankingModal ranking={editRanking} allVenues={venues} onSave={save} onClose={() => setEditRanking(null)} />}

      <div style={{ maxWidth: 900 }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
          <button onClick={() => setEditRanking({ ...EMPTY_RANKING })} style={{ padding: '0.6rem 1.5rem', background: c.burgundy, color: '#FAF8F4', border: 'none', fontFamily: f.condensed, fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer' }}>+ Dodaj ranking</button>
        </div>
        <div style={{ background: '#fff', border: `1px solid ${c.border}`, overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: f.barlow, fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ borderBottom: `2px solid ${c.border}` }}>
                {['Ikona', 'Tytuł', 'Kategoria', 'Pozycji', 'Data', 'Akcje'].map(col => (
                  <th key={col} style={{ padding: '0.75rem 1rem', textAlign: 'left', fontFamily: f.condensed, fontSize: '0.68rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: c.stone }}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rankings.map((r, i) => (
                <tr key={r.id} style={{ borderBottom: `1px solid ${c.border}`, background: i % 2 === 0 ? '#fff' : 'rgba(250,248,244,0.4)' }}>
                  <td style={{ padding: '0.75rem 1rem', fontSize: '1.3rem' }}>{r.icon}</td>
                  <td style={{ padding: '0.75rem 1rem' }}><div style={{ fontWeight: 500, color: c.ink, maxWidth: 260 }}>{r.title}</div></td>
                  <td style={{ padding: '0.75rem 1rem', color: c.stone, whiteSpace: 'nowrap' }}>{r.category}</td>
                  <td style={{ padding: '0.75rem 1rem', color: c.stone }}>{r.venues.length}</td>
                  <td style={{ padding: '0.75rem 1rem', color: c.stone, whiteSpace: 'nowrap' }}>{r.publishedAt}</td>
                  <td style={{ padding: '0.75rem 1rem' }}>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button onClick={() => setEditRanking(r)} style={{ padding: '0.3rem 0.7rem', border: `1px solid ${c.border}`, background: '#fff', fontFamily: f.condensed, fontSize: '0.7rem', letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer' }}>Edytuj</button>
                      <button onClick={() => setDeleteId(r.id)} style={{ padding: '0.3rem 0.7rem', border: `1px solid rgba(139,32,50,0.3)`, background: '#fff', color: c.burgundy, fontFamily: f.condensed, fontSize: '0.7rem', letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer' }}>Usuń</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
