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
  burgundy: '#8B2032',
  border: 'rgba(26,22,20,0.12)',
  stone: '#6B6560',
  bg: '#FAF8F4',
};

const GRADIENTS = [
  { label: 'Ciemno-winny', value: 'linear-gradient(135deg, #2C1810 0%, #1A0F0A 100%)' },
  { label: 'Ciemno-brązowy', value: 'linear-gradient(135deg, #1A1614 0%, #0D0B09 100%)' },
  { label: 'Ciemno-czerwony', value: 'linear-gradient(135deg, #3D1A10 0%, #1A0A05 100%)' },
  { label: 'Głęboki granat', value: 'linear-gradient(135deg, #0F1A2E 0%, #070D17 100%)' },
  { label: 'Leśna zieleń', value: 'linear-gradient(135deg, #0D1F12 0%, #060F09 100%)' },
];

const EMPTY_SLIDE = {
  id: '', label: '', title: '', subtitle: '', ctaText: '', ctaHref: '',
  image: '', gradient: GRADIENTS[0].value, isActive: true,
};

interface Slide {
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

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label style={{ display: 'block', fontFamily: f.condensed, fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: c.stone, marginBottom: '0.4rem' }}>
      {children}
    </label>
  );
}

function TextInput({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <input
      type="text"
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      style={{ width: '100%', padding: '0.65rem 0.875rem', border: `1px solid ${c.border}`, background: '#fff', fontFamily: f.barlow, fontSize: '0.9rem', color: c.ink, outline: 'none' }}
      onFocus={e => (e.target.style.borderColor = c.burgundy)}
      onBlur={e => (e.target.style.borderColor = c.border)}
    />
  );
}

function TitleInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <textarea
      value={value}
      onChange={e => onChange(e.target.value)}
      rows={2}
      placeholder={'Tytuł slajdu\n(nowa linia = łamanie w hero)'}
      style={{ width: '100%', padding: '0.65rem 0.875rem', border: `1px solid ${c.border}`, background: '#fff', fontFamily: f.barlow, fontSize: '0.9rem', color: c.ink, outline: 'none', resize: 'vertical' }}
      onFocus={e => (e.target.style.borderColor = c.burgundy)}
      onBlur={e => (e.target.style.borderColor = c.border)}
    />
  );
}

function ImageUploadButton({ slideId, onUpload }: { slideId: string; onUpload: (file: File, id: string) => Promise<void> }) {
  const [uploading, setUploading] = useState(false);
  const [fileName, setFileName] = useState('');
  const inputId = `hero-upload-${slideId}`;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
      <input
        id={inputId}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={async e => {
          const file = e.target.files?.[0];
          if (!file) return;
          setFileName(file.name);
          setUploading(true);
          await onUpload(file, slideId);
          setUploading(false);
        }}
      />
      <label
        htmlFor={inputId}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
          padding: '0.6rem 1.1rem', border: `1px solid ${c.border}`,
          background: '#fff', fontFamily: f.condensed, fontSize: '0.72rem',
          letterSpacing: '0.1em', textTransform: 'uppercase',
          color: uploading ? c.stone : c.ink, cursor: uploading ? 'default' : 'pointer',
        }}
      >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
        {uploading ? 'Wgrywanie...' : 'Wybierz zdjęcie'}
      </label>
      {fileName && !uploading && (
        <span style={{ fontFamily: f.barlow, fontSize: '0.8rem', color: c.stone, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 160 }}>{fileName}</span>
      )}
    </div>
  );
}

