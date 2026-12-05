import type { Metadata } from 'next';
import Link from 'next/link';
import { ExternalLink } from '@/components/ExternalLink';
import { IndepNotice } from '@/components/IndepNotice';
import { JsonLd } from '@/components/JsonLd';
import { PageShell } from '@/components/PageShell';
import { FoundryRerollChecklistDiagram } from '@/components/pages/GuideDiagrams';
import { BRAND, OFFICIAL, SITE_ORIGIN, absoluteUrl, pageMetadata } from '@/lib/site';

const PATH = '/foundry/reroll/';
const TITLE = 'Epic Seven Foundry Reroll — When a Fresh Start Makes Sense';
const H1 = 'Should you reroll on the Epic Seven Foundry server?';
const DESCRIPTION =
  'Foundry reroll guidance for Epic Seven: when a fresh Heir is worth it, what not to delete, and how reroll differs from Steam transfer. Unofficial.';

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
      <FoundryRerollChecklistDiagram />
      <p className="quick-answer">
        <strong>TL;DR — </strong>
        Reroll only on a <em>new</em> Foundry Heir you are willing to discard.
        Never use in-game account deletion to “clear” a Steam demo or temporary
        bind on an account that still holds legacy progress — see the{' '}
        <Link href="/demo-delete-warning/">demo progress deleted warning</Link>.
      </p>
      <h2>Reroll checklist (Foundry-only)</h2>
      <ol>
        <li>Create or select the Foundry world intentionally — not a legacy world.</li>
        <li>
          Play through early summons and tutorial rewards once. Judge the roster
          against <Link href="/foundry/best-starters/">starter priorities</Link>{' '}
          (hunt enablers and cleansers beat vanity PvP first).
        </li>
        <li>
          If you reset, use only the account-creation path Smilegate provides for
          a disposable new Heir. Do not delete a transferred or shared membership
          to force a reroll.
        </li>
        <li>
          After you keep a Heir, stop rerolling and spend time on daily Foundry
          summons and Specialty Change units instead.
        </li>
      </ol>
      <h2>What reroll is not</h2>
      <ul>
        <li>Not a Steam login conversion (that keeps old progress).</li>
        <li>Not a fix for wrong-bind empty accounts — use <Link href="/wrong-bind/">wrong bind</Link>.</li>
        <li>Not a coupon code farm — see <Link href="/foundry/codes/">Foundry codes</Link>.</li>
      </ul>
      <p>
        Hub: <Link href="/foundry/server/">Foundry server overview</Link> ·{' '}
        <Link href="/foundry/">calendar</Link> ·{' '}
        <ExternalLink href={OFFICIAL.stoveFoundry}>STOVE Foundry notice</ExternalLink>
      </p>
    </PageShell>
  );
}
