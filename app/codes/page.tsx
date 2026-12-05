import type { Metadata } from 'next';
import Link from 'next/link';
import { ExternalLink } from '@/components/ExternalLink';
import { FaqJsonLd, JsonLd } from '@/components/JsonLd';
import { IndepNotice } from '@/components/IndepNotice';
import { PageShell } from '@/components/PageShell';
import { BRAND, SITE_ORIGIN, absoluteUrl, pageMetadata } from '@/lib/site';

const PATH = '/codes/';
const TITLE = 'Epic Seven Codes — STOVE & Steam Redeem Steps';
const H1 = 'Epic Seven codes: redeem on STOVE or Steam the right way';
const DESCRIPTION =
  'How to redeem Epic Seven coupon codes on the official STOVE web coupon page and from a Steam-linked account. Active codes are only those you confirm on STOVE — this page never invents codes.';

const COUPON = 'https://epic7.onstove.com/en/coupon';
const UPDATED = '2026-12-05T22:30:00+08:00';

/** Third-party lists exist; this site does not mark them working until STOVE accepts them. */
const REPORTED_EXPIRED = [
  { code: 'WELCOMEGIFT_BYBLIS', note: 'Listed expired on Pocket Gamer (Dec 2026 codes article).' },
  { code: 'E7MASTERS_OPENING', note: 'Listed expired on Pocket Gamer (Dec 2026 codes article).' },
  { code: 'LUNASPEAR', note: 'Listed expired on Pocket Gamer (Dec 2026 codes article).' },
  { code: 'NEWMOONLUNA', note: 'Listed expired on Pocket Gamer (Dec 2026 codes article).' },
  { code: 'THANKSHEIRALL', note: 'Listed expired on Pocket Gamer (Dec 2026 codes article).' },
] as const;

const FAQS = [
  [
    'Where do I redeem Epic Seven codes?',
    'Use the official STOVE coupon page at epic7.onstove.com/en/coupon while signed into the STOVE account that owns the character. Rewards arrive in the in-game mailbox.',
  ],
  [
    'Is redeeming different on Steam?',
    'Steam does not have a separate Smilegate coupon box inside the Steam overlay. You still redeem on STOVE for the membership that owns the Heir. A brand-new Steam-only login will not receive codes meant for your old mobile membership until you finish the official account conversion.',
  ],
  [
    'Why does this page not list dozens of “working” codes?',
    'This site only marks a code active after it can be attributed to an official drop or after a first-party check on the STOVE coupon page. Third-party roundups go stale quickly; inventing or rubber-stamping codes would mislead players.',
  ],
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
          dateModified: UPDATED,
          isPartOf: {
            '@type': 'WebSite',
            name: BRAND,
            url: `${SITE_ORIGIN}/`,
          },
        }}
      />
      <FaqJsonLd faqs={FAQS} />
      <h1>{H1}</h1>
      <IndepNotice locale="en" compact />
      <p className="last-verified">
        Last updated{' '}
        <time dateTime={UPDATED}>2026-12-05 22:30 Asia/Shanghai</time>. Official
        coupon entry:{' '}
        <ExternalLink href={COUPON}>epic7.onstove.com/en/coupon</ExternalLink>.
      </p>
      <p className="quick-answer">
        <strong>TL;DR — </strong>
        Paste codes on the official STOVE coupon page for the correct server and
        nickname, then claim mail in-game. Steam clients use the same STOVE
        membership — there is no second Steam-only coupon form.
      </p>

      <section id="active" aria-labelledby="active-h2">
        <h2 id="active-h2">Working codes (self-verified)</h2>
        <p>
          <strong>No codes are marked working on this page right now.</strong>{' '}
          We did not complete a first-party redeem check against the official
          STOVE coupon form in this publish window, and we will not invent or
          copy an unverified list as “active.”
        </p>
        <p>
          When Smilegate posts a code on an official livestream, X account, or
          STOVE notice, redeem it immediately on{' '}
          <ExternalLink href={COUPON}>the official coupon page</ExternalLink>,
          then we can add it here with a dated source.
        </p>
        <p className="muted">
          Third-party roundups (for example Pocket Gamer’s December 2026 codes
          article) still circulate long lists. Treat those as leads to test on
          STOVE, not as guarantees from this site.
        </p>
      </section>

      <section id="expired" aria-labelledby="expired-h2">
        <h2 id="expired-h2">Expired / historically listed codes</h2>
        <p>
          These strings appear on third-party expired lists. They are shown so
          you do not waste time retrying them; this site is not re-validating
          them as redeemable.
        </p>
        <div className="tableScroll">
          <table className="data">
            <thead>
              <tr>
                <th scope="col">Code</th>
                <th scope="col">Note</th>
              </tr>
            </thead>
            <tbody>
              {REPORTED_EXPIRED.map((row) => (
                <tr key={row.code}>
                  <td>
                    <code>{row.code}</code>
                  </td>
                  <td>{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="redeem-stove" aria-labelledby="stove-h2">
        <h2 id="stove-h2">Redeem on STOVE (web / mobile / PC launcher)</h2>
        <ol>
          <li>
            Open{' '}
            <ExternalLink href={COUPON}>
              https://epic7.onstove.com/en/coupon
            </ExternalLink>{' '}
            and sign in with the STOVE account that owns the character.
          </li>
          <li>
            Choose the <strong>server / world</strong> you actually play
            (Global players: pick the correct world, not a leftover guest
            world).
          </li>
          <li>
            Confirm the <strong>nickname</strong> that auto-fills. If it is
            blank, you are on the wrong account or world.
          </li>
          <li>Paste one code exactly, submit once, then open in-game Mail.</li>
          <li>
            Optional launcher path: STOVE client → profile / Coupon Box → Epic
            Seven → paste → Use → pick character → Mail.
          </li>
        </ol>
      </section>

      <section id="redeem-steam" aria-labelledby="steam-h2">
        <h2 id="steam-h2">Redeem with a Steam client (same STOVE membership)</h2>
        <ol>
          <li>
            Launch Epic Seven from Steam only after you know which STOVE
            membership owns your progress. See{' '}
            <Link href="/steam-transfer/">Steam transfer</Link> and{' '}
            <Link href="/wrong-bind/">wrong-bind recovery</Link> if Steam opened
            an empty Heir.
          </li>
          <li>
            In a browser, open the same{' '}
            <ExternalLink href={COUPON}>official coupon page</ExternalLink> while
            logged into that STOVE membership — not a fresh guest created by a
            first Steam click.
          </li>
          <li>
            Select the Foundry or legacy world where the Heir lives, paste the
            code, then claim Mail inside the Steam client.
          </li>
          <li>
            There is no separate “Steam coupon” field inside the Steam overlay.
            Linked accounts share one membership number; unlinked Steam guests
            have nothing for the coupon form to target.
          </li>
        </ol>
        <p>
          Looking for Foundry celebration gifts rather than coupon strings? See{' '}
          <Link href="/foundry/codes/">Foundry codes vs celebration rewards</Link>
          .
        </p>
      </section>

      <section id="faq">
        <h2>FAQ</h2>
        {FAQS.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
      <p>
        <Link href="/heroes/">Hero directory</Link>
        {' · '}
        <Link href="/foundry/server/">Foundry server</Link>
        {' · '}
        <Link href="/">Home</Link>
      </p>
    </PageShell>
  );
}
