import { useState } from 'react';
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

const CATEGORIES = ['Nowe otwarcia', 'Ranking', 'Wywiad', 'Trendy', 'Weekend'];

const EMPTY: Article = {
  id: '', slug: '', title: '', excerpt: '', category: 'Nowe otwarcia',
  publishedAt: new Date().toISOString().split('T')[0],
  readingTime: 5, imageAlt: '', isFeatured: false, image: '',
};

type Article = {
  id: string; slug: string; title: string; excerpt: string; category: string;
  publishedAt: string; readingTime: number; imageAlt: string; isFeatured: boolean; image: string;
};

function Label({ children }: { children: React.ReactNode }) {
  return <label style={{ display: 'block', fontFamily: f.condensed, fontSize: '0.7rem', letterSpacing: '0.13em', textTransform: 'uppercase', color: c.stone, marginBottom: '0.35rem' }}>{children}</label>;
}

const inputStyle = {
  width: '100%', padding: '0.65rem 0.9rem', border: `1px solid ${c.border}`,
  background: '#fff', fontFamily: f.barlow, fontSize: '0.875rem', color: c.ink, outline: 'none',
};

function UploadButton({ onUpload }: { onUpload: (file: File) => Promise<void> }) {
  const [uploading, setUploading] = useState(false);
  const [fileName, setFileName] = useState('');
  const id = 'article-file-upload';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
      <input
        id={id}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={async e => {
          const file = e.target.files?.[0];
          if (!file) return;
          setFileName(file.name);
          setUploading(true);
          await onUpload(file);
          setUploading(false);
        }}
      />
      <label
        htmlFor={id}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
          padding: '0.6rem 1.1rem', border: `1px solid ${c.border}`,
          background: '#fff', fontFamily: f.condensed, fontSize: '0.72rem',
          letterSpacing: '0.1em', textTransform: 'uppercase', color: uploading ? c.stone : c.ink,
          cursor: uploading ? 'default' : 'pointer',
        }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
        {uploading ? 'Wgrywanie...' : 'Wybierz zdjęcie'}
      </label>
      {fileName && !uploading && (
        <span style={{ fontFamily: f.barlow, fontSize: '0.8rem', color: c.stone, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 160 }}>{fileName}</span>
      )}
    </div>
  );
}

