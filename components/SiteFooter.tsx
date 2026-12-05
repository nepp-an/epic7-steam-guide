import Link from 'next/link';
import { BRAND, OFFICIAL, type Locale, localizedPath } from '@/lib/site';
import { FOOTER } from '@/lib/i18n/ui';

export function SiteFooter({ locale = 'en' }: { locale?: Locale }) {
  const t = FOOTER[locale];
  return (
    <footer className="site-footer">
      <p>
        <strong>{BRAND}</strong> {t.blurb}
      </p>
      <p className="footer-links">
        <Link href={localizedPath(locale, '/privacy/')}>{t.privacy}</Link>
        {' · '}
        <Link href={localizedPath(locale, '/terms/')}>{t.terms}</Link>
        {' · '}
        <Link href={localizedPath(locale, '/contact/')}>{t.contact}</Link>
        {' · '}
        <Link href={localizedPath(locale, '/about/')}>{t.about}</Link>
        {locale === 'en' ? (
          <>
            {' · '}
            <Link href="/heroes/">Heroes</Link>
            {' · '}
            <Link href="/codes/">Codes</Link>
            {' · '}
            <Link href="/damage-calculator/">Damage calculator</Link>
            {' · '}
            <Link href="/tier-list/">Tier list</Link>
            {' · '}
            <Link href="/foundry/server/">Foundry server</Link>
            {' · '}
            <Link href="/gear-score-calculator/">Gear score calculator</Link>
            {' · '}
            <Link href="/hero-builds/">Hero builds</Link>
            {' · '}
            <Link href="/team-builder/">Team builder</Link>
            {' · '}
            <Link href="/summon-calculator/">Summon calculator</Link>
            {' · '}
            <Link href="/steam-beginner/">Steam beginner</Link>
            {' · '}
            <Link href="/steam-vs-mobile/">Steam vs mobile</Link>
            {' · '}
            <Link href="/epic-road/">Epic Road</Link>
            {' · '}
            <Link href="/e7wc-2026-grand-final/">E7WC 2026 Grand Final</Link>
            {' · '}
            <Link href="/call-of-chaos/">Call of Chaos</Link>
          </>
        ) : null}
        {' · '}
        <a href={OFFICIAL.steamStore} rel="noopener noreferrer" target="_blank">
          {t.steam}
        </a>
        {' · '}
        <a
          href={OFFICIAL.stoveSteamFaq}
          rel="noopener noreferrer"
          target="_blank"
        >
          {t.faq}
        </a>
      </p>
      <p className="footer-meta">{t.meta}</p>
    </footer>
  );
}
