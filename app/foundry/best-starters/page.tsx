import type { Metadata } from 'next';
import Link from 'next/link';
import { IndepNotice } from '@/components/IndepNotice';
import { JsonLd } from '@/components/JsonLd';
import { PageShell } from '@/components/PageShell';
import { FoundryStartersDiagram } from '@/components/pages/GuideDiagrams';
import { BRAND, SITE_ORIGIN, absoluteUrl, pageMetadata } from '@/lib/site';

const PATH = '/foundry/best-starters/';
const TITLE = 'Epic Seven Foundry Best Starters — Who to Gear First';
const H1 = 'Foundry opening starters: who to gear first';
const DESCRIPTION =
  'Epic Seven Foundry best starters and opening build order: hunt enablers, specialty cleansers, and when to invest limited pulls. Not a full tier list.';

const STARTERS = [
  {
    name: 'Furious',
    href: '/heroes/furious/',
    reason: 'Connections Defense break — cheapest Wyvern enabler on a new server.',
  },
  {
    name: 'Falconer Kluri',
    href: '/heroes/falconer-kluri/',
    reason: 'Specialty Change Earth knight for Defense break and Combat Readiness on a stigma budget.',
  },
  {
    name: 'Angelic Montmorancy',
    href: '/heroes/angelic-montmorancy/',
    reason: 'Specialty Change cleanser with Immunity — early Adventure and Abyss survival.',
  },
  {
    name: 'Sigret',
    href: '/heroes/sigret/',
    reason: 'If pulled, jumps the queue as Wyvern Hell damage; still pair with Furious.',
  },
  {
    name: 'Vildred',
    href: '/heroes/vildred/',
    reason: 'Speed-scaling farmer that accelerates leveling when you own him.',
  },
  {
    name: 'Luna',
    href: '/heroes/luna/',
    reason: 'Official Foundry celebration highlights Rank 70 Luna join — verify STOVE; gear when that milestone approaches.',
  },
] as const;

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  locale: 'en',
  absoluteTitle: true,
  alternateLocales: ['en'],
});

export default function Page() {
  return (
    <PageShell locale="en" path={PATH} languages={['en']}>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: TITLE,
          url: absoluteUrl(PATH),
          description: DESCRIPTION,
          inLanguage: 'en',
          isPartOf: { '@type': 'WebSite', name: BRAND, url: `${SITE_ORIGIN}/` },
        }}
      />
      <h1>{H1}</h1>
      <IndepNotice locale="en" compact />
      <FoundryStartersDiagram />
      <p className="quick-answer">
        <strong>TL;DR — </strong>
        This is a Foundry opening build-order page, not a second “Epic Seven tier
        list.” Gear hunt enablers and specialty supports before vanity PvP. Full
        mode samples stay on <Link href="/tier-list/">/tier-list/</Link>.
      </p>
      <h2>Opening priority (sourced reasons)</h2>
      <div className="tableScroll">
        <table className="data">
          <thead>
            <tr>
              <th scope="col">Hero</th>
              <th scope="col">Why first on Foundry</th>
            </tr>
          </thead>
          <tbody>
            {STARTERS.map((row) => (
              <tr key={row.href}>
                <td>
                  <Link href={row.href}>{row.name}</Link>
                </td>
                <td>{row.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2>What to delay</h2>
      <p>
        Moonlight vanity units (Notos, Specter Tenebria, Arbiter Vildred) and
        limited strip units (Seaside Bellona) are strong later picks — see their{' '}
        <Link href="/heroes/">hero pages</Link> — but they should not block
        Wyvern unlocks on week one.
      </p>
      <p>
        Folded from the old Steam build-priority article: transfer accounts still
        follow the same hunt-first logic; converting login does not replace
        Foundry starter planning (
        <Link href="/transfer-vs-foundry/">transfer vs Foundry</Link>).
      </p>
      <p>
        <Link href="/foundry/reroll/">Reroll notes</Link> ·{' '}
        <Link href="/foundry/server/">Foundry server</Link> ·{' '}
        <Link href="/foundry/">Calendar hub</Link>
      </p>
    </PageShell>
  );
}
