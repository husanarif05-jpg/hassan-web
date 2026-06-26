import Image from 'next/image';
import type { Project } from '@/lib/api';
import { getMediaUrl } from '@/lib/api';

const FALLBACK_PROJECTS: Project[] = [
  {
    id: 0,
    title: 'Ecommerce Platform',
    description:
      'A modern online store with product browsing, cart management, checkout, and order tracking.',
    tech_stack: 'Next.js, TypeScript, Stripe, Tailwind CSS',
    tech_list: ['Next.js', 'TypeScript', 'Stripe', 'Tailwind CSS'],
    thumbnail: null,
    github_url: 'https://github.com',
    live_url: 'https://example.com',
    is_featured: true,
    order: 0,
  },
  {
    id: 1,
    title: 'Book Management System',
    description:
      'A library-style management app for tracking books, members, borrowing history, and availability.',
    tech_stack: 'React, TypeScript, Node.js, PostgreSQL',
    tech_list: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    thumbnail: null,
    github_url: 'https://github.com',
    live_url: 'https://example.com',
    is_featured: true,
    order: 1,
  },
  {
    id: 2,
    title: 'Hospital Management System',
    description:
      'A dashboard for appointments, patient records, staff workflows, and department coordination.',
    tech_stack: 'React, TypeScript, Express, MongoDB',
    tech_list: ['React', 'TypeScript', 'Express', 'MongoDB'],
    thumbnail: null,
    github_url: 'https://github.com',
    live_url: 'https://example.com',
    is_featured: true,
    order: 2,
  },
];

export default function ProjectsSection({ data }: { data: Project[] }) {
  const projects = data.length ? data : FALLBACK_PROJECTS;

  const featured = projects.filter(p => p.is_featured);
  const rest = projects.filter(p => !p.is_featured);

  return (
    <section id="projects">
      <div className="container">
        <h2 className="section-title">
          <span className="num">04.</span> Projects
        </h2>

        {/* Featured projects */}
        {featured.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 40, marginBottom: 48 }}>
            {featured.map((project, i) => {
              const thumb = getMediaUrl(project.thumbnail);
              return (
                <div key={project.id} className="card" style={{ display: 'grid', gridTemplateColumns: thumb ? '1fr 1fr' : '1fr', gap: 32, alignItems: 'center' }}>
                  {thumb && (
                    <div style={{ position: 'relative', height: 240, borderRadius: 8, overflow: 'hidden', order: i % 2 === 1 ? 2 : 1 }}>
                      <Image src={thumb} alt={project.title} fill style={{ objectFit: 'cover' }} />
                    </div>
                  )}
                  <div style={{ order: i % 2 === 1 ? 1 : 2 }}>
                    <p style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)', fontSize: '0.8rem', marginBottom: 8 }}>Featured Project</p>
                    <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: 16 }}>{project.title}</h3>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: 16 }}>{project.description}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
                      {project.tech_list.map(t => <span key={t} className="tag">{t}</span>)}
                    </div>
                    <div style={{ display: 'flex', gap: 12 }}>
                      {project.github_url && (
                        <a href={project.github_url} target="_blank" rel="noreferrer" className="btn btn-outline">
                          ↗ GitHub
                        </a>
                      )}
                      {project.live_url && (
                        <a href={project.live_url} target="_blank" rel="noreferrer" className="btn btn-primary">
                          ↗ Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Other projects grid */}
        {rest.length > 0 && (
          <>
            {featured.length > 0 && (
              <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 20 }}>
                Other Noteworthy Projects
              </h3>
            )}
            <div className="grid-3">
              {rest.map(project => (
                <div key={project.id} className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                      <span style={{ fontSize: '1.8rem' }}>📁</span>
                      <div style={{ display: 'flex', gap: 8 }}>
                        {project.github_url && <a href={project.github_url} target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>⬡</a>}
                        {project.live_url && <a href={project.live_url} target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>↗</a>}
                      </div>
                    </div>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: 10 }}>{project.title}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.7 }}>{project.description}</p>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 16 }}>
                    {project.tech_list.map(t => <span key={t} className="tag">{t}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
