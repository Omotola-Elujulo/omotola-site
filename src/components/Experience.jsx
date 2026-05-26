import Section from './Section';

const jobs = [
  {
    period: '2023 – present',
    company: 'Microsoft',
    role: 'Software Engineer',
    desc: 'Building and maintaining features for the OneDrive Android app, focused on reliability and user-facing experiences at global scale.',
    tags: ['Android', 'Kotlin', 'OneDrive'],
  },
  {
    period: '2022 – 2023',
    company: 'Discovery Partners Institute',
    role: 'Research Scholar',
    desc: 'Applied NLP and topic modeling to detect health misinformation around COVID-19 and Monkeypox from social media and news. Built a query UI for medical professionals.',
    tags: ['NLP', 'Python', 'Topic Modeling'],
  },
  {
    period: 'Summer 2022',
    company: 'Microsoft',
    role: 'Software Engineer Intern',
    desc: 'Built a document similarity feature using C# and ML.NET for SharePoint Syntex, making it easier for customers to train document classifiers.',
    tags: ['C#', 'ML.NET', 'SharePoint'],
  },
  {
    period: 'Summer 2021',
    company: 'Microsoft',
    role: 'Explorer Intern',
    desc: 'Built accessible UI for Microsoft Viva Topics using React, TypeScript, and Fluent UI on the CSI Experiences Team.',
    tags: ['React', 'TypeScript', 'Accessibility'],
  },
  {
    period: '2021 – 2023',
    company: 'University of Illinois Chicago',
    role: 'Undergraduate Teaching Assistant',
    desc: 'TA for CS 301 (Languages and Automata) and CS 151 (Discrete Math). Supported 150+ students. Won the Outstanding TA Award in 2021.',
    tags: ['Teaching', 'Automata', 'Discrete Math'],
  },
  {
    period: 'Fall 2021',
    company: 'CodePath.org',
    role: 'iOS Tech Fellow',
    desc: 'Facilitated weekly iOS development lectures for early-career engineers and updated curriculum each week.',
    tags: ['iOS', 'Mentorship'],
  },
];

export default function Experience() {
  return (
    <Section id="experience" label="Experience" title="Where I've worked">
      <div>
        {jobs.map((j, i) => (
          <div key={i} style={{
            padding: '28px 0',
            borderBottom: i < jobs.length - 1 ? '1px solid var(--border)' : 'none',
          }}>
            <div style={{
              display: 'flex', justifyContent: 'space-between',
              alignItems: 'flex-start', gap: 16, marginBottom: 8, flexWrap: 'wrap',
            }}>
              <div>
                <p style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--faint)', fontWeight: 600, marginBottom: 3 }}>{j.company}</p>
                <p style={{ fontSize: 16, fontWeight: 600, color: 'var(--ink)' }}>{j.role}</p>
              </div>
              <span style={{ fontSize: 12, color: 'var(--faint)', whiteSpace: 'nowrap', paddingTop: 2 }}>{j.period}</span>
            </div>
            <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.75, marginBottom: 10 }}>{j.desc}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
              {j.tags.map(t => (
                <span key={t} style={{ fontSize: 11, color: 'var(--muted)', padding: '3px 10px', border: '1px solid var(--border)', borderRadius: 10 }}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
