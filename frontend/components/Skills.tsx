import type { Skill } from '@/lib/api';

const FALLBACK_SKILLS: Skill[] = [
  { id: 0, name: 'JavaScript', category: 'language', proficiency: 90, icon: 'JS', order: 0 },
  { id: 1, name: 'TypeScript', category: 'language', proficiency: 88, icon: 'TS', order: 1 },
  { id: 2, name: 'React', category: 'framework', proficiency: 92, icon: '⚛', order: 2 },
  { id: 3, name: 'Next.js', category: 'framework', proficiency: 90, icon: '▲', order: 3 },
  { id: 4, name: 'PostgreSQL', category: 'database', proficiency: 82, icon: 'DB', order: 4 },
  { id: 5, name: 'Git', category: 'tool', proficiency: 87, icon: '◌', order: 5 },
  { id: 6, name: 'REST APIs', category: 'technical', proficiency: 89, icon: 'API', order: 6 },
  { id: 7, name: 'Problem Solving', category: 'soft', proficiency: 85, icon: '◎', order: 7 },
];

export default function SkillsSection({ data }: { data: Skill[] }) {
  const skills = data.length ? data : FALLBACK_SKILLS;
  const orderedSkills = [...skills].sort((a, b) => a.order - b.order);

  return (
    <section id="skills">
      <div className="container">
        <h2 className="section-title">
          <span className="num">02.</span> Skills
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {orderedSkills.map(skill => (
            <div key={skill.id} className="card" style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 10, minWidth: 160 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 500, fontSize: '0.95rem' }}>
                  {skill.icon && <span style={{ marginRight: 6 }}>{skill.icon}</span>}
                  {skill.name}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent)' }}>
                  {skill.proficiency}%
                </span>
              </div>
              <div style={{ height: 4, background: 'var(--border)', borderRadius: 100, overflow: 'hidden' }}>
                <div style={{
                  height: '100%',
                  width: `${skill.proficiency}%`,
                  background: `linear-gradient(90deg, var(--accent), var(--accent-light))`,
                  borderRadius: 100,
                  transition: 'width 1s ease',
                }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
