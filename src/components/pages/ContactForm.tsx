'use client';
import { useState } from 'react';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [values, setValues] = useState({
    name: '', email: '', restaurant: '', message: '', package: 'premium',
  });

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!values.name.trim()) errs.name = 'Imię i nazwisko jest wymagane';
    if (!values.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errs.email = 'Podaj prawidłowy adres e-mail';
    if (!values.restaurant.trim()) errs.restaurant = 'Nazwa restauracji jest wymagana';
    if (!values.message.trim() || values.message.length < 20) errs.message = 'Wiadomość musi zawierać co najmniej 20 znaków';
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    const formData = new FormData();
    formData.append('form-name', 'wspolpraca');
    Object.entries(values).forEach(([k, v]) => formData.append(k, v));

    try {
      await fetch('/', { method: 'POST', body: formData });
      setSubmitted(true);
    } catch {
      setErrors({ submit: 'Wystąpił błąd. Spróbuj ponownie lub napisz bezpośrednio na kontakt@krakowskagastronomia.pl' });
    }
  };

  const inputStyle = (hasError: boolean) => ({
    width: '100%',
    padding: '0.875rem 1rem',
    background: '#FFFFFF',
    border: `1px solid ${hasError ? '#C4784A' : 'rgba(26,22,20,0.15)'}`,
    color: '#1A1614',
    fontSize: '0.875rem',
    fontFamily: "'Barlow', system-ui, sans-serif",
    outline: 'none',
    transition: 'border-color 0.2s',
    boxSizing: 'border-box' as const,
  });

  const labelStyle = {
    display: 'block',
    color: '#6B6560',
    fontSize: '0.6rem',
    letterSpacing: '0.15em',
    textTransform: 'uppercase' as const,
    marginBottom: '0.5rem',
    fontFamily: "'Barlow Condensed', system-ui, sans-serif",
  };

  if (submitted) {
    return (
      <div style={{ textAlign: 'center', padding: '5rem 2rem' }}>
        <div style={{ width: '4rem', height: '4rem', background: 'rgba(196,120,74,0.12)', border: '1px solid rgba(196,120,74,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem', fontSize: '1.5rem', color: '#C4784A', borderRadius: '50%' }}>✓</div>
        <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '2rem', fontWeight: 400, color: '#1A1614', marginBottom: '1rem' }}>Dziękujemy za wiadomość!</h3>
        <p style={{ color: '#6B6560', fontSize: '0.9rem', fontFamily: "'Barlow', system-ui, sans-serif", lineHeight: 1.7 }}>
          Odpowiemy w ciągu 48 godzin roboczych. Sprawdź też folder spam — czasem tam lądujemy.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      name="wspolpraca"
      method="POST"
      style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
    >
      <input type="hidden" name="form-name" value="wspolpraca" />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div>
          <label style={labelStyle}>Imię i nazwisko *</label>
          <input type="text" name="name" value={values.name} onChange={e => setValues(v => ({ ...v, name: e.target.value }))} style={inputStyle(!!errors.name)} onFocus={e => (e.target.style.borderColor = '#C4784A')} onBlur={e => (e.target.style.borderColor = errors.name ? '#C4784A' : 'rgba(26,22,20,0.15)')} />
          {errors.name && <p style={{ color: '#C4784A', fontSize: '0.75rem', marginTop: '0.375rem', fontFamily: "'Barlow', system-ui, sans-serif" }}>{errors.name}</p>}
        </div>
        <div>
          <label style={labelStyle}>Adres e-mail *</label>
          <input type="email" name="email" value={values.email} onChange={e => setValues(v => ({ ...v, email: e.target.value }))} style={inputStyle(!!errors.email)} onFocus={e => (e.target.style.borderColor = '#C4784A')} onBlur={e => (e.target.style.borderColor = errors.email ? '#C4784A' : 'rgba(26,22,20,0.15)')} />
          {errors.email && <p style={{ color: '#C4784A', fontSize: '0.75rem', marginTop: '0.375rem', fontFamily: "'Barlow', system-ui, sans-serif" }}>{errors.email}</p>}
        </div>
      </div>

      <div>
        <label style={labelStyle}>Nazwa restauracji *</label>
        <input type="text" name="restaurant" value={values.restaurant} onChange={e => setValues(v => ({ ...v, restaurant: e.target.value }))} style={inputStyle(!!errors.restaurant)} onFocus={e => (e.target.style.borderColor = '#C4784A')} onBlur={e => (e.target.style.borderColor = errors.restaurant ? '#C4784A' : 'rgba(26,22,20,0.15)')} />
        {errors.restaurant && <p style={{ color: '#C4784A', fontSize: '0.75rem', marginTop: '0.375rem', fontFamily: "'Barlow', system-ui, sans-serif" }}>{errors.restaurant}</p>}
      </div>

      <div>
        <label style={labelStyle}>Pakiet, którym jesteś zainteresowany</label>
        <select name="package" value={values.package} onChange={e => setValues(v => ({ ...v, package: e.target.value }))} style={{ ...inputStyle(false), appearance: 'none' as const }}>
          <option value="basic">Podstawowy — od 299 zł/mies.</option>
          <option value="premium">Premium — od 699 zł/mies.</option>
          <option value="partner">Partner — wycena indywidualna</option>
          <option value="other">Inne / chcę porozmawiać</option>
        </select>
      </div>

      <div>
        <label style={labelStyle}>Wiadomość *</label>
        <textarea
          name="message"
          rows={5}
          value={values.message}
          onChange={e => setValues(v => ({ ...v, message: e.target.value }))}
          placeholder="Opowiedz nam o swoim lokalu i oczekiwaniach..."
          style={{ ...inputStyle(!!errors.message), resize: 'vertical', minHeight: '120px' }}
          onFocus={e => (e.target.style.borderColor = '#C4784A')}
          onBlur={e => (e.target.style.borderColor = errors.message ? '#C4784A' : 'rgba(26,22,20,0.15)')}
        />
        {errors.message && <p style={{ color: '#C4784A', fontSize: '0.75rem', marginTop: '0.375rem', fontFamily: "'Barlow', system-ui, sans-serif" }}>{errors.message}</p>}
      </div>

      {errors.submit && <p style={{ color: '#C4784A', fontSize: '0.875rem', fontFamily: "'Barlow', system-ui, sans-serif" }}>{errors.submit}</p>}

      <button
        type="submit"
        style={{ padding: '1rem 2rem', background: '#C4784A', color: '#FFFFFF', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', border: 'none', cursor: 'pointer', fontFamily: "'Barlow Condensed', system-ui, sans-serif", fontWeight: 500, transition: 'background 0.2s', alignSelf: 'flex-start' }}
        onMouseEnter={e => ((e.target as HTMLElement).style.background = '#ac6436')}
        onMouseLeave={e => ((e.target as HTMLElement).style.background = '#C4784A')}
      >
        Wyślij wiadomość →
      </button>
    </form>
  );
}
