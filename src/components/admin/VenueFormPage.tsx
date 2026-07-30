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

const DISTRICTS = ['Kazimierz', 'Stare Miasto', 'Podgórze', 'Krowodrza', 'Grzegórzki', 'Zabłocie', 'Nowa Huta'];
const CUISINES = ['Włoska', 'Polska', 'Azjatycka', 'Śródziemnomorska', 'Fusion', 'Kawiarnia', 'Winiarnia', 'Burger', 'Pizza', 'Sushi'];
const PRICES = ['€', '€€', '€€€', '€€€€'];
const WEEKEND_CATS = ['Brunch', 'Kolacja', 'Koktajle', 'Na wynos', 'Ogródek', 'Live Music'];

const EMPTY_VENUE = {
  id: '', name: '', slug: '', district: 'Kazimierz', cuisine: 'Polska', priceRange: '€€',
  isPremium: false, isNew: false, rating: 4.5, reviewCount: 0, address: '',
  lat: 50.0614, lng: 19.9366, shortDescription: '', description: '',
  openHours: '', phone: '', website: '', tags: [], imageAlt: '', weekendCategories: [], image: '',
};

type Venue = typeof EMPTY_VENUE;

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ gridColumn: '1 / -1', borderTop: `1px solid ${c.border}`, paddingTop: '1.25rem', marginTop: '0.25rem' }}>
      <p style={{ fontFamily: f.condensed, fontSize: '0.65rem', letterSpacing: '0.2em', color: c.burgundy, marginBottom: '1rem', textTransform: 'uppercase' }}>— {children}</p>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <label style={{ display: 'block', fontFamily: f.condensed, fontSize: '0.7rem', letterSpacing: '0.13em', textTransform: 'uppercase', color: c.stone, marginBottom: '0.35rem' }}>{children}</label>;
}

function Field({ value, onChange, placeholder, type = 'text' }: { value: string | number; onChange: (v: string) => void; placeholder?: string; type?: string }) {
  return (
    <input
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      style={{ width: '100%', padding: '0.65rem 0.9rem', border: `1px solid ${c.border}`, background: '#fff', fontFamily: f.barlow, fontSize: '0.875rem', color: c.ink, outline: 'none' }}
      onFocus={e => (e.target.style.borderColor = c.burgundy)}
      onBlur={e => (e.target.style.borderColor = c.border)}
    />
  );
}

