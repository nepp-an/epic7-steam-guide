import Link from 'next/link';
import { HERO_PAGES } from '@/lib/hero-directory';

const ELEMENT_CLASS: Record<string, string> = {
  Fire: 'chip-fire',
  Ice: 'chip-ice',
  Earth: 'chip-earth',
  Light: 'chip-light',
  Dark: 'chip-dark',
};

function roleLabel(foundry: string, role: string): string {
  const lower = foundry.toLowerCase();
  if (lower.includes('must-build') || lower.includes('essential')) return 'Early must-build';
  if (lower.includes('top-tier') || lower.includes('very high')) return 'High Foundry value';
  if (lower.includes('medium-high') || lower.includes('medium ')) return 'Situational Foundry';
  if (lower.includes('only if') || lower.includes('park ')) return 'Later / niche';
  return role;
}

export function HeroDirectoryGrid() {
  return (
    <div className="hero-card-grid" role="list">
      {HERO_PAGES.map((h) => (
        <Link
          key={h.slug}
          href={`/heroes/${h.slug}/`}
          className={`hero-dir-card element-${h.element.toLowerCase()}`}
          role="listitem"
        >
          <span className="hero-dir-mono" aria-hidden="true">
            {h.name
              .split(/\s+/)
              .map((w) => w[0])
              .join('')
              .slice(0, 2)
              .toUpperCase()}
          </span>
          <span className="hero-dir-main">
            <strong>{h.name}</strong>
            <span className="hero-dir-meta">
              <span className={`chip ${ELEMENT_CLASS[h.element] ?? 'chip-light'}`}>
                {h.element}
              </span>
              <span className="chip chip-role">{h.role}</span>
            </span>
            <span className="hero-dir-role">{roleLabel(h.foundry, h.role)}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
