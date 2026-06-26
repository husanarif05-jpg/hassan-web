import type { Experience } from '@/lib/api';

const FALLBACK_EXPERIENCE: Experience[] = [
  {
    id: 0,
    title: 'Frontend Developer',
    company_or_institution: 'Systems',
    type: 'professional',
    location: 'Remote',
    start_date: '2023-01-01',
    end_date: null,
    is_current: true,
    description:
      'Placeholder experience shown when backend data is unavailable. Replace this with your real work history.',
    technologies: 'Next.js, React, TypeScript, CSS',
  },
  {
    id: 1,
    title: 'Software Engineering Intern',
    company_or_institution: 'Devsinc',
    type: 'internship',
    location: 'Remote',
    start_date: '2022-06-01',
    end_date: '2022-08-01',
    is_current: false,
    description:
      'Another placeholder entry that keeps the timeline populated without backend content.',
    technologies: 'JavaScript, APIs, Git',
  },
];

function formatDate(dateStr: string | null): string {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export default function ExperienceSection({ data }: { data: Experience[] }) {
  const experience = data.length ? data : FALLBACK_EXPERIENCE;

  const TYPE_COLORS: Record<string, string> = {
    professional: '#6c63ff',
    academic: '#4ade80',
    internship: '#facc15',
    volunteer: '#f472b6',
  };

  return (
    <section id="experience">
      <div className="container">
        <h2 className="section-title">
          <span className="num">03.</span> Experience
        </h2>
        <div style={{ position: 'relative', paddingLeft: 28 }}>
          {/* Timeline line */}
          <div style={{ position: 'absolute', left: 0, top: 8, bottom: 8, width: 2, background: 'var(--border)' }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {experience.map(exp => (
              <div key={exp.id} style={{ position: 'relative' }}>
                {/* Timeline dot */}
                <div style={{
                  position: 'absolute', left: -34, top: 20, width: 12, height: 12,
                  borderRadius: '50%', background: TYPE_COLORS[exp.type] || 'var(--accent)',
                  border: '2px solid var(--bg)',
                  boxShadow: `0 0 8px ${TYPE_COLORS[exp.type] || 'var(--accent)'}`,
                }} />

                <div className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
                    <div>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{exp.title}</h3>
                      <p style={{ color: 'var(--accent-light)', fontWeight: 500, marginTop: 2 }}>
                        {exp.company_or_institution}
                        {exp.location && <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}> · {exp.location}</span>}
                      </p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                        {formatDate(exp.start_date)} — {exp.is_current ? 'Present' : formatDate(exp.end_date)}
                      </span>
                      <br />
                      <span className="tag" style={{ marginTop: 4 }}>{exp.type}</span>
                    </div>
                  </div>

                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.75, marginTop: 12 }}>
                    {exp.description}
                  </p>

                  {exp.technologies && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 14 }}>
                      {exp.technologies.split(',').map(t => t.trim()).filter(Boolean).map(tech => (
                        <span key={tech} className="tag">{tech}</span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