function ArticlePreview({ article }: { article: Article }) {
  const date = article.publishedAt
    ? new Date(article.publishedAt).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' })
    : 'Brak daty';

  return (
    <div style={{ position: 'sticky', top: '2rem' }}>
      <p style={{ fontFamily: f.condensed, fontSize: '0.65rem', letterSpacing: '0.2em', color: c.burgundy, marginBottom: '1.25rem', textTransform: 'uppercase' }}>— Podgląd karty artykułu</p>

      <div style={{ background: '#fff', border: `1px solid ${c.border}`, overflow: 'hidden' }}>
        {/* Image */}
        <div style={{ height: 190, background: '#E8E4E0', position: 'relative', overflow: 'hidden' }}>
          {article.image ? (
            <img src={article.image} alt={article.imageAlt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '0.5rem' }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={c.stone} strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="0"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
              <span style={{ fontFamily: f.condensed, fontSize: '0.68rem', letterSpacing: '0.12em', color: c.stone, textTransform: 'uppercase' }}>Brak zdjęcia</span>
            </div>
          )}
          {article.isFeatured && (
            <div style={{ position: 'absolute', top: '0.75rem', left: '0.75rem', background: c.burgundy, color: '#FAF8F4', fontFamily: f.condensed, fontSize: '0.58rem', letterSpacing: '0.16em', textTransform: 'uppercase', padding: '0.22rem 0.55rem' }}>
              Wyróżniony
            </div>
          )}
        </div>

        {/* Content */}
        <div style={{ padding: '1.1rem 1.25rem 1.25rem' }}>
          <div style={{ marginBottom: '0.6rem' }}>
            <span style={{ fontFamily: f.condensed, fontSize: '0.62rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: c.burgundy }}>
              {article.category || 'Kategoria'}
            </span>
          </div>
          <h3 style={{ fontFamily: f.playfair, fontSize: '1.1rem', fontWeight: 400, color: article.title ? c.ink : c.stone, lineHeight: 1.35, marginBottom: '0.55rem' }}>
            {article.title || 'Tytuł artykułu pojawi się tutaj'}
          </h3>
          <p style={{ fontFamily: f.barlow, fontSize: '0.82rem', color: c.stone, lineHeight: 1.55, marginBottom: '0.9rem', minHeight: '2.5rem' }}>
            {article.excerpt || 'Krótki opis artykułu pojawi się tutaj...'}
          </p>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.75rem', borderTop: `1px solid ${c.border}` }}>
            <span style={{ fontFamily: f.condensed, fontSize: '0.65rem', letterSpacing: '0.08em', color: c.stone }}>
              {date}
            </span>
            <span style={{ fontFamily: f.condensed, fontSize: '0.65rem', letterSpacing: '0.08em', color: c.stone }}>
              {article.readingTime} min czytania
            </span>
          </div>
        </div>
      </div>

      {/* Slug info */}
      {article.slug && (
        <div style={{ marginTop: '1rem', padding: '0.65rem 0.9rem', background: '#fff', border: `1px solid ${c.border}` }}>
          <p style={{ fontFamily: f.condensed, fontSize: '0.6rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: c.stone, marginBottom: '0.2rem' }}>URL artykułu</p>
          <p style={{ fontFamily: f.barlow, fontSize: '0.8rem', color: c.ink }}>/artykuly/{article.slug}</p>
        </div>
      )}

      <p style={{ fontFamily: f.condensed, fontSize: '0.6rem', letterSpacing: '0.1em', color: c.stone, marginTop: '1rem', textTransform: 'uppercase', opacity: 0.6 }}>
        Podgląd aktualizuje się na bieżąco
      </p>
    </div>
  );
}

export function ArticleFormPage({ initialArticle }: { initialArticle?: Article | null }) {
  const isEdit = Boolean(initialArticle?.id);
  const [form, setForm] = useState<Article>(initialArticle ? { ...initialArticle } : { ...EMPTY });
  const [saving, setSaving] = useState(false);
  const { showToast, ToastComponent } = useToast();

  const up = (k: keyof Article, v: unknown) => setForm(p => ({ ...p, [k]: v }));

  const uploadImage = async (file: File): Promise<string> => {
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch('/api/cms/upload', { method: 'POST', body: fd });
    const data = await res.json() as { url: string };
    return data.url;
  };

  const handleSave = async () => {
    if (!form.title.trim()) { showToast('Tytuł artykułu jest wymagany', 'error'); return; }
    setSaving(true);
    try {
      let res;
      if (isEdit) {
        res = await fetch(`/api/cms/articles/${form.id}`, {
          method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form),
        });
      } else {
        res = await fetch('/api/cms/articles', {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form),
        });
      }
      if (res.ok) {
        showToast(isEdit ? 'Artykuł zaktualizowany' : 'Artykuł dodany');
        setTimeout(() => { window.location.href = '/admin/articles'; }, 700);
      } else {
        showToast('Błąd zapisu', 'error');
        setSaving(false);
      }
    } catch {
      showToast('Błąd połączenia', 'error');
      setSaving(false);
    }
  };

  return (
    <AdminLayout currentPath="/admin/articles" title={isEdit ? `Edytuj: ${form.title || 'Artykuł'}` : 'Nowy artykuł'}>
      {ToastComponent}

      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', fontFamily: f.condensed, fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: c.stone }}>
        <a href="/admin/articles" style={{ color: c.stone, textDecoration: 'none' }}>Artykuły</a>
        <span>/</span>
        <span style={{ color: c.ink }}>{isEdit ? 'Edytuj' : 'Nowy artykuł'}</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2.5rem', alignItems: 'start' }}>
        {/* ── LEFT: FORM ── */}
        <div>
          <div style={{ display: 'grid', gap: '1.1rem', background: '#fff', border: `1px solid ${c.border}`, padding: '2rem' }}>
            <p style={{ fontFamily: f.condensed, fontSize: '0.65rem', letterSpacing: '0.2em', color: c.burgundy, textTransform: 'uppercase' }}>— Treść</p>

            <div>
              <Label>Tytuł artykułu *</Label>
              <input
                style={inputStyle}
                value={form.title}
                onChange={e => {
                  up('title', e.target.value);
                  up('slug', e.target.value.toLowerCase()
                    .replace(/ą/g, 'a').replace(/ć/g, 'c').replace(/ę/g, 'e').replace(/ł/g, 'l')
                    .replace(/ń/g, 'n').replace(/ó/g, 'o').replace(/ś/g, 's').replace(/ź/g, 'z').replace(/ż/g, 'z')
                    .replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''));
                }}
                placeholder="np. Top 10 restauracji Kazimierza"
                onFocus={e => (e.target.style.borderColor = c.burgundy)}
                onBlur={e => (e.target.style.borderColor = c.border)}
              />
            </div>

            <div>
              <Label>Excerpt / opis</Label>
              <textarea
                rows={3}
                style={{ ...inputStyle, resize: 'vertical' }}
                value={form.excerpt}
                onChange={e => up('excerpt', e.target.value)}
                placeholder="Krótki wstęp do artykułu..."
                onFocus={e => (e.target.style.borderColor = c.burgundy)}
                onBlur={e => (e.target.style.borderColor = c.border)}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <Label>Kategoria</Label>
                <select
                  style={inputStyle}
                  value={form.category}
                  onChange={e => up('category', e.target.value)}
                >
                  {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>
              <div>
                <Label>Data publikacji</Label>
                <input
                  type="date"
                  style={inputStyle}
                  value={form.publishedAt}
                  onChange={e => up('publishedAt', e.target.value)}
                  onFocus={e => (e.target.style.borderColor = c.burgundy)}
                  onBlur={e => (e.target.style.borderColor = c.border)}
                />
              </div>
              <div>
                <Label>Czas czytania (min)</Label>
                <input
                  type="number"
                  style={inputStyle}
                  value={form.readingTime}
                  onChange={e => up('readingTime', parseInt(e.target.value))}
                  min={1}
                  onFocus={e => (e.target.style.borderColor = c.burgundy)}
                  onBlur={e => (e.target.style.borderColor = c.border)}
                />
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', paddingBottom: '0.1rem' }}>
                <label style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', fontFamily: f.barlow, fontSize: '0.875rem', cursor: 'pointer', paddingBottom: '0.65rem' }}>
                  <input
                    type="checkbox"
                    checked={form.isFeatured}
                    onChange={e => up('isFeatured', e.target.checked)}
                    style={{ accentColor: c.burgundy, width: 15, height: 15 }}
                  />
                  Wyróżniony (na stronie głównej)
                </label>
              </div>
            </div>

            <div style={{ borderTop: `1px solid ${c.border}`, paddingTop: '1.25rem' }}>
              <p style={{ fontFamily: f.condensed, fontSize: '0.65rem', letterSpacing: '0.2em', color: c.burgundy, marginBottom: '1rem', textTransform: 'uppercase' }}>— Zdjęcie</p>
            </div>

            <div>
              <Label>Tekst alternatywny (alt)</Label>
              <input
                style={inputStyle}
                value={form.imageAlt}
                onChange={e => up('imageAlt', e.target.value)}
                placeholder="Opis zdjęcia dla dostępności..."
                onFocus={e => (e.target.style.borderColor = c.burgundy)}
                onBlur={e => (e.target.style.borderColor = c.border)}
              />
            </div>
            <div>
              <Label>Upload zdjęcia</Label>
              <UploadButton onUpload={async file => { const url = await uploadImage(file); up('image', url); }} />
              {form.image && (
                <div style={{ marginTop: '0.75rem' }}>
                  <img src={form.image} alt="" style={{ width: '100%', height: 160, objectFit: 'cover', border: `1px solid ${c.border}` }} />
                  <button
                    onClick={() => up('image', '')}
                    style={{ marginTop: '0.5rem', padding: '0.3rem 0.75rem', border: `1px solid rgba(139,32,50,0.3)`, background: '#fff', color: c.burgundy, fontFamily: f.condensed, fontSize: '0.68rem', letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer' }}
                  >
                    Usuń zdjęcie
                  </button>
                </div>
              )}
            </div>

            <div style={{ borderTop: `1px solid ${c.border}`, paddingTop: '1.25rem' }}>
              <p style={{ fontFamily: f.condensed, fontSize: '0.65rem', letterSpacing: '0.2em', color: c.burgundy, marginBottom: '0.75rem', textTransform: 'uppercase' }}>— Slug (URL)</p>
              <input
                style={inputStyle}
                value={form.slug}
                onChange={e => up('slug', e.target.value)}
                placeholder="np. top-10-restauracji-kazimierza"
                onFocus={e => (e.target.style.borderColor = c.burgundy)}
                onBlur={e => (e.target.style.borderColor = c.border)}
              />
            </div>
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '1.5rem' }}>
            <a
              href="/admin/articles"
              style={{ padding: '0.75rem 1.5rem', border: `1px solid ${c.border}`, background: '#fff', fontFamily: f.condensed, fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer', color: c.stone, textDecoration: 'none', display: 'inline-block' }}
            >
              ← Wróć do listy
            </a>
            <button
              onClick={handleSave}
              disabled={saving}
              style={{
                padding: '0.75rem 2rem', background: saving ? '#A05060' : c.burgundy, color: '#FAF8F4', border: 'none',
                fontFamily: f.condensed, fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase',
                cursor: saving ? 'default' : 'pointer',
              }}
            >
              {saving ? 'Zapisywanie...' : (isEdit ? 'Zapisz zmiany' : 'Dodaj artykuł')}
            </button>
          </div>
        </div>

        {/* ── RIGHT: PREVIEW ── */}
        <ArticlePreview article={form} />
      </div>
    </AdminLayout>
  );
}
