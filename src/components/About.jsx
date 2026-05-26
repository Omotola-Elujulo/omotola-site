import { useState } from 'react';
import Section from './Section';

const skills = ['Android', 'Kotlin', 'React', 'TypeScript', 'C#', 'Python', 'Flutter', 'Azure AI', 'NLP', 'HCI', 'Figma'];

function Tag({ label }) {
  const [h, setH] = useState(false);
  return (
    <span
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        fontSize: 12, fontWeight: 400, padding: '6px 14px',
        border: `1px solid ${h ? 'var(--ink)' : 'var(--border)'}`,
        borderRadius: 100, color: h ? 'var(--ink)' : 'var(--muted)',
        background: h ? 'var(--card)' : 'transparent',
        transition: 'all 0.18s', cursor: 'default',
      }}
    >{label}</span>
  );
}

export default function About() {
  return (
    <Section id="about" label="About" title="A bit about me">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginBottom: 40 }}>
        <p style={{ fontSize: 15, fontWeight: 400, color: 'var(--muted)', lineHeight: 1.85 }}>
          I'm a software engineer at Microsoft on the OneDrive Android team, building features used by millions of people to store and share their files. I'm drawn to AI, HCI, and mobile development, and I care a lot about shipping software that is reliable, accessible, and genuinely useful.
        </p>
        <p style={{ fontSize: 15, fontWeight: 400, color: 'var(--muted)', lineHeight: 1.85 }}>
          I have an MSc in Computer Science from Georgia Tech (finishing May 2026) and a BS from UIC. My academic work has spanned NLP, health misinformation detection, and human-computer interaction. I've also taught 150+ students as a TA and spent a lot of energy getting more women and underrepresented people into tech.
        </p>
        <p style={{ fontSize: 15, fontWeight: 400, color: 'var(--muted)', lineHeight: 1.85 }}>
          Located in Chicago. Outside of work, I play keyboard at church and I'm always picking up whatever new hobby catches my attention.
        </p>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {skills.map(s => <Tag key={s} label={s} />)}
      </div>
    </Section>
  );
}
