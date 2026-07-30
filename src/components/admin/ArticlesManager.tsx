import { useState, useEffect } from 'react';
import { AdminLayout } from './AdminLayout';
import { useToast } from './Toast';

const f = { playfair: "'Playfair Display', Georgia, serif", barlow: "'Barlow', system-ui, sans-serif", condensed: "'Barlow Condensed', system-ui, sans-serif" };
const c = { ink: '#1A1614', burgundy: '#8B2032', border: 'rgba(26,22,20,0.12)', stone: '#6B6560', bg: '#FAF8F4' };

type Article = {
  id: string; slug: string; title: string; excerpt: string; category: string;
  publishedAt: string; readingTime: number; imageAlt: string; isFeatured: boolean; image: string;
};

export function ArticlesManager() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const { showToast, ToastComponent } = useToast();

  useEffect(() => { fetch('/api/cms/articles').then(r => r.json()).then(setArticles).catch(() => {}); }, []);

  const del = async (id: string) => {
    try {
      const res = await fetch(`/api/cms/articles/${id}`, { method: 'DELETE' });
      if (res.ok) { setArticles(prev => prev.filter(a => a.id !== id)); setDeleteId(null); showToast('Artykuł usunięty'); }
      else showToast('Błąd usuwania', 'error');
    } catch { showToast('Błąd połączenia', 'error'); }
  };

  return (
    <AdminLayout currentPath="/admin/articles" title="Artykuły">
      {ToastComponent}
      {deleteId && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: '#fff', padding: '2rem', maxWidth: 380 }}>
            <h3 style={{ fontFamily: f.playfair, fontSize: '1.1rem', marginBottom: '0.75rem' }}>Usuń artykuł?</h3>
            <p style={{ fontFamily: f.barlow, color: c.stone, fontSize: '0.875rem', marginBottom: '1.5rem' }}>Ta operacja jest nieodwracalna.</p>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
              <button onClick={() => setDeleteId(null)} style={{ padding: '0.5rem 1rem', border: `1px solid ${c.border}`, background: '#fff', fontFamily: f.condensed, fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>Anuluj</button>
              <button onClick={() => del(deleteId)} style={{ padding: '0.5rem 1rem', background: c.burgundy, color: '#FAF8F4', border: 'none', fontFamily: f.condensed, fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>Usuń</button>
            </div>
          </div>
        </div>
      )}

      <div style={{ maxWidth: 900 }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
          <a href="/admin/articles-edit/new" style={{ padding: '0.6rem 1.5rem', background: c.burgundy, color: '#FAF8F4', border: 'none', fontFamily: f.condensed, fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer', textDecoration: 'none', display: 'inline-block' }}>+ Dodaj artykuł</a>
        </div>
        <div style={{ background: '#fff', border: `1px solid ${c.border}`, overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: f.barlow, fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ borderBottom: `2px solid ${c.border}` }}>
                {['Tytuł', 'Kategoria', 'Data', 'Wyróżniony', 'Akcje'].map(col => (
                  <th key={col} style={{ padding: '0.75rem 1rem', textAlign: 'left', fontFamily: f.condensed, fontSize: '0.68rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: c.stone }}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {articles.map((a, i) => (
                <tr key={a.id} style={{ borderBottom: `1px solid ${c.border}`, background: i % 2 === 0 ? '#fff' : 'rgba(250,248,244,0.4)' }}>
                  <td style={{ padding: '0.75rem 1rem' }}>
                    <div style={{ fontWeight: 500, color: c.ink, maxWidth: 320 }}>{a.title}</div>
                    <div style={{ fontSize: '0.8rem', color: c.stone, marginTop: '0.2rem' }}>{a.slug}</div>
                  </td>
                  <td style={{ padding: '0.75rem 1rem', color: c.stone, whiteSpace: 'nowrap' }}>{a.category}</td>
                  <td style={{ padding: '0.75rem 1rem', color: c.stone, whiteSpace: 'nowrap' }}>{a.publishedAt}</td>
                  <td style={{ padding: '0.75rem 1rem' }}>{a.isFeatured ? '⭐' : '—'}</td>
                  <td style={{ padding: '0.75rem 1rem' }}>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <a href={`/admin/articles-edit/${a.id}`} style={{ padding: '0.3rem 0.7rem', border: `1px solid ${c.border}`, background: '#fff', fontFamily: f.condensed, fontSize: '0.7rem', letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer', textDecoration: 'none', color: c.ink, display: 'inline-block' }}>Edytuj</a>
                      <button onClick={() => setDeleteId(a.id)} style={{ padding: '0.3rem 0.7rem', border: `1px solid rgba(139,32,50,0.3)`, background: '#fff', color: c.burgundy, fontFamily: f.condensed, fontSize: '0.7rem', letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer' }}>Usuń</button>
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