function SlideCard({ slide, index, total, onChange, onUpload, onDelete, onMove }: {
  slide: Slide;
  index: number;
  total: number;
  onChange: (updated: Slide) => void;
  onUpload: (file: File, slideId: string) => Promise<void>;
  onDelete: () => void;
  onMove: (dir: -1 | 1) => void;
}) {
  const update = (key: keyof Slide, value: unknown) => onChange({ ...slide, [key]: value });
  const previewBg = slide.image ? `url("${slide.image}") center/cover` : slide.gradient;

  return (
    <div style={{ background: '#fff', border: `1px solid ${c.border}`, marginBottom: '1.25rem' }}>
      {/* Header bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem 1.5rem', borderBottom: `1px solid ${c.border}` }}>
        <div style={{ width: 32, height: 32, background: c.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: f.condensed, fontSize: '0.8rem', color: '#FAF8F4', flexShrink: 0 }}>
          {index + 1}
        </div>
        <span style={{ fontFamily: f.playfair, fontSize: '1rem', fontWeight: 400, color: c.ink, flex: 1 }}>
          {slide.title ? slide.title.split('\n')[0] : `Slajd ${index + 1}`}
          {!slide.isActive && <span style={{ fontSize: '0.75rem', color: c.stone, fontFamily: f.barlow, marginLeft: '0.5rem' }}>(ukryty)</span>}
        </span>

        {/* Reorder */}
        <div style={{ display: 'flex', gap: '0.25rem' }}>
          <button
            onClick={() => onMove(-1)}
            disabled={index === 0}
            title="Przesuń wyżej"
            style={{ padding: '0.3rem 0.5rem', border: `1px solid ${c.border}`, background: '#fff', cursor: index === 0 ? 'default' : 'pointer', color: index === 0 ? c.border : c.stone, fontFamily: f.condensed, fontSize: '0.75rem' }}
          >↑</button>
          <button
            onClick={() => onMove(1)}
            disabled={index === total - 1}
            title="Przesuń niżej"
            style={{ padding: '0.3rem 0.5rem', border: `1px solid ${c.border}`, background: '#fff', cursor: index === total - 1 ? 'default' : 'pointer', color: index === total - 1 ? c.border : c.stone, fontFamily: f.condensed, fontSize: '0.75rem' }}
          >↓</button>
        </div>

        {/* Active toggle */}
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontFamily: f.barlow, fontSize: '0.875rem', color: c.stone }}>
          <input type="checkbox" checked={slide.isActive} onChange={e => update('isActive', e.target.checked)} style={{ accentColor: c.burgundy }} />
          Aktywny
        </label>

        {/* Delete */}
        <button
          onClick={onDelete}
          title="Usuń slajd"
          style={{ padding: '0.3rem 0.6rem', border: `1px solid rgba(139,32,50,0.3)`, background: '#fff', color: c.burgundy, fontFamily: f.condensed, fontSize: '0.68rem', letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer' }}
        >
          Usuń
        </button>
      </div>

      {/* Fields */}
      <div style={{ padding: '1.5rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.1rem' }}>
        <div>
          <FieldLabel>Label (np. AKTUALNOŚCI)</FieldLabel>
          <TextInput value={slide.label} onChange={v => update('label', v)} placeholder="AKTUALNOŚCI" />
        </div>
        <div>
          <FieldLabel>Tekst przycisku CTA</FieldLabel>
          <TextInput value={slide.ctaText} onChange={v => update('ctaText', v)} placeholder="Zobacz więcej" />
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <FieldLabel>Nagłówek slajdu (Enter = łamanie linii w hero)</FieldLabel>
          <TitleInput value={slide.title} onChange={v => update('title', v)} />
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <FieldLabel>Podtytuł / opis</FieldLabel>
          <TextInput value={slide.subtitle} onChange={v => update('subtitle', v)} placeholder="Krótki opis..." />
        </div>
        <div>
          <FieldLabel>Link CTA</FieldLabel>
          <TextInput value={slide.ctaHref} onChange={v => update('ctaHref', v)} placeholder="/nowe-lokale" />
        </div>
        <div>
          <FieldLabel>Tło — gradient (gdy brak zdjęcia)</FieldLabel>
          <select
            value={slide.gradient}
            onChange={e => update('gradient', e.target.value)}
            style={{ width: '100%', padding: '0.65rem 0.875rem', border: `1px solid ${c.border}`, background: '#fff', fontFamily: f.barlow, fontSize: '0.9rem', color: c.ink, outline: 'none' }}
          >
            {GRADIENTS.map(g => <option key={g.value} value={g.value}>{g.label}</option>)}
          </select>
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <FieldLabel>Zdjęcie tła (zastępuje gradient)</FieldLabel>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <ImageUploadButton slideId={slide.id} onUpload={onUpload} />
            {slide.image && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <img src={slide.image} alt="" style={{ width: 80, height: 45, objectFit: 'cover', border: `1px solid ${c.border}` }} />
                <button
                  onClick={() => update('image', '')}
                  style={{ padding: '0.25rem 0.6rem', border: `1px solid ${c.border}`, background: '#fff', fontFamily: f.condensed, fontSize: '0.65rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: c.stone, cursor: 'pointer' }}
                >
                  Usuń
                </button>
              </div>
            )}
            {!slide.image && (
              <span style={{ fontFamily: f.barlow, fontSize: '0.8rem', color: c.stone }}>Aktywny: gradient</span>
            )}
          </div>
        </div>
      </div>

      {/* Preview */}
      <div style={{ margin: '0 1.5rem 1.5rem', height: 110, background: previewBg, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.2) 60%)' }} />
        <div style={{ position: 'relative', zIndex: 1, padding: '1.1rem 1.25rem', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
          <div style={{ fontFamily: f.condensed, fontSize: '0.58rem', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.65)', textTransform: 'uppercase', marginBottom: '0.3rem' }}>{slide.label || 'LABEL'}</div>
          <div style={{ fontFamily: f.playfair, fontSize: '1.1rem', color: '#fff', lineHeight: 1.1, whiteSpace: 'pre-line' }}>{slide.title || 'Tytuł slajdu'}</div>
          {slide.subtitle && <div style={{ fontFamily: f.barlow, fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', marginTop: '0.3rem' }}>{slide.subtitle}</div>}
        </div>
        <div style={{ position: 'absolute', bottom: '0.75rem', right: '1rem', zIndex: 1, fontFamily: f.condensed, fontSize: '0.6rem', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>PODGLĄD</div>
      </div>
    </div>
  );
}

export function HeroEditorSection() {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [saving, setSaving] = useState(false);
  const { showToast, ToastComponent } = useToast();

  useEffect(() => {
    fetch('/api/cms/hero').then(r => r.json()).then(setSlides).catch(() => {});
  }, []);

  const updateSlide = (index: number, updated: Slide) =>
    setSlides(prev => prev.map((s, i) => i === index ? updated : s));

  const addSlide = () => {
    const id = Date.now().toString(36);
    setSlides(prev => [...prev, { ...EMPTY_SLIDE, id }]);
  };

  const deleteSlide = (index: number) =>
    setSlides(prev => prev.filter((_, i) => i !== index));

  const moveSlide = (index: number, dir: -1 | 1) => {
    setSlides(prev => {
      const next = [...prev];
      const target = index + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const uploadImage = async (file: File, slideId: string) => {
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await fetch('/api/cms/upload', { method: 'POST', body: formData });
      const data = await res.json() as { url: string };
      setSlides(prev => prev.map(s => s.id === slideId ? { ...s, image: data.url } : s));
    } catch {
      showToast('Błąd uploadu zdjęcia', 'error');
    }
  };

  const save = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/cms/hero', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(slides),
      });
      if (res.ok) showToast('Hero Slider zapisany pomyślnie');
      else showToast('Błąd zapisu slidera', 'error');
    } catch {
      showToast('Błąd połączenia', 'error');
    } finally {
      setSaving(false);
    }
  };

  const activeCount = slides.filter(s => s.isActive).length;

  return (
    <div style={{ marginBottom: '2.5rem' }}>
      {ToastComponent}
      <div style={{ borderTop: `1px solid ${c.border}`, paddingTop: '1.5rem', marginBottom: '1.25rem' }}>
        <p style={{ fontFamily: f.condensed, fontSize: '0.65rem', letterSpacing: '0.22em', color: c.burgundy, textTransform: 'uppercase' }}>— GŁÓWNY BANER (HERO SLIDER)</p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', gap: '1rem', flexWrap: 'wrap' }}>
        <div>
          <p style={{ fontFamily: f.barlow, fontSize: '0.9rem', color: c.stone }}>
            Slajdy wyświetlają się na samej górze strony głównej. Tylko <strong>aktywne</strong> slajdy są widoczne.
          </p>
          <p style={{ fontFamily: f.condensed, fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: activeCount > 0 ? c.burgundy : c.stone, marginTop: '0.3rem' }}>
            {activeCount} z {slides.length} slajdów aktywnych
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', flexShrink: 0 }}>
          <button
            type="button"
            onClick={addSlide}
            style={{ padding: '0.65rem 1.25rem', border: `1px solid ${c.border}`, background: '#fff', fontFamily: f.condensed, fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer', color: c.ink }}
          >
            + Dodaj slajd
          </button>
          <button
            type="button"
            onClick={save}
            disabled={saving}
            style={{ padding: '0.65rem 1.75rem', background: saving ? '#999' : c.burgundy, color: '#FAF8F4', border: 'none', fontFamily: f.condensed, fontSize: '0.78rem', letterSpacing: '0.15em', textTransform: 'uppercase', cursor: saving ? 'not-allowed' : 'pointer' }}
          >
            {saving ? 'Zapisuję...' : 'Zapisz slider'}
          </button>
        </div>
      </div>

      {slides.length === 0 && (
        <div style={{ padding: '3rem', textAlign: 'center', background: '#fff', border: `1px solid ${c.border}`, fontFamily: f.barlow, color: c.stone, marginBottom: '1.5rem' }}>
          Brak slajdów. Kliknij „+ Dodaj slajd" żeby dodać pierwszy.
        </div>
      )}

      {slides.map((slide, i) => (
        <SlideCard
          key={slide.id}
          slide={slide}
          index={i}
          total={slides.length}
          onChange={updated => updateSlide(i, updated)}
          onUpload={uploadImage}
          onDelete={() => deleteSlide(i)}
          onMove={dir => moveSlide(i, dir)}
        />
      ))}
    </div>
  );
}

export function HeroEditor() {
  return (
    <AdminLayout currentPath="/admin/hero" title="Hero Slider">
      <div style={{ maxWidth: 820 }}>
        <HeroEditorSection />
      </div>
    </AdminLayout>
  );
}
