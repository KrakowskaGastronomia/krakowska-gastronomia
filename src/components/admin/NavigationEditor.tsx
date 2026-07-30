import { useState, useEffect } from 'react';
import { AdminLayout } from './AdminLayout';
import { useToast } from './Toast';

const f = { playfair: "'Playfair Display', Georgia, serif", barlow: "'Barlow', system-ui, sans-serif", condensed: "'Barlow Condensed', system-ui, sans-serif" };
const c = { ink: '#1A1614', burgundy: '#8B2032', border: 'rgba(26,22,20,0.12)', stone: '#6B6560', bg: '#FAF8F4' };

interface NavItem { label: string; href: string; isActive: boolean; }
interface FooterLink { label: string; href: string; }
interface NavData {
  navItems: NavItem[];
  ctaText: string;
  ctaHref: string;
}
interface SettingsData {
  footerText: string;
  footerLinks: FooterLink[];
  instagram: string;
  facebook: string;
  newsletterTitle: string;
  newsletterText: string;
  newsletterButtonText: string;
  copyright: string;
}

const input = { width: '100%', padding: '0.6rem 0.8rem', border: `1px solid ${c.border}`, background: '#fff', fontFamily: f.barlow, fontSize: '0.875rem', color: c.ink, outline: 'none' };
const SH = ({ label }: { label: string }) => (
  <div style={{ borderTop: `1px solid ${c.border}`, paddingTop: '1.5rem', marginTop: '0.5rem', marginBottom: '1rem' }}>
    <p style={{ fontFamily: f.condensed, fontSize: '0.65rem', letterSpacing: '0.22em', color: c.burgundy, textTransform: 'uppercase' }}>— {label}</p>
  </div>
);
const FL = ({ children }: { children: React.ReactNode }) => <label style={{ display: 'block', fontFamily: f.condensed, fontSize: '0.68rem', letterSpacing: '0.13em', textTransform: 'uppercase', color: c.stone, marginBottom: '0.35rem' }}>{children}</label>;

