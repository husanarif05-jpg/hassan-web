import type { Education } from '@/lib/api';

const FALLBACK_EDUCATION: Education[] = [
  {
    id: 0,
    degree: 'Bachelor of Science',
    institution: 'Your University',
    field_of_study: 'Computer Science',
    start_year: 2020,
    end_year: 2024,
    is_current: false,
    gpa: '3.8/4.0',
    description: 'Placeholder education details shown when backend data is unavailable.',
  },
];

export default function EducationSection({ data }: { data: Education[] }) {
  const education = data.length ? data : FALLBACK_EDUCATION;

  return (
    <section id="education">
      <div className="container">
        <h2 className="section-title">
          <span className="num">01.</span> Education
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {education.map(edu => (
            <div key={edu.id} className="card" style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 16, alignItems: 'start' }}>
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: 4 }}>{edu.degree}</h3>
                {edu.field_of_study && (
                  <p style={{ color: 'var(--accent-light)', fontSize: '0.9rem', marginBottom: 6 }}>{edu.field_of_study}</p>
                )}
                <p style={{ color: 'var(--text-secondary)', fontWeight: 500, marginBottom: 8 }}>{edu.institution}</p>
                {edu.description && (
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.7 }}>{edu.description}</p>
                )}
                {edu.gpa && (
                  <p style={{ marginTop: 8 }}><span className="tag">GPA: {edu.gpa}</span></p>
                )}
              </div>
              <div style={{ textAlign: 'right', minWidth: 120 }}>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)', fontSize: '0.85rem' }}>
                  {edu.start_year} — {edu.is_current ? 'Present' : edu.end_year}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
