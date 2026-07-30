import { useState, useEffect } from 'react';
import { AdminLayout } from './AdminLayout';
import { useToast } from './Toast';

const f = { playfair: "'Playfair Display', Georgia, serif", barlow: "'Barlow', system-ui, sans-serif", condensed: "'Barlow Condensed', system-ui, sans-serif" };
const c = { ink: '#1A1614', burgundy: '#8B2032', border: 'rgba(26,22,20,0.12)', stone: '#6B6560', bg: '#FAF8F4' };

const input = { width: '100%', padding: '0.6rem 0.8rem', border: `1px solid ${c.border}`, background: '#fff', fontFamily: f.barlow, fontSize: '0.875rem', color: c.ink, outline: 'none' };
const FL = ({ children }: { children: React.ReactNode }) => <label style={{ display: 'block', fontFamily: f.condensed, fontSize: '0.68rem', letterSpacing: '0.13em', textTransform: 'uppercase', color: c.stone, marginBottom: '0.35rem' }}>{children}</label>;
const SH = ({ label }: { label: string }) => (
  <div style={{ borderTop: `1px solid ${c.border}`, paddingTop: '1.5rem', marginTop: '0.5rem', marginBottom: '1rem' }}>
    <p style={{ fontFamily: f.condensed, fontSize: '0.65rem', letterSpacing: '0.22em', color: c.burgundy, textTransform: 'uppercase' }}>— {label}</p>
  </div>
);

interface Settings { siteName: string; siteDescription: string; siteUrl: string; }

export function SettingsEditor() {
  const [settings, setSettings] = useState<Settings>({ siteName: '', siteDescription: '', siteUrl: '' });
  const [pwd, setPwd] = useState({ old: '', newPwd: '', confirm: '' });
  const [saving, setSaving] = useState(false);
  const [savingPwd, setSavingPwd] = useState(false);
  const { showToast, ToastComponent } = useToast();

  useEffect(() => {
    fetch('/api/cms/settings').then(r => r.json()).then(setSettings).catch(() => {});
  }, []);

  const saveSettings = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/cms/settings', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(settings) });
      if (res.ok) showToast('Ustawienia zapisane');
      else showToast('Błąd zapisu', 'error');
    } catch { showToast('Błąd połączenia', 'error'); }
    finally { setSaving(false); }
  };

  const changePassword = async () => {
    if (!pwd.old || !pwd.newPwd) return showToast('Wypełnij wszystkie pola hasła', 'error');
    if (pwd.newPwd !== pwd.confirm) return showToast('Hasła nie są zgodne', 'error');
    setSavingPwd(true);
    try {
      const res = await fetch('/api/cms/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...settings, oldPassword: pwd.old, newPassword: pwd.newPwd, confirmPassword: pwd.confirm }),
      });
      const data = await res.json() as { error?: string };
      if (res.ok) { showToast('Hasło zmienione'); setPwd({ old: '', newPwd: '', confirm: '' }); }
      else showToast(data.error || 'Błąd zmiany hasła', 'error');
    } catch { showToast('Błąd połączenia', 'error'); }
    finally { setSavingPwd(false); }
  };

  const up = (k: keyof Settings, v: string) => setSettings(p => ({ ...p, [k]: v }));

  return (
    <AdminLayout currentPath="/admin/ustawienia" title="Ustawienia">
      {ToastComponent}
      <div style={{ maxWidth: 600 }}>
        <SH label="Globalne ustawienia strony" />
        <div style={{ display: 'grid', gap: '1rem' }}>
          <div><FL>Nazwa strony</FL><input style={input} value={settings.siteName} onChange={e => up('siteName', e.target.value)} /></div>
          <div><FL>Domyślny opis (meta)</FL><textarea rows={3} style={{ ...input, resize: 'vertical' }} value={settings.siteDescription} onChange={e => up('siteDescription', e.target.value)} /></div>
          <div><FL>URL strony produkcyjnej</FL><input style={input} value={settings.siteUrl} onChange={e => up('siteUrl', e.target.value)} placeholder="https://krakowskagastronomia.pl" /></div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.25rem' }}>
          <button onClick={saveSettings} disabled={saving} style={{ padding: '0.7rem 2rem', background: saving ? '#999' : c.burgundy, color: '#FAF8F4', border: 'none', fontFamily: f.condensed, fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', cursor: saving ? 'not-allowed' : 'pointer' }}>
            {saving ? 'Zapisuję...' : 'Zapisz ustawienia'}
          </button>
        </div>

        <SH label="Zmiana hasła" />
        <div style={{ display: 'grid', gap: '1rem' }}>
          <div><FL>Aktualne hasło</FL><input type="password" style={input} value={pwd.old} onChange={e => setPwd(p => ({ ...p, old: e.target.value }))} /></div>
          <div><FL>Nowe hasło</FL><input type="password" style={input} value={pwd.newPwd} onChange={e => setPwd(p => ({ ...p, newPwd: e.target.value }))} /></div>
          <div><FL>Potwierdź nowe hasło</FL><input type="password" style={input} value={pwd.confirm} onChange={e => setPwd(p => ({ ...p, confirm: e.target.value }))} /></div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.25rem' }}>
          <button onClick={changePassword} disabled={savingPwd} style={{ padding: '0.7rem 2rem', background: savingPwd ? '#999' : c.ink, color: '#FAF8F4', border: 'none', fontFamily: f.condensed, fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', cursor: savingPwd ? 'not-allowed' : 'pointer' }}>
            {savingPwd ? 'Zmieniam...' : 'Zmień hasło'}
          </button>
        </div>
      </div>
    </AdminLayout>
  );
}
