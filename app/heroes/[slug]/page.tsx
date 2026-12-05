import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ExternalLink } from '@/components/ExternalLink';
import { IndepNotice } from '@/components/IndepNotice';
import { JsonLd } from '@/components/JsonLd';
import { PageShell } from '@/components/PageShell';
import {
  HERO_PAGE_SLUGS,
  getHeroPage,
} from '@/lib/hero-directory';
import { HeroKitGlance } from '@/components/pages/HeroKitGlance';
import { BRAND, SITE_ORIGIN, absoluteUrl, pageMetadata } from '@/lib/site';

export function generateStaticParams() {
  return HERO_PAGE_SLUGS.map((slug) => ({ slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const hero = getHeroPage(params.slug);
  if (!hero) return {};
  const title = `${hero.name} — Skills, Gear & Foundry Worth`;
  const description = `${hero.name} (${hero.element} ${hero.role}): how the skills work, how to gear, and whether to build on the Epic Seven Foundry server. Unofficial — not Smilegate.`;
  return pageMetadata({
    title,
    description,
    path: `/heroes/${hero.slug}/`,
    locale: 'en',
    absoluteTitle: true,
    alternateLocales: ['en'],
  });
}

export default function HeroPage({ params }: { params: { slug: string } }) {
  const hero = getHeroPage(params.slug);
  if (!hero) notFound();
  const path = `/heroes/${hero.slug}/`;
  const title = `${hero.name} — Skills, Gear & Foundry Worth`;
  const description = `${hero.name} (${hero.element} ${hero.role}): skills, gear, and Foundry worth. Unofficial guide.`;

  return (
    <PageShell locale="en" path={path} languages={['en']}>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: title,
          url: absoluteUrl(path),
          description,
          inLanguage: 'en',
          isPartOf: {
            '@type': 'WebSite',
            name: BRAND,
            url: `${SITE_ORIGIN}/`,
          },
        }}
      />
      <h1>{hero.name}: skills, gear, and Foundry worth</h1>
      <HeroKitGlance hero={hero} />
      <IndepNotice locale="en" compact />
      <p className="last-verified">
        Kit notes checked against Epic7DB{' '}
        <time dateTime="2026-12-05">2026-12-05</time> (Asia/Shanghai). Confirm
        the live client skill panel before spending Mola.
      </p>
      <p className="quick-answer">
        <strong>{hero.name}</strong> is a {hero.rarity} {hero.element}{' '}
        {hero.role}. This page covers only three things: how the skills work,
        how to gear, and whether the unit is worth building on Foundry.
      </p>
      <p className="muted">
        <Link href="/heroes/">← Hero directory</Link>
        {' · '}
        <Link href="/foundry/best-starters/">Foundry starters</Link>
        {' · '}
        <Link href="/tier-list/">Tier list sources</Link>
        {' · '}
        <Link href="/damage-calculator/">Damage calculator</Link>
      </p>

      <div className="kpi-strip" aria-label="Hero tags">
        <span className="chip chip-role">{hero.role}</span>
        <span className="chip">{hero.element}</span>
        <span className="chip chip-light">{hero.rarity}</span>
      </div>

      <section id="skills" aria-labelledby="skills-h2">
        <h2 id="skills-h2">How the skills work</h2>
        {hero.skills.map((skill) => (
          <article key={skill.name} className="card" style={{ marginBottom: '1rem' }}>
            <h3>{skill.name}</h3>
            <p>{skill.text}</p>
          </article>
        ))}
      </section>

      <section id="gear" aria-labelledby="gear-h2">
        <h2 id="gear-h2">How to gear</h2>
        <p>{hero.gear}</p>
        <p className="muted">
          Compare rolled pieces with the{' '}
          <Link href="/gear-score-calculator/">gear score calculator</Link>.
          Estimate raw hit damage with the{' '}
          <Link href="/damage-calculator/">damage calculator</Link>.
        </p>
      </section>

      <section id="foundry" aria-labelledby="foundry-h2">
        <h2 id="foundry-h2">Worth building on Foundry?</h2>
        <p>{hero.foundry}</p>
        <p>
          Related:{' '}
          <Link href="/foundry/server/">Foundry server overview</Link>
          {' · '}
          <Link href="/foundry/reroll/">Foundry reroll notes</Link>
          {' · '}
          <Link href="/foundry/best-starters/">Best starters</Link>
        </p>
      </section>

      <section id="sources" aria-labelledby="sources-h2">
        <h2 id="sources-h2">Sources</h2>
        <ul className="sources">
          {hero.sources.map((s) => (
            <li key={s.href}>
              <ExternalLink href={s.href}>
                {s.label} ({s.date})
              </ExternalLink>
            </li>
          ))}
        </ul>
        <p className="muted">{hero.limits}</p>
      </section>

      <h2>More heroes</h2>
      <ul>
        {HERO_PAGE_SLUGS.filter((s) => s !== hero.slug)
          .slice(0, 8)
          .map((s) => (
            <li key={s}>
              <Link href={`/heroes/${s}/`}>{s.replace(/-/g, ' ')}</Link>
            </li>
          ))}
        <li>
          <Link href="/heroes/">Full directory</Link>
        </li>
      </ul>
    </PageShell>
  );
}
