import { useState, useEffect, useCallback } from 'react';
import { AdminLayout } from './AdminLayout';
import { useToast } from './Toast';
import { HeroEditorSection } from './HeroEditor';

const f = { playfair: "'Playfair Display', Georgia, serif", barlow: "'Barlow', system-ui, sans-serif", condensed: "'Barlow Condensed', system-ui, sans-serif" };
const c = { ink: '#1A1614', burgundy: '#8B2032', border: 'rgba(26,22,20,0.12)', stone: '#6B6560', bg: '#FAF8F4' };

function SectionHeader({ label }: { label: string }) {
  return (
    <div style={{ borderTop: `1px solid ${c.border}`, paddingTop: '1.5rem', marginBottom: '1rem' }}>
      <p style={{ fontFamily: f.condensed, fontSize: '0.65rem', letterSpacing: '0.22em', color: c.burgundy, textTransform: 'uppercase' }}>— {label}</p>
    </div>
  );
}

function FLabel({ children }: { children: React.ReactNode }) {
  return <label style={{ display: 'block', fontFamily: f.condensed, fontSize: '0.68rem', letterSpacing: '0.13em', textTransform: 'uppercase', color: c.stone, marginBottom: '0.35rem' }}>{children}</label>;
}

function TF({ value, onChange, placeholder, multiline, rows = 3 }: { value: string; onChange: (v: string) => void; placeholder?: string; multiline?: boolean; rows?: number }) {
  const style = { width: '100%', padding: '0.6rem 0.8rem', border: `1px solid ${c.border}`, background: '#fff', fontFamily: f.barlow, fontSize: '0.875rem', color: c.ink, outline: 'none', resize: multiline ? 'vertical' as const : undefined };
  const focus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => (e.target.style.borderColor = c.burgundy);
  const blur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => (e.target.style.borderColor = c.border);
  if (multiline) return <textarea style={style} rows={rows} value={value || ''} onChange={e => onChange(e.target.value)} placeholder={placeholder} onFocus={focus} onBlur={blur} />;
  return <input type="text" style={style} value={value || ''} onChange={e => onChange(e.target.value)} placeholder={placeholder} onFocus={focus} onBlur={blur} />;
}

// Deep set value in nested object using dot-notation path
function deepSet<T>(obj: T, path: string, value: unknown): T {
  const keys = path.split('.');
  const result = structuredClone(obj) as Record<string, unknown>;
  let cur: Record<string, unknown> = result;
  for (let i = 0; i < keys.length - 1; i++) {
    if (!(keys[i] in cur)) cur[keys[i]] = {};
    cur = cur[keys[i]] as Record<string, unknown>;
  }
  cur[keys[keys.length - 1]] = value;
  return result as T;
}

function deepGet(obj: unknown, path: string): string {
  const keys = path.split('.');
  let cur = obj as Record<string, unknown>;
  for (const key of keys) {
    if (cur == null) return '';
    cur = cur[key] as Record<string, unknown>;
  }
  return (cur as unknown as string) || '';
}

interface FieldDef {
  path: string;
  label: string;
  multiline?: boolean;
  rows?: number;
  placeholder?: string;
}

interface SectionDef {
  label: string;
  fields: FieldDef[];
}

