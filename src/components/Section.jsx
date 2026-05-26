import { useEffect, useRef, useState } from 'react';

export default function Section({ id, label, title, children }) {
  const ref = useRef();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect(); }
    }, { threshold: 0.08 });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id={id} ref={ref} style={{
      maxWidth: 760,
      margin: '0 auto',
      padding: '100px 24px',
      borderTop: '1px solid var(--border)',
      opacity: visible ? 1 : 0,
      transform: visible ? 'none' : 'translateY(24px)',
      transition: 'opacity 0.6s ease, transform 0.6s ease',
    }}>
      {label && (
        <p style={{
          fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase',
          color: 'var(--faint)', fontWeight: 600, marginBottom: 12,
        }}>
          {label}
        </p>
      )}
      <h2 style={{
        fontSize: 'clamp(28px, 4vw, 42px)',
        fontWeight: 800,
        letterSpacing: '-0.03em',
        lineHeight: 1.1,
        color: 'var(--ink)',
        marginBottom: 48,
      }}>
        {title}
      </h2>
      {children}
    </section>
  );
}
