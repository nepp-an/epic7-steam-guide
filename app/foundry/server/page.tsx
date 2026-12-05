import type { Metadata } from 'next';
import Link from 'next/link';
import { ExternalLink } from '@/components/ExternalLink';
import { IndepNotice } from '@/components/IndepNotice';
import { JsonLd } from '@/components/JsonLd';
import { PageShell } from '@/components/PageShell';
import { FoundryVsTransferDiagram } from '@/components/pages/GuideDiagrams';
import { BRAND, OFFICIAL, SITE_ORIGIN, absoluteUrl, pageMetadata } from '@/lib/site';

const PATH = '/foundry/server/';
const TITLE = 'Epic Seven Foundry Server — What It Is and How to Join';
const H1 = 'What is the Epic Seven Foundry server?';
const DESCRIPTION =
  'Epic Seven Foundry server explained: Steam-launch new world, how it differs from login transfer, celebration window notes, and links to reroll, starters, and codes. Unofficial.';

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
      <FoundryVsTransferDiagram />
      <p className="last-verified">
        Official Foundry and Steam launch notices cited from STOVE / Steam;
        re-checked structure <time dateTime="2026-12-05">2026-12-05</time>{' '}
        (Asia/Shanghai). Live timers always win.
      </p>
      <p className="quick-answer">
        <strong>TL;DR — </strong>
        Foundry is the new server that opened with the Steam client window
        around 2026-10-29. Converting a STOVE login to Steam does{' '}
        <em>not</em> move an old Heir onto Foundry. You opt into Foundry on
        purpose when creating or selecting that world.
      </p>
      <h2>Foundry server vs login transfer</h2>
      <ul>
        <li>
          <strong>Foundry server:</strong> a separate new world with its own
          celebration buffs, Guild War timing, and Rank 70 milestones. Details
          stay on the <Link href="/foundry/">Foundry calendar hub</Link>.
        </li>
        <li>
          <strong>Steam transfer:</strong> changes how you sign in and keeps
          legacy progress. See{' '}
          <Link href="/transfer-vs-foundry/">
            transfer vs Foundry
          </Link>{' '}
          and <Link href="/steam-transfer/">transfer steps</Link>.
        </li>
      </ul>
      <h2>What players usually need next</h2>
      <ul>
        <li>
          <Link href="/foundry/reroll/">Foundry reroll flow</Link> — when a fresh
          start makes sense.
        </li>
        <li>
          <Link href="/foundry/best-starters/">Foundry best starters</Link> —
          who to gear first.
        </li>
        <li>
          <Link href="/foundry/codes/">Foundry codes vs rewards</Link> —
          celebration gifts are not coupon codes.
        </li>
        <li>
          <Link href="/heroes/">Hero directory</Link> — per-character Foundry
          worth notes.
        </li>
      </ul>
      <h2>Official sources</h2>
      <ul className="sources">
        <li>
          <ExternalLink href={OFFICIAL.stoveFoundry}>
            STOVE · Foundry celebration notice
          </ExternalLink>
        </li>
        <li>
          <ExternalLink href={OFFICIAL.steamNewsFoundry}>
            Steam news · Foundry
          </ExternalLink>
        </li>
        <li>
          <ExternalLink href={OFFICIAL.stoveLaunch}>
            STOVE · Steam launch notice
          </ExternalLink>
        </li>
      </ul>
      <p className="muted">
        Official client version notes on this site still track 8.7-era notices.
        Psyche Mystic scheduling around 10 Dec is covered on updates / banner
        pages — she is not treated as summonable before that window.
      </p>
    </PageShell>
  );
}
