import { useState } from 'react';
import Section from './Section';

const projects = [
  {
    title: "Raven's Progressive Matrices Solver",
    context: 'Georgia Tech · CS 7637',
    desc: "Built an AI agent that solves Raven's Progressive Matrices — a visual IQ test — using analogical reasoning and image processing techniques.",
    stack: 'Python · AI · Cognitive Systems',
  },
  {
    title: 'CodeSync — Pedestrian Safety App',
    context: 'Georgia Tech · CS 7470',
    desc: 'Designed and evaluated a smartphone app to reduce pedestrian distraction near traffic. Based on a replication of HCI research in real-world safety contexts.',
    stack: 'HCI · User Research · Mobile',
  },
  {
    title: 'Health Misinformation Query Tool',
    context: 'Discovery Partners Institute · 2022',
    desc: 'NLP-powered tool for medical professionals to query the most common health misinformation about any illness, built using topic modeling on social media and news data.',
    stack: 'Python · NLP · Topic Modeling',
  },
  {
    title: 'Bruxism Awareness App',
    context: 'UIC Early Research Scholars · 2021',
    desc: 'Cross-platform mobile app raising awareness of bruxism (teeth grinding). Presented at Grace Hopper Conference 2021.',
    stack: 'Flutter · Dart · Health Tech',
  },
  {
    title: 'Student Success Predictor',
    context: 'UIC Data Science · 2020',
    desc: 'Used the ESL 2002 dataset to predict college student success through data visualization and modeling. Results used by college administrators.',
    stack: 'Python · Data Visualization · ML',
  },
];

const certs = [
  { name: 'Azure AI Engineer Associate', issuer: 'Microsoft' },
  { name: 'Azure AI Fundamentals', issuer: 'Microsoft' },
  { name: 'Azure Fundamentals', issuer: 'Microsoft' },
  { name: 'AWS Certified', issuer: 'Amazon Web Services' },
];

function ProjectCard({ title, context, desc, stack }) {
  const [h, setH] = useState(false);
  return (
    <div
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        padding: 24,
        background: h ? 'var(--card)' : 'transparent',
        border: `1px solid ${h ? 'var(--ink)' : 'var(--border)'}`,
        borderRadius: 12,
        transition: 'all 0.2s',
        transform: h ? 'translateY(-2px)' : 'none',
      }}
    >
      <p style={{ fontSize: 15, fontWeight: 600, color: 'var(--ink)', marginBottom: 4, lineHeight: 1.3 }}>{title}</p>
      <p style={{ fontSize: 11, color: 'var(--faint)', marginBottom: 10 }}>{context}</p>
      <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 14 }}>{desc}</p>
      <p style={{ fontSize: 11, color: 'var(--faint)' }}>{stack}</p>
    </div>
  );
}

function CertCard({ name, issuer }) {
  const [h, setH] = useState(false);
  return (
    <div
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        padding: '16px 20px',
        background: h ? 'var(--card)' : 'transparent',
        border: `1px solid ${h ? 'var(--ink)' : 'var(--border)'}`,
        borderRadius: 10,
        transition: 'all 0.18s',
      }}
    >
      <p style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink)', marginBottom: 2 }}>{name}</p>
      <p style={{ fontSize: 12, color: 'var(--faint)' }}>{issuer}</p>
    </div>
  );
}

export default function Projects() {
  return (
    <Section id="projects" label="Projects" title="Things I've built">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 14 }}>
        {projects.map(p => <ProjectCard key={p.title} {...p} />)}
      </div>
      <p style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--faint)', fontWeight: 600, margin: '52px 0 16px' }}>
        Certifications
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10 }}>
        {certs.map(c => <CertCard key={c.name} {...c} />)}
      </div>
    </Section>
  );
}