function Select({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      style={{ width: '100%', padding: '0.65rem 0.9rem', border: `1px solid ${c.border}`, background: '#fff', fontFamily: f.barlow, fontSize: '0.875rem', color: c.ink, outline: 'none', cursor: 'pointer' }}
    >
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}

function TextArea({ value, onChange, rows = 3 }: { value: string; onChange: (v: string) => void; rows?: number }) {
  return (
    <textarea
      value={value}
      onChange={e => onChange(e.target.value)}
      rows={rows}
      style={{ width: '100%', padding: '0.65rem 0.9rem', border: `1px solid ${c.border}`, background: '#fff', fontFamily: f.barlow, fontSize: '0.875rem', color: c.ink, outline: 'none', resize: 'vertical' }}
      onFocus={e => (e.target.style.borderColor = c.burgundy)}
      onBlur={e => (e.target.style.borderColor = c.border)}
    />
  );
}

function UploadButton({ onUpload }: { onUpload: (file: File) => Promise<void> }) {
  const [uploading, setUploading] = useState(false);
  const [fileName, setFileName] = useState('');
  const id = 'venue-file-upload';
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

function VenuePreview({ venue }: { venue: Venue }) {
  return (
    <div style={{ position: 'sticky', top: '2rem' }}>
      <p style={{ fontFamily: f.condensed, fontSize: '0.65rem', letterSpacing: '0.2em', color: c.burgundy, marginBottom: '1.25rem', textTransform: 'uppercase' }}>— Podgląd karty lokalu</p>

      <div style={{ background: '#fff', border: `1px solid ${c.border}`, overflow: 'hidden' }}>
        {/* Image */}
        <div style={{ height: 210, background: '#E8E4E0', position: 'relative', overflow: 'hidden' }}>
          {venue.image ? (
            <img src={venue.image} alt={venue.imageAlt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '0.5rem' }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={c.stone} strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="0"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
              <span style={{ fontFamily: f.condensed, fontSize: '0.68rem', letterSpacing: '0.12em', color: c.stone, textTransform: 'uppercase' }}>Brak zdjęcia</span>
            </div>
          )}
          {venue.isNew && (
            <div style={{ position: 'absolute', top: '0.75rem', left: '0.75rem', background: c.burgundy, color: '#FAF8F4', fontFamily: f.condensed, fontSize: '0.58rem', letterSpacing: '0.16em', textTransform: 'uppercase', padding: '0.22rem 0.55rem' }}>
              Nowe
            </div>
          )}
          {venue.isPremium && (
            <div style={{ position: 'absolute', top: venue.isNew ? '2.3rem' : '0.75rem', left: '0.75rem', background: c.ink, color: '#FAF8F4', fontFamily: f.condensed, fontSize: '0.58rem', letterSpacing: '0.16em', textTransform: 'uppercase', padding: '0.22rem 0.55rem' }}>
              Premium
            </div>
          )}
        </div>

        {/* Content */}
        <div style={{ padding: '1.1rem 1.25rem 1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.55rem' }}>
            <span style={{ fontFamily: f.condensed, fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: c.stone }}>
              {venue.cuisine || 'Kuchnia'}
            </span>
            <span style={{ fontFamily: f.condensed, fontSize: '0.75rem', color: c.ink, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              ⭐ {venue.rating}
            </span>
          </div>
          <h3 style={{ fontFamily: f.playfair, fontSize: '1.15rem', fontWeight: 400, color: venue.name ? c.ink : c.stone, marginBottom: '0.5rem', lineHeight: 1.3 }}>
            {venue.name || 'Nazwa lokalu'}
          </h3>
          <p style={{ fontFamily: f.barlow, fontSize: '0.82rem', color: c.stone, lineHeight: 1.55, marginBottom: '0.9rem', minHeight: '2.5rem' }}>
            {venue.shortDescription || 'Krótki opis lokalu pojawi się tutaj...'}
          </p>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.75rem', borderTop: `1px solid ${c.border}` }}>
            <span style={{ fontFamily: f.condensed, fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: c.stone }}>
              {venue.district}
            </span>
            <span style={{ fontFamily: f.condensed, fontSize: '0.8rem', color: c.ink, letterSpacing: '0.05em' }}>
              {venue.priceRange}
            </span>
          </div>
        </div>
      </div>

      {/* Address info */}
      {venue.address && (
        <div style={{ marginTop: '1rem', padding: '0.75rem 1rem', background: '#fff', border: `1px solid ${c.border}` }}>
          <p style={{ fontFamily: f.condensed, fontSize: '0.62rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: c.stone, marginBottom: '0.3rem' }}>Adres</p>
          <p style={{ fontFamily: f.barlow, fontSize: '0.82rem', color: c.ink }}>{venue.address}</p>
          {venue.openHours && <p style={{ fontFamily: f.barlow, fontSize: '0.8rem', color: c.stone, marginTop: '0.25rem' }}>{venue.openHours}</p>}
        </div>
      )}

      {/* Tags */}
      {(venue.tags as string[]).length > 0 && (
        <div style={{ marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
          {(venue.tags as string[]).map(tag => (
            <span key={tag} style={{ padding: '0.2rem 0.55rem', fontFamily: f.condensed, fontSize: '0.62rem', letterSpacing: '0.1em', textTransform: 'uppercase', background: '#fff', border: `1px solid ${c.border}`, color: c.stone }}>
              {tag}
            </span>
          ))}
        </div>
      )}

      <p style={{ fontFamily: f.condensed, fontSize: '0.6rem', letterSpacing: '0.1em', color: c.stone, marginTop: '1rem', textTransform: 'uppercase', opacity: 0.6 }}>
        Podgląd aktualizuje się na bieżąco
      </p>
    </div>
  );
}

export function VenueFormPage({ initialVenue }: { initialVenue?: Venue | null }) {
  const isEdit = Boolean(initialVenue?.id);
  const [form, setForm] = useState<Venue>(initialVenue ? { ...initialVenue } : { ...EMPTY_VENUE });
  const [tagsInput, setTagsInput] = useState((initialVenue?.tags ?? []).join(', '));
  const [saving, setSaving] = useState(false);
  const { showToast, ToastComponent } = useToast();

  const up = (k: keyof Venue, v: unknown) => setForm(p => ({ ...p, [k]: v }));

  const uploadImage = async (file: File): Promise<string> => {
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch('/api/cms/upload', { method: 'POST', body: fd });
    const data = await res.json() as { url: string };
    return data.url;
  };

  const handleSave = async () => {
    if (!form.name.trim()) { showToast('Nazwa lokalu jest wymagana', 'error'); return; }
    setSaving(true);
    try {
      let res;
      if (isEdit) {
        res = await fetch(`/api/cms/venues/${form.id}`, {
          method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form),
        });
      } else {
        res = await fetch('/api/cms/venues', {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form),
        });
      }
      if (res.ok) {
        showToast(isEdit ? 'Lokal zaktualizowany' : 'Lokal dodany');
        setTimeout(() => { window.location.href = '/admin/venues'; }, 700);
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
    <AdminLayout currentPath="/admin/venues" title={isEdit ? `Edytuj: ${form.name || 'Lokal'}` : 'Nowy lokal'}>
      {ToastComponent}

      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', fontFamily: f.condensed, fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: c.stone }}>
        <a href="/admin/venues" style={{ color: c.stone, textDecoration: 'none' }}>Lokale</a>
        <span>/</span>
        <span style={{ color: c.ink }}>{isEdit ? 'Edytuj' : 'Nowy lokal'}</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2.5rem', alignItems: 'start' }}>
        {/* ── LEFT: FORM ── */}
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.1rem', background: '#fff', border: `1px solid ${c.border}`, padding: '2rem' }}>

            {/* Podstawowe */}
            <div style={{ gridColumn: '1 / -1' }}>
              <p style={{ fontFamily: f.condensed, fontSize: '0.65rem', letterSpacing: '0.2em', color: c.burgundy, marginBottom: '1rem', textTransform: 'uppercase' }}>— Podstawowe</p>
            </div>

            <div style={{ gridColumn: '1 / -1' }}>
              <Label>Nazwa lokalu *</Label>
              <Field value={form.name} onChange={v => { up('name', v); up('slug', v.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')); }} placeholder="np. Trattoria Novella" />
            </div>
            <div>
              <Label>Slug (URL)</Label>
              <Field value={form.slug} onChange={v => up('slug', v)} placeholder="trattoria-novella" />
            </div>
            <div>
              <Label>Krótki opis *</Label>
              <Field value={form.shortDescription} onChange={v => up('shortDescription', v)} placeholder="Jedno zdanie o lokalu..." />
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <Label>Pełny opis</Label>
              <TextArea value={form.description} onChange={v => up('description', v)} rows={4} />
            </div>

            <SectionLabel>Klasyfikacja</SectionLabel>

            <div>
              <Label>Dzielnica</Label>
              <Select value={form.district} onChange={v => up('district', v)} options={DISTRICTS} />
            </div>
            <div>
              <Label>Kuchnia</Label>
              <Select value={form.cuisine} onChange={v => up('cuisine', v)} options={CUISINES} />
            </div>
            <div>
              <Label>Zakres cen</Label>
              <Select value={form.priceRange} onChange={v => up('priceRange', v)} options={PRICES} />
            </div>
            <div>
              <Label>Ocena (0–5)</Label>
              <Field type="number" value={form.rating} onChange={v => up('rating', parseFloat(v))} />
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <Label>Status</Label>
              <div style={{ display: 'flex', gap: '2rem', paddingTop: '0.4rem' }}>
                <label style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', fontFamily: f.barlow, fontSize: '0.875rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={form.isPremium} onChange={e => up('isPremium', e.target.checked)} style={{ accentColor: c.burgundy, width: 15, height: 15 }} />
                  Premium
                </label>
                <label style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', fontFamily: f.barlow, fontSize: '0.875rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={form.isNew} onChange={e => up('isNew', e.target.checked)} style={{ accentColor: c.burgundy, width: 15, height: 15 }} />
                  Nowy lokal
                </label>
              </div>
            </div>

            <SectionLabel>Lokalizacja &amp; kontakt</SectionLabel>

            <div style={{ gridColumn: '1 / -1' }}>
              <Label>Adres</Label>
              <Field value={form.address} onChange={v => up('address', v)} placeholder="ul. Szeroka 1, Kazimierz" />
            </div>
            <div>
              <Label>Szerokość geogr. (lat)</Label>
              <Field type="number" value={form.lat} onChange={v => up('lat', parseFloat(v))} />
            </div>
            <div>
              <Label>Długość geogr. (lng)</Label>
              <Field type="number" value={form.lng} onChange={v => up('lng', parseFloat(v))} />
            </div>
            <div>
              <Label>Godziny otwarcia</Label>
              <Field value={form.openHours} onChange={v => up('openHours', v)} placeholder="Pon–Nd 12:00–22:00" />
            </div>
            <div>
              <Label>Telefon</Label>
              <Field value={form.phone ?? ''} onChange={v => up('phone', v)} placeholder="+48 123 456 789" />
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <Label>Strona WWW</Label>
              <Field value={form.website ?? ''} onChange={v => up('website', v)} placeholder="https://..." />
            </div>

            <SectionLabel>Tagi &amp; weekend</SectionLabel>

            <div style={{ gridColumn: '1 / -1' }}>
              <Label>Tagi (przecinkami)</Label>
              <Field
                value={tagsInput}
                onChange={v => { setTagsInput(v); up('tags', v.split(',').map(t => t.trim()).filter(Boolean)); }}
                placeholder="Michelin, Wino, Elegancja"
              />
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <Label>Kategorie weekend</Label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', paddingTop: '0.25rem' }}>
                {WEEKEND_CATS.map(cat => {
                  const active = (form.weekendCategories as string[]).includes(cat);
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        const cats = form.weekendCategories as string[];
                        up('weekendCategories', active ? cats.filter(x => x !== cat) : [...cats, cat]);
                      }}
                      style={{
                        padding: '0.28rem 0.65rem', fontFamily: f.condensed, fontSize: '0.7rem',
                        letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer',
                        background: active ? c.ink : '#fff', color: active ? '#FAF8F4' : c.stone,
                        border: `1px solid ${active ? c.ink : c.border}`,
                      }}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <SectionLabel>Zdjęcie</SectionLabel>

            <div>
              <Label>Tekst alternatywny (alt)</Label>
              <Field value={form.imageAlt} onChange={v => up('imageAlt', v)} placeholder="Wnętrze restauracji..." />
            </div>
            <div>
              <Label>Upload zdjęcia</Label>
              <UploadButton onUpload={async file => { const url = await uploadImage(file); up('image', url); }} />
            </div>
            {form.image && (
              <div style={{ gridColumn: '1 / -1' }}>
                <img src={form.image} alt={form.imageAlt} style={{ width: '100%', height: 180, objectFit: 'cover', border: `1px solid ${c.border}` }} />
                <button
                  onClick={() => up('image', '')}
                  style={{ marginTop: '0.5rem', padding: '0.3rem 0.75rem', border: `1px solid rgba(139,32,50,0.3)`, background: '#fff', color: c.burgundy, fontFamily: f.condensed, fontSize: '0.68rem', letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer' }}
                >
                  Usuń zdjęcie
                </button>
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '1.5rem' }}>
            <a
              href="/admin/venues"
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
              {saving ? 'Zapisywanie...' : (isEdit ? 'Zapisz zmiany' : 'Dodaj lokal')}
            </button>
          </div>
        </div>

        {/* ── RIGHT: PREVIEW ── */}
        <VenuePreview venue={form} />
      </div>
    </AdminLayout>
  );
}
