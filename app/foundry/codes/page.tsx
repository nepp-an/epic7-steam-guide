import type { Metadata } from 'next';
import Link from 'next/link';
import { ExternalLink } from '@/components/ExternalLink';
import { IndepNotice } from '@/components/IndepNotice';
import { JsonLd } from '@/components/JsonLd';
import { PageShell } from '@/components/PageShell';
import {
  CelebrationVsCouponDiagram,
  RedeemStepsDiagram,
} from '@/components/pages/GuideDiagrams';
import { BRAND, OFFICIAL, SITE_ORIGIN, absoluteUrl, pageMetadata } from '@/lib/site';

const PATH = '/foundry/codes/';
const TITLE = 'Epic Seven Foundry Codes — Celebration Rewards vs Coupons';
const H1 = 'Foundry “codes” are usually celebration rewards, not coupons';
const DESCRIPTION =
  'Epic Seven Foundry codes explained: celebration mailbox gifts and login items versus STOVE coupon codes. Unofficial — never invents redeem strings.';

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
      <CelebrationVsCouponDiagram />
      <RedeemStepsDiagram />
      <p className="quick-answer">
        <strong>TL;DR — </strong>
        Searches for “Foundry codes” almost always mean celebration rewards,
        growth mail, and login gifts on the new server — not a second coupon
        list. Redeemable coupon strings always go through{' '}
        <Link href="/codes/">the codes page / STOVE coupon form</Link>.
      </p>
      <h2>Celebration rewards (Foundry server)</h2>
      <p>
        Official Foundry notices describe free Covenant summons, growth packs,
        Guild War windows, and Rank 70 milestones. Claim only what the in-game
        mailbox and event UI show. Dated calendar detail stays on{' '}
        <Link href="/foundry/">/foundry/</Link>.
      </p>
      <h2>Coupon codes (account-wide)</h2>
      <p>
        Smilegate coupon codes are entered on the official STOVE coupon page.
        Steam clients still use that STOVE membership. This page does not keep a
        second active list. The only official coupon currently cited on this
        site is <code>E7_12PSYKE10</code>, from the official{' '}
        <ExternalLink href="https://page.onstove.com/epicseven/global/view/14660637">
          12/2 (Wed) Developer&apos;s Express Mail
        </ExternalLink>
        . Official period: 12/2 (Wed) 10:30 – 2/11 (Thu) 02:59 UTC (that 2/11
        is 2027-02-11). Redeem steps, mailbox notes, and the in-game banner
        Known Issues note are on{' '}
        <Link href="/codes/#active">the codes page</Link>. Official registration:{' '}
        <ExternalLink href="https://epic7.onstove.com/en/coupon">
          epic7.onstove.com/en/coupon
        </ExternalLink>
        . No extra Foundry-only coupon strings are added here.
      </p>
      <p>
        This page never publishes, sells, or invents Foundry coupon strings.
      </p>
      <ul className="sources">
        <li>
          <ExternalLink href={OFFICIAL.stoveFoundry}>
            STOVE · Foundry celebration notice
          </ExternalLink>
        </li>
        <li>
          <ExternalLink href="https://epic7.onstove.com/en/coupon">
            Official coupon page
          </ExternalLink>
        </li>
      </ul>
    </PageShell>
  );
}
