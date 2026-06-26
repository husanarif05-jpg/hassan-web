import Image from 'next/image';
import type { Bio } from '@/lib/api';
import { getMediaUrl } from '@/lib/api';

const FALLBACK_BIO: Bio = {
  id: 0,
  name: 'Hassan Arif',
  job_title: 'Computer Science Student & Aspiring Software Developer',
  profile_picture: null,
  description:
    'I build clean, responsive interfaces and product experiences. This is placeholder content shown when backend data is unavailable.',
  email: 'hello@example.com',
  phone: '+92 347 4445677',
  location: 'Lahore',
  linkedin_url: 'https://www.linkedin.com',
  github_url: 'https://github.com',
};

export default function BioSection({ data }: { data: Bio | null }) {
  const bio = data ?? FALLBACK_BIO;
  const imgUrl = getMediaUrl(bio.profile_picture);
  const initials = bio.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase())
    .join('');

  return (
    <section id="bio" style={{ paddingTop: 120, paddingBottom: 80, minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 48, alignItems: 'center' }}>
          <div>
            <p style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)', marginBottom: 12, fontSize: '0.9rem' }}>
              Hi, my name is
            </p>
            <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', fontWeight: 800, lineHeight: 1.1, marginBottom: 12 }}>
              {bio.name}
            </h1>
            <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 24 }}>
              {bio.job_title}
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: 560, lineHeight: 1.8, marginBottom: 32 }}>
              {bio.description}
            </p>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 32 }}>
              {bio.email && (
                <a href={`mailto:${bio.email}`} className="btn btn-primary">
                  ✉ Contact Me
                </a>
              )}
              {bio.github_url && (
                <a href={bio.github_url} target="_blank" rel="noreferrer" className="btn btn-outline">
                  ↗ GitHub
                </a>
              )}
              {bio.linkedin_url && (
                <a href={bio.linkedin_url} target="_blank" rel="noreferrer" className="btn btn-outline">
                  ↗ LinkedIn
                </a>
              )}
            </div>

            <div style={{ display: 'flex', gap: 24, color: 'var(--text-muted)', fontSize: '0.85rem', fontFamily: 'var(--font-mono)' }}>
              {bio.location && <span>📍 {bio.location}</span>}
              {bio.phone && <span>📞 {bio.phone}</span>}
            </div>
          </div>

          {imgUrl && (
            <div style={{ position: 'relative', width: 220, height: 220, borderRadius: '50%', overflow: 'hidden', border: '3px solid var(--accent)', boxShadow: '0 0 40px var(--accent-glow)', flexShrink: 0 }}>
              <Image src={imgUrl} alt={bio.name} fill style={{ objectFit: 'cover' }} />
            </div>
          )}

          {!imgUrl && (
            <div style={{ width: 220, height: 220, borderRadius: '50%', border: '3px solid var(--accent)', boxShadow: '0 0 40px var(--accent-glow)', background: 'linear-gradient(135deg, rgba(110,168,254,0.18), rgba(110,168,254,0.04))', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
              <span style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--accent)' }}>{initials || 'P'}</span>
            </div>
          )}
        </div>

        <div style={{ marginTop: 64, display: 'flex', gap: 40, color: 'var(--text-muted)' }}>
          <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
        </div>
      </div>
    </section>
  );
}