const PAGE_SCHEMAS: Record<string, { title: string; adminPath: string; sections: SectionDef[] }> = {
  'strona-glowna': {
    title: 'Strona Główna',
    adminPath: '/admin/strona-glowna',
    sections: [
      {
        label: '1. Sekcja: Nowe Lokale',
        fields: [
          { path: 'sections.noweLocale.kicker', label: 'Etykieta sekcji (np. Otwarcia)' },
          { path: 'sections.noweLocale.title', label: 'Tytuł sekcji' },
          { path: 'sections.noweLocale.cta', label: 'Tekst przycisku (np. Zobacz wszystkie)' },
        ],
      },
      {
        label: '2. Sekcja: Co zjeść w weekend',
        fields: [
          { path: 'sections.weekend.kicker', label: 'Etykieta sekcji (np. Weekend)' },
          { path: 'sections.weekend.title', label: 'Tytuł sekcji' },
          { path: 'sections.weekend.cta', label: 'Tekst przycisku (np. Zobacz wszystkie)' },
        ],
      },
      {
        label: '3. Sekcja: Selekcja Premium',
        fields: [
          { path: 'sections.premium.kicker', label: 'Etykieta sekcji (np. Selekcja Premium)' },
          { path: 'sections.premium.title', label: 'Tytuł sekcji' },
          { path: 'sections.premium.cta', label: 'Tekst przycisku (np. Zobacz wszystkie)' },
        ],
      },
      {
        label: '4. Sekcja: Baner Promocyjny (Rankingi / Smaki Krakowa)',
        fields: [
          { path: 'sections.promocja.kicker', label: 'Etykieta baneru (np. Krakowska Gastronomia)' },
          { path: 'sections.promocja.title', label: 'Tytuł baneru' },
          { path: 'sections.promocja.description', label: 'Opis baneru', multiline: true, rows: 3 },
          { path: 'sections.promocja.cta', label: 'Tekst przycisku' },
          { path: 'sections.promocja.ctaHref', label: 'Link przycisku (np. /rankingi)' },
        ],
      },
      {
        label: '5. Sekcja: Miasto na Talerzu (Główny nagłówek)',
        fields: [
          { path: 'sections.miasto.kicker', label: 'Etykieta główna (np. Miasto na talerzu)' },
          { path: 'sections.miasto.title', label: 'Tytuł główny sekcji' },
        ],
      },
      {
        label: '6. Pod-sekcja: Interaktywna Mapa (Lewa karta)',
        fields: [
          { path: 'sections.mapa.kicker', label: 'Etykieta karty (np. Interaktywna Mapa)' },
          { path: 'sections.mapa.title', label: 'Tytuł karty' },
          { path: 'sections.mapa.subtitle', label: 'Podpis pod mapą' },
          { path: 'sections.mapa.buttonText', label: 'Tekst przycisku' },
        ],
      },
      {
        label: '7. Pod-sekcja: Redakcja Poleca / Artykuły (Prawa karta)',
        fields: [
          { path: 'sections.artykuly.kicker', label: 'Etykieta karty (np. Redakcja poleca)' },
          { path: 'sections.artykuly.title', label: 'Tytuł karty' },
          { path: 'sections.artykuly.buttonText', label: 'Tekst przycisku' },
        ],
      },
      {
        label: '8. Ustawienia SEO (Google i social media)',
        fields: [
          { path: 'seo.title', label: 'Meta Tytuł (SEO)' },
          { path: 'seo.description', label: 'Meta Opis (SEO)', multiline: true, rows: 2 },
        ],
      },
    ],
  },
  'nowe-lokale': {
    title: 'Nowe Lokale',
    adminPath: '/admin/nowe-lokale',
    sections: [
      { label: 'SEO', fields: [{ path: 'seo.title', label: 'Meta tytuł' }, { path: 'seo.description', label: 'Meta opis', multiline: true, rows: 2 }] },
      { label: 'Hero sekcja', fields: [{ path: 'hero.title', label: 'Tytuł' }, { path: 'hero.subtitle', label: 'Podtytuł' }] },
    ],
  },
  'premium': {
    title: 'Premium',
    adminPath: '/admin/premium-page',
    sections: [
      { label: 'SEO', fields: [{ path: 'seo.title', label: 'Meta tytuł' }, { path: 'seo.description', label: 'Meta opis', multiline: true, rows: 2 }] },
      {
        label: 'Hero',
        fields: [
          { path: 'hero.title', label: 'Tytuł' },
          { path: 'hero.subtitle', label: 'Podtytuł' },
          { path: 'hero.stat1Label', label: 'Stat 1 — etykieta' },
          { path: 'hero.stat1Value', label: 'Stat 1 — wartość' },
          { path: 'hero.stat2Label', label: 'Stat 2 — etykieta' },
          { path: 'hero.stat2Value', label: 'Stat 2 — wartość' },
          { path: 'hero.stat3Label', label: 'Stat 3 — etykieta' },
          { path: 'hero.stat3Value', label: 'Stat 3 — wartość' },
        ],
      },
      { label: 'Tekst wprowadzający', fields: [{ path: 'intro', label: 'Opis certyfikatu', multiline: true, rows: 3 }] },
      {
        label: 'CTA sekcja',
        fields: [
          { path: 'ctaTitle', label: 'Tytuł CTA' },
          { path: 'ctaText', label: 'Tekst CTA', multiline: true, rows: 2 },
          { path: 'ctaButton', label: 'Tekst przycisku' },
        ],
      },
    ],
  },
  'weekend': {
    title: 'Weekend',
    adminPath: '/admin/weekend-page',
    sections: [
      { label: 'SEO', fields: [{ path: 'seo.title', label: 'Meta tytuł' }, { path: 'seo.description', label: 'Meta opis', multiline: true, rows: 2 }] },
      { label: 'Hero', fields: [{ path: 'hero.title', label: 'Tytuł' }, { path: 'hero.subtitle', label: 'Podtytuł' }] },
    ],
  },
  'o-nas': {
    title: 'O Nas',
    adminPath: '/admin/o-nas',
    sections: [
      { label: 'SEO', fields: [{ path: 'seo.title', label: 'Meta tytuł' }, { path: 'seo.description', label: 'Meta opis', multiline: true, rows: 2 }] },
      { label: 'Hero', fields: [{ path: 'hero.title', label: 'Tytuł' }, { path: 'hero.subtitle', label: 'Podtytuł' }, { path: 'hero.quote', label: 'Cytat' }] },
      {
        label: 'Statystyki',
        fields: [
          { path: 'stats.0.value', label: 'Stat 1 — wartość' }, { path: 'stats.0.label', label: 'Stat 1 — etykieta' },
          { path: 'stats.1.value', label: 'Stat 2 — wartość' }, { path: 'stats.1.label', label: 'Stat 2 — etykieta' },
          { path: 'stats.2.value', label: 'Stat 3 — wartość' }, { path: 'stats.2.label', label: 'Stat 3 — etykieta' },
          { path: 'stats.3.value', label: 'Stat 4 — wartość' }, { path: 'stats.3.label', label: 'Stat 4 — etykieta' },
        ],
      },
      {
        label: 'Misja',
        fields: [
          { path: 'mission.quote', label: 'Cytat misji' },
          { path: 'mission.paragraph1', label: 'Akapit 1', multiline: true, rows: 3 },
          { path: 'mission.paragraph2', label: 'Akapit 2', multiline: true, rows: 3 },
        ],
      },
      {
        label: 'Zespół — Osoba 1',
        fields: [{ path: 'team.0.name', label: 'Imię i nazwisko' }, { path: 'team.0.role', label: 'Rola' }, { path: 'team.0.bio', label: 'Bio', multiline: true }],
      },
      {
        label: 'Zespół — Osoba 2',
        fields: [{ path: 'team.1.name', label: 'Imię i nazwisko' }, { path: 'team.1.role', label: 'Rola' }, { path: 'team.1.bio', label: 'Bio', multiline: true }],
      },
      {
        label: 'Zespół — Osoba 3',
        fields: [{ path: 'team.2.name', label: 'Imię i nazwisko' }, { path: 'team.2.role', label: 'Rola' }, { path: 'team.2.bio', label: 'Bio', multiline: true }],
      },
      {
        label: 'Zespół — Osoba 4',
        fields: [{ path: 'team.3.name', label: 'Imię i nazwisko' }, { path: 'team.3.role', label: 'Rola' }, { path: 'team.3.bio', label: 'Bio', multiline: true }],
      },
      { label: 'CTA', fields: [{ path: 'cta.title', label: 'Tytuł' }, { path: 'cta.text', label: 'Tekst', multiline: true }, { path: 'cta.button', label: 'Tekst przycisku' }] },
    ],
  },
  'wspolpraca': {
    title: 'Współpraca',
    adminPath: '/admin/wspolpraca',
    sections: [
      { label: 'SEO', fields: [{ path: 'seo.title', label: 'Meta tytuł' }, { path: 'seo.description', label: 'Meta opis', multiline: true, rows: 2 }] },
      { label: 'Hero', fields: [{ path: 'hero.title', label: 'Tytuł' }, { path: 'hero.subtitle', label: 'Podtytuł' }] },
      {
        label: 'Statystyki',
        fields: [
          { path: 'stats.0.value', label: 'Stat 1 — wartość' }, { path: 'stats.0.label', label: 'Stat 1 — etykieta' },
          { path: 'stats.1.value', label: 'Stat 2 — wartość' }, { path: 'stats.1.label', label: 'Stat 2 — etykieta' },
          { path: 'stats.2.value', label: 'Stat 3 — wartość' }, { path: 'stats.2.label', label: 'Stat 3 — etykieta' },
          { path: 'stats.3.value', label: 'Stat 4 — wartość' }, { path: 'stats.3.label', label: 'Stat 4 — etykieta' },
        ],
      },
      {
        label: 'Korzyść 1',
        fields: [{ path: 'benefits.0.emoji', label: 'Emoji' }, { path: 'benefits.0.title', label: 'Tytuł' }, { path: 'benefits.0.text', label: 'Tekst', multiline: true }],
      },
      {
        label: 'Korzyść 2',
        fields: [{ path: 'benefits.1.emoji', label: 'Emoji' }, { path: 'benefits.1.title', label: 'Tytuł' }, { path: 'benefits.1.text', label: 'Tekst', multiline: true }],
      },
      {
        label: 'Korzyść 3',
        fields: [{ path: 'benefits.2.emoji', label: 'Emoji' }, { path: 'benefits.2.title', label: 'Tytuł' }, { path: 'benefits.2.text', label: 'Tekst', multiline: true }],
      },
      {
        label: 'Korzyść 4',
        fields: [{ path: 'benefits.3.emoji', label: 'Emoji' }, { path: 'benefits.3.title', label: 'Tytuł' }, { path: 'benefits.3.text', label: 'Tekst', multiline: true }],
      },
      { label: 'Kontakt', fields: [{ path: 'contact.email', label: 'E-mail' }, { path: 'contact.instagram', label: 'Instagram' }] },
    ],
  },
};

