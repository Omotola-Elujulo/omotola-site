import Section from './Section';

const awards = [
  { name: 'Outstanding Undergraduate CS TA Award', org: 'UIC', year: '2021' },
  { name: 'CodePath Tech Fellow Grant', org: 'CodePath', year: '2021' },
  { name: 'Grace Hopper Conference Scholarship', org: 'Google', year: '2021' },
  { name: 'Tapia Conference Scholarship', org: '', year: '2022' },
  { name: 'Stanford SERGE Scholar', org: 'Stanford', year: '2022' },
];

export default function Awards() {
  return (
    <Section id="awards" label="Recognition" title="Awards and honors">
      <div>
        {awards.map((a, i) => (
          <div key={i} style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
            gap: 16, padding: '18px 0',
            borderBottom: i < awards.length - 1 ? '1px solid var(--border)' : 'none',
          }}>
            <span style={{ fontSize: 15, fontWeight: 400, color: 'var(--ink)' }}>{a.name}</span>
            <span style={{ fontSize: 12, color: 'var(--faint)', whiteSpace: 'nowrap' }}>
              {a.org ? `${a.org} · ` : ''}{a.year}
            </span>
          </div>
        ))}
      </div>
    </Section>
  );
}
