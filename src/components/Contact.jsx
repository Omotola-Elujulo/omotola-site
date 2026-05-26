import { useState } from 'react';
import Section from './Section';

function Pill({ href, primary, children }) {
  const [h, setH] = useState(false);
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noreferrer"
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 7,
        padding: '11px 24px', fontSize: 13, fontWeight: 500,
        textDecoration: 'none', borderRadius: 100,
        border: '1px solid var(--ink)',
        background: primary ? (h ? '#333' : 'var(--ink)') : (h ? 'var(--ink)' : 'transparent'),
        color: primary ? 'white' : (h ? 'white' : 'var(--ink)'),
        transition: 'all 0.18s',
        transform: h ? 'translateY(-1px)' : 'none',
      }}
    >
      {children}
    </a>
  );
}

export default function Contact() {
  return (
    <Section id="contact" label="Get in touch" title="Let's talk">
      <p style={{ fontSize: 16, fontWeight: 400, color: 'var(--muted)', lineHeight: 1.8, maxWidth: 460, marginBottom: 36 }}>
        Open to conversations about engineering, AI, research, speaking, or mentorship. My inbox is always open.
      </p>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <Pill href="mailto:elujuloomotola@gmail.com" primary>elujuloomotola@gmail.com</Pill>
        <Pill href="https://www.linkedin.com/in/omotola-elujulo/">LinkedIn</Pill>
      </div>
      <footer style={{ marginTop: 80, paddingTop: 32, borderTop: '1px solid var(--border)', fontSize: 12, color: 'var(--faint)' }}>
        Omotola Elujulo &middot; 2026
      </footer>
    </Section>
  );
}
