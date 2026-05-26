import { useState } from 'react';
import photo from '/omotola.jpg';

function Pill({ href, primary, children }) {
  const [h, setH] = useState(false);
  const isExternal = href.startsWith('http') || href.startsWith('mailto');
  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel="noreferrer"
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 7,
        padding: '11px 22px', fontSize: 13, fontWeight: 500,
        textDecoration: 'none', borderRadius: 100,
        border: '1px solid ' + (primary ? 'var(--ink)' : 'var(--border)'),
        background: primary
          ? (h ? '#333' : 'var(--ink)')
          : (h ? 'var(--ink)' : 'transparent'),
        color: primary
          ? 'white'
          : (h ? 'white' : 'var(--muted)'),
        transition: 'all 0.18s',
        transform: h ? 'translateY(-1px)' : 'none',
      }}
    >
      {children}
    </a>
  );
}

export default function Hero() {
  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '120px 24px 80px',
    }}>
      <div style={{
        width: 220, height: 220, borderRadius: '50%', overflow: 'hidden',
        marginBottom: 36, border: '3px solid var(--border)', flexShrink: 0,
      }}>
        <img src={photo} alt="Omotola Elujulo" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
      </div>

      <p style={{ fontSize: 14, color: 'var(--faint)', fontWeight: 400, marginBottom: 14 }}>
        Hi, I'm
      </p>

      <h1 style={{
        fontSize: 'clamp(36px, 6vw, 64px)',
        fontWeight: 700,
        letterSpacing: '-0.03em',
        lineHeight: 0.93,
        marginBottom: 28,
        color: 'var(--ink)',
      }}>
        Omotola<br />Elujulo
      </h1>

      <p style={{
        fontSize: 15, fontWeight: 400, color: 'var(--muted)',
        lineHeight: 1.8, maxWidth: 440, margin: '0 auto 44px',
      }}>
        Software engineer at Microsoft, building OneDrive for Android.
        Passionate about AI, HCI, mobile development, and making tech genuinely accessible.
      </p>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 64 }}>
        <Pill href="mailto:elujuloomotola@gmail.com" primary>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/></svg>
          Say hi
        </Pill>
        <Pill href="https://www.linkedin.com/in/omotola-elujulo/">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
          LinkedIn
        </Pill>
        <Pill href="#experience">See my work</Pill>
      </div>

    </section>
  );
}