export function NavigationEditor() {
  const [nav, setNav] = useState<NavData>({ navItems: [], ctaText: '', ctaHref: '' });
  const [settings, setSettings] = useState<SettingsData>({ footerText: '', footerLinks: [], instagram: '', facebook: '', newsletterTitle: '', newsletterText: '', newsletterButtonText: '', copyright: '' });
  const [saving, setSaving] = useState(false);
  const { showToast, ToastComponent } = useToast();

  useEffect(() => {
    fetch('/api/cms/pages/nawigacja').then(r => r.json()).then((d: NavData) => setNav(d)).catch(() => {});
    fetch('/api/cms/settings').then(r => r.json()).then((d: SettingsData) => setSettings(d)).catch(() => {});
  }, []);

  const save = async () => {
    setSaving(true);
    try {
      const [r1, r2] = await Promise.all([
        fetch('/api/cms/pages/nawigacja', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(nav) }),
        fetch('/api/cms/settings', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(settings) }),
      ]);
      if (r1.ok && r2.ok) showToast('Zapisano pomyślnie');
      else showToast('Błąd zapisu', 'error');
    } catch { showToast('Błąd połączenia', 'error'); }
    finally { setSaving(false); }
  };

  const updateNavItem = (i: number, k: keyof NavItem, v: unknown) => {
    const items = [...nav.navItems];
    items[i] = { ...items[i], [k]: v };
    setNav(p => ({ ...p, navItems: items }));
  };

  const addNavItem = () => setNav(p => ({ ...p, navItems: [...p.navItems, { label: '', href: '/', isActive: true }] }));
  const removeNavItem = (i: number) => setNav(p => ({ ...p, navItems: p.navItems.filter((_, idx) => idx !== i) }));

  const updateFooterLink = (i: number, k: keyof FooterLink, v: string) => {
    const links = [...settings.footerLinks];
    links[i] = { ...links[i], [k]: v };
    setSettings(p => ({ ...p, footerLinks: links }));
  };

  const addFooterLink = () => setSettings(p => ({ ...p, footerLinks: [...p.footerLinks, { label: '', href: '/' }] }));
  const removeFooterLink = (i: number) => setSettings(p => ({ ...p, footerLinks: p.footerLinks.filter((_, idx) => idx !== i) }));

  const SaveBtn = () => (
    <button onClick={save} disabled={saving} style={{ padding: '0.7rem 2rem', background: saving ? '#999' : c.burgundy, color: '#FAF8F4', border: 'none', fontFamily: f.condensed, fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', cursor: saving ? 'not-allowed' : 'pointer' }}>
      {saving ? 'Zapisuję...' : 'Zapisz zmiany'}
    </button>
  );

  return (
    <AdminLayout currentPath="/admin/nawigacja" title="Nawigacja & Footer">
      {ToastComponent}
      <div style={{ maxWidth: 700 }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}><SaveBtn /></div>

        <SH label="Nawigacja — pozycje menu" />
        {nav.navItems.map((item, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto auto', gap: '0.5rem', alignItems: 'center', marginBottom: '0.5rem' }}>
            <input style={input} value={item.label} onChange={e => updateNavItem(i, 'label', e.target.value)} placeholder="Label" />
            <input style={input} value={item.href} onChange={e => updateNavItem(i, 'href', e.target.value)} placeholder="/strona" />
            <label style={{ display: 'flex', gap: '0.4rem', alignItems: 'center', fontFamily: f.barlow, fontSize: '0.8rem', whiteSpace: 'nowrap' }}>
              <input type="checkbox" checked={item.isActive} onChange={e => updateNavItem(i, 'isActive', e.target.checked)} style={{ accentColor: c.burgundy }} /> Aktywna
            </label>
            <button onClick={() => removeNavItem(i)} style={{ padding: '0.4rem 0.5rem', border: `1px solid rgba(139,32,50,0.3)`, background: '#fff', color: c.burgundy, cursor: 'pointer', fontSize: '1rem' }}>×</button>
          </div>
        ))}
        <button onClick={addNavItem} style={{ marginTop: '0.5rem', padding: '0.4rem 1rem', border: `1px solid ${c.border}`, background: '#fff', fontFamily: f.condensed, fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>+ Dodaj pozycję</button>

        <div style={{ marginTop: '1rem' }}>
          <FL>Tekst przycisku CTA</FL>
          <input style={input} value={nav.ctaText} onChange={e => setNav(p => ({ ...p, ctaText: e.target.value }))} />
        </div>

        <SH label="Footer — kolumna 1 (marka)" />
        <div style={{ marginBottom: '0.875rem' }}>
          <FL>Tekst opisu</FL>
          <textarea rows={3} style={{ ...input, resize: 'vertical' }} value={settings.footerText} onChange={e => setSettings(p => ({ ...p, footerText: e.target.value }))} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.875rem' }}>
          <div><FL>Instagram URL</FL><input style={input} value={settings.instagram} onChange={e => setSettings(p => ({ ...p, instagram: e.target.value }))} /></div>
          <div><FL>Facebook URL</FL><input style={input} value={settings.facebook} onChange={e => setSettings(p => ({ ...p, facebook: e.target.value }))} /></div>
        </div>

        <SH label="Footer — kolumna 2 (linki)" />
        {settings.footerLinks.map((link, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '0.5rem', alignItems: 'center', marginBottom: '0.5rem' }}>
            <input style={input} value={link.label} onChange={e => updateFooterLink(i, 'label', e.target.value)} placeholder="Etykieta" />
            <input style={input} value={link.href} onChange={e => updateFooterLink(i, 'href', e.target.value)} placeholder="/strona" />
            <button onClick={() => removeFooterLink(i)} style={{ padding: '0.4rem 0.5rem', border: `1px solid rgba(139,32,50,0.3)`, background: '#fff', color: c.burgundy, cursor: 'pointer', fontSize: '1rem' }}>×</button>
          </div>
        ))}
        <button onClick={addFooterLink} style={{ marginTop: '0.5rem', padding: '0.4rem 1rem', border: `1px solid ${c.border}`, background: '#fff', fontFamily: f.condensed, fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>+ Dodaj link</button>

        <SH label="Footer — kolumna 3 (newsletter)" />
        <div style={{ display: 'grid', gap: '0.875rem' }}>
          <div><FL>Tytuł newslettera</FL><input style={input} value={settings.newsletterTitle} onChange={e => setSettings(p => ({ ...p, newsletterTitle: e.target.value }))} /></div>
          <div><FL>Tekst newslettera</FL><textarea rows={2} style={{ ...input, resize: 'vertical' }} value={settings.newsletterText} onChange={e => setSettings(p => ({ ...p, newsletterText: e.target.value }))} /></div>
          <div><FL>Tekst przycisku</FL><input style={input} value={settings.newsletterButtonText} onChange={e => setSettings(p => ({ ...p, newsletterButtonText: e.target.value }))} /></div>
        </div>

        <SH label="Stopka" />
        <div><FL>Tekst copyright</FL><input style={input} value={settings.copyright} onChange={e => setSettings(p => ({ ...p, copyright: e.target.value }))} /></div>

        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}><SaveBtn /></div>
      </div>
    </AdminLayout>
  );
}