export function PageEditor({ pageKey }: { pageKey: string }) {
  const schema = PAGE_SCHEMAS[pageKey];
  const [data, setData] = useState<Record<string, unknown>>({});
  const [saving, setSaving] = useState(false);
  const { showToast, ToastComponent } = useToast();

  useEffect(() => {
    fetch(`/api/cms/pages/${pageKey}`).then(r => r.json()).then(setData).catch(() => {});
  }, [pageKey]);

  const update = useCallback((path: string, value: string) => {
    setData(prev => deepSet(prev, path, value));
  }, []);

  const save = async () => {
    setSaving(true);
    try {
      const res = await fetch(`/api/cms/pages/${pageKey}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) showToast('Zapisano pomyślnie');
      else showToast('Błąd zapisu', 'error');
    } catch { showToast('Błąd połączenia', 'error'); }
    finally { setSaving(false); }
  };

  if (!schema) return null;

  return (
    <AdminLayout currentPath={schema.adminPath} title={schema.title}>
      {ToastComponent}
      <div style={{ maxWidth: 820 }}>
        {pageKey === 'strona-glowna' && <HeroEditorSection />}

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
          <button
            onClick={save}
            disabled={saving}
            style={{ padding: '0.7rem 2rem', background: saving ? '#999' : c.burgundy, color: '#FAF8F4', border: 'none', fontFamily: f.condensed, fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', cursor: saving ? 'not-allowed' : 'pointer' }}
          >
            {saving ? 'Zapisuję...' : 'Zapisz zmiany'}
          </button>
        </div>

        {schema.sections.map(section => (
          <div key={section.label} style={{ marginBottom: '0.5rem' }}>
            <SectionHeader label={section.label} />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.875rem' }}>
              {section.fields.map(field => (
                <div key={field.path} style={field.multiline ? { gridColumn: '1 / -1' } : {}}>
                  <FLabel>{field.label}</FLabel>
                  <TF
                    value={deepGet(data, field.path)}
                    onChange={v => update(field.path, v)}
                    placeholder={field.placeholder}
                    multiline={field.multiline}
                    rows={field.rows}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}

        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
          <button
            onClick={save}
            disabled={saving}
            style={{ padding: '0.7rem 2rem', background: saving ? '#999' : c.burgundy, color: '#FAF8F4', border: 'none', fontFamily: f.condensed, fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', cursor: saving ? 'not-allowed' : 'pointer' }}
          >
            {saving ? 'Zapisuję...' : 'Zapisz zmiany'}
          </button>
        </div>
      </div>
    </AdminLayout>
  );
}
