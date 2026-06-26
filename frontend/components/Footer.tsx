import type { Bio } from '@/lib/api';

export default function Footer({ bio }: { bio: Bio | null }) {
  return (
    <footer style={{ padding: '40px 0', textAlign: 'center', background: 'var(--bg-card)', borderTop: '1px solid var(--border)' }}>
      <div className="container">
        <p style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          Designed & Built by{' '}
          <span style={{ color: 'var(--accent)' }}>{bio?.name || 'Hassan Arif'}</span>
        </p>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: 6 }}>
          Built with Next.js + Django REST Framework
        </p>
      </div>
    </footer>
  );
}
