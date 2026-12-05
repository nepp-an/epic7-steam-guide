import { LocaleLink as L } from '@/components/LocaleLink';
import { ExternalLink } from '@/components/ExternalLink';
import { GROWTH_COPY, type GrowthLocale } from '@/lib/i18n/growth';
import { FoundryUpcomingEventsNote } from '@/components/pages/ActiveEventRoutes';
import { FoundryClaimWindowsNote } from '@/components/pages/ClaimWindows';
import { OFFICIAL } from '@/lib/site';

type GrowthHome = (typeof GROWTH_COPY)[GrowthLocale] & {
  homeGuideH2?: string;
  homeGuide?: readonly string[];
  homeGuideLinks?: readonly (readonly [string, string])[];
};

export function GrowthHomePaths({ locale }: { locale: GrowthLocale }) {
  const c = GROWTH_COPY[locale] as GrowthHome;
  return (
    <section id="choose-task" aria-labelledby="choose-task-title">
      <h2 id="choose-task-title">{c.homeTitle}</h2>
      <p className="quick-answer">{c.homeAnswer}</p>
      <div className="task-grid">
        {c.paths.map(([title, body, href]) => (
          <L key={href} locale={locale} href={href} className="hub-card task-route">
            <strong>{title} →</strong>
            <span>{body}</span>
          </L>
        ))}
      </div>
      {c.homeGuide && c.homeGuideLinks ? (
        <div className="home-guide" aria-labelledby="home-guide-h2">
          <h2 id="home-guide-h2">{c.homeGuideH2}</h2>
          {c.homeGuide.map((p) => (
            <p key={p.slice(0, 48)}>{p}</p>
          ))}
          <ul className="home-guide-links">
            {c.homeGuideLinks.map(([href, label]) => (
              <li key={href}>
                <L locale={locale} href={href}>
                  {label}
                </L>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {locale === 'en' ? <EnglishGuideGroups /> : null}
    </section>
  );
}


const EN_GROUPS = [
  {
    id: 'transfer-steam',
    title: 'Transfer & Steam',
    links: [
      ['/steam-transfer/', 'STOVE ↔ Steam transfer'],
      ['/transfer-vs-foundry/', 'Transfer vs Foundry'],
      ['/wrong-bind/', 'Wrong bind / empty Steam account'],
      ['/already-registered/', 'Already registered / greyed Transfer'],
      ['/demo-delete-warning/', 'Demo progress deleted warning'],
      ['/steam-notes/', 'Steam client tips'],
      ['/steam-beginner/', 'Steam beginner path'],
      ['/steam-vs-mobile/', 'Steam vs mobile'],
      ['/download/', 'Download / store entry'],
      ['/faq/', 'FAQ'],
      ['/summon-calculator/', 'Summon calculator'],
    ],
  },
  {
    id: 'foundry-guides',
    title: 'Foundry',
    links: [
      ['/foundry/', 'Foundry calendar hub'],
      ['/foundry/server/', 'Foundry server overview'],
      ['/foundry/reroll/', 'Foundry reroll'],
      ['/foundry/best-starters/', 'Foundry best starters'],
      ['/foundry/codes/', 'Foundry codes vs rewards'],
      ['/quests/', 'Quests / claim checklist'],
      ['/case-files/', 'Case Files'],
      ['/call-of-chaos/', 'Call of Chaos'],
      ['/epic-road/', 'Epic Road'],
      ['/secret-rabbit-hole/', 'Secret Rabbit Hole'],
      ['/banners/', 'Banners'],
      ['/updates/', 'Updates'],
      ['/maintenance/', 'Maintenance'],
      ['/e7wc-2026-grand-final/', 'E7WC 2026 Grand Final'],
    ],
  },
  {
    id: 'evergreen-guides',
    title: 'Evergreen guides',
    links: [
      ['/heroes/', 'Hero directory'],
      ['/codes/', 'Redeem codes'],
      ['/damage-calculator/', 'Damage calculator'],
      ['/tier-list/', 'Tier list sources'],
      ['/hero-builds/', 'Hero builds library'],
      ['/gear-score-calculator/', 'Gear score calculator'],
      ['/team-builder/', 'Team builder'],
      ['/about/', 'About'],
      ['/contact/', 'Contact'],
      ['/privacy/', 'Privacy'],
      ['/terms/', 'Terms'],
    ],
  },
] as const;

function EnglishGuideGroups() {
  return (
    <nav className="guide-groups" aria-label="Transfer, Foundry, and evergreen guides" id="guide-groups">
      <h2>Browse by topic</h2>
      <p className="muted">
        Every English guide is within two clicks of home: open a group, then a page.
        Character pages hang under the hero directory.
      </p>
      <div className="task-grid">
        {EN_GROUPS.map((group) => (
          <article key={group.id} className="card" id={group.id}>
            <h3>{group.title}</h3>
            <ul>
              {group.links.map(([href, label]) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </nav>
  );
}

export function FoundryActionRoutes({ locale }: { locale: GrowthLocale }) {
  const c = GROWTH_COPY[locale];
  return (
    <section id="today" aria-labelledby="foundry-next-action">
      <h2 id="foundry-next-action">{c.routeTitle}</h2>
      <div className="task-grid">
        {(['today', 'week', 'next'] as const).map((group) => (
          <article key={group} className="card task-card">
            <h3>{c[group]}</h3>
            <ul>
              {c.tasks
                .filter((task) => task[1] === group)
                .map((task) => (
                  <li key={task[0]}>
                    <L locale={locale} href={`/quests/#task-${task[0]}`}>
                      {task[2]}
                    </L>
                    <p>{task[4]}</p>
                    <p className="muted">{task[5]}</p>
                  </li>
                ))}
            </ul>
          </article>
        ))}
      </div>
      <p className="schedule-note">{c.schedule}</p>
      <p>
        {c.mode}
        {locale === 'en' ? (
          <>
            {' '}
            Windows, Season Heroes, and ranking rewards are on the{' '}
            <a href="/call-of-chaos/">Call of Chaos Season 2</a> page.
          </>
        ) : null}
      </p>
      {locale === 'en' ? (
        <p className="schedule-note">
          A limited check-in event,{' '}
          <a href="/epic-road/">Epic Road and Record of the Journey</a>, is also open through 10 Dec
          2026, 02:59 UTC.
        </p>
      ) : null}
      <FoundryClaimWindowsNote locale={locale} />
      <FoundryUpcomingEventsNote locale={locale} />
      <p>
        <ExternalLink href="https://store.steampowered.com/news/app/5019180/view/1848664643349012">
          Steam — Foundry Guild War (11/07)
        </ExternalLink>
        {' · '}
        <ExternalLink href={OFFICIAL.stoveVersion87Update}>STOVE — 11/19</ExternalLink>
      </p>
    </section>
  );
}
