import { EvergreenJump, FoundryRoadmap, SteamSymptomNavigator } from './EvergreenRoutes';
import { GrowthHomePaths, FoundryActionRoutes } from '@/components/pages/GrowthRoutes';
import { EnglishLimitedEventCards } from '@/components/pages/EnglishLimitedWindows';
import { ActiveEventRoutes, PalaceMaidBannerNote, PalaceMaidRabbitNote } from '@/components/pages/ActiveEventRoutes';
import { ClaimWindows } from '@/components/pages/ClaimWindows';
import { isActiveEventsLocale } from '@/lib/i18n/activeEvents';
import { TaskChecklist } from '@/components/TaskChecklist';
import { GROWTH_COPY, isGrowthLocale } from '@/lib/i18n/growth';
import { HERO_PAGES } from '@/lib/hero-directory';
import Link from 'next/link';
import { AdBanner468 } from '@/components/AdBanner468';
import { WebPageJsonLd } from '@/components/JsonLd';
import { Checklist, QuestChecklist } from '@/components/Checklist';
import { ExternalLink } from '@/components/ExternalLink';
import { IndepNotice } from '@/components/IndepNotice';
import { PageShell } from '@/components/PageShell';
import { isCaseFilesLocale } from '@/components/pages/CaseFilesView';
import { CONTENT } from '@/lib/i18n/content';
import { FOOTER } from '@/lib/i18n/ui';
import { CHECKLIST_COPY } from '@/lib/i18n/checklists';
import { CORE_DEEPEN, type DeepenBlock } from '@/lib/i18n/coreDeepen';
import {
  FOUNDRY_VERIFIED,
  FOUNDRY_VERIFIED_DATE,
  FOUNDRY_VERIFIED_DATE_BATCH1,
  HEROES_VERIFIED,
  HOME_VERIFIED,
  ROLE_CHIPS,
  START5,
  TRANSFER_EN_FIRST_SCREEN_VERIFIED_DATE,
  TRANSFER_VERIFIED,
  VERIFIED_DATE,
  type LineSeg,
  type VerifiedCopy,
} from '@/lib/i18n/nextCut';
import {
  BANNERS_SUPPLEMENT,
  FAQ_EXTRA,
  FAQ_GROUPS,
  MAINTENANCE_SUPPLEMENT,
  RABBIT_SUPPLEMENT,
  UPDATES_SUPPLEMENT,
  type SupplementSection,
} from '@/lib/i18n/supplement';
import {
  AS_OF,
  CONTACT_PRIVACY,
  LOCALES,
  OFFICIAL,
  STEAM_TIER_PATHS,
  TARGET_DOMAIN,
  type Locale,
  localizedPath,
} from '@/lib/site';
import {
  TIER_HEROES,
  TIER_LIST_COPY,
  type TierHero,
} from '@/lib/i18n/tier-list';

function L({
  locale,
  href,
  children,
  className,
}: {
  locale: Locale;
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link href={localizedPath(locale, href)} className={className}>
      {children}
    </Link>
  );
}

// Case Files exists only in English. Say so in each locale's own language
// instead of linking to a localized route that would 404.
const ENGLISH_LABEL: Record<Locale, string> = {
  en: 'English',
  ko: '영어',
  ja: '英語',
  'zh-tw': '英文',
  th: 'ภาษาอังกฤษ',
  es: 'inglés',
  pt: 'inglês',
  de: 'Englisch',
  fr: 'anglais',
  pl: 'angielski',
};

function Diagram({
  nodes,
  aria,
}: {
  nodes: readonly string[];
  aria: string;
}) {
  return (
    <div className="diagram" aria-label={aria}>
      {nodes.map((n, i) => (
        <span key={n} style={{ display: 'contents' }}>
          {i > 0 && (
            <span className="arrow" aria-hidden="true">
              →
            </span>
          )}
          <div className="node">{n}</div>
        </span>
      ))}
    </div>
  );
}

function FaqJsonLd({ faqs }: { faqs: readonly (readonly [string, string])[] }) {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
    />
  );
}

function quickAnswerLabel(locale: Locale) {
  // English: no "In short." prefix — Google often pulls it as the SERP snippet lead.
  return locale === 'en' ? '' : 'TL;DR — ';
}

function QuickAnswer({
  text,
  locale,
  rich = false,
}: {
  text: string;
  locale: Locale;
  rich?: boolean;
}) {
  const label = quickAnswerLabel(locale);
  return (
    <p className="quick-answer">
      {label ? <strong>{label}</strong> : null}
      {rich ? <RichInline locale={locale} marked={text} /> : text}
    </p>
  );
}

function LastVerified({
  copy,
  date = VERIFIED_DATE,
}: {
  copy: VerifiedCopy;
  date?: string;
}) {
  return (
    <p className="last-verified">
      {copy.before}
      <time dateTime={date}>{date}</time>
      {copy.after}
    </p>
  );
}

function RichLine({
  locale,
  segs,
}: {
  locale: Locale;
  segs: readonly LineSeg[];
}) {
  return (
    <>
      {segs.map(([text, href], i) => {
        if (!href) return <span key={i}>{text}</span>;
        if (href.startsWith('#')) {
          return (
            <a key={i} href={href}>
              {text}
            </a>
          );
        }
        return (
          <L key={i} locale={locale} href={href}>
            {text}
          </L>
        );
      })}
    </>
  );
}

/** Intrinsic sizes for CLS — keep in sync with public/images/*.webp */
const IMAGE_SIZE: Record<string, readonly [number, number]> = {
  '/images/diagram-demo-delete.webp': [1100, 300],
  '/images/diagram-demo-dodont.webp': [1100, 300],
  '/images/diagram-foundry-calendar.webp': [1100, 420],
  '/images/diagram-foundry-milestones.webp': [1100, 280],
  '/images/diagram-foundry-vs-transfer.webp': [1100, 300],
  '/images/diagram-heroes-compare.webp': [1100, 320],
  '/images/diagram-heroes-groups.webp': [1100, 360],
  '/images/diagram-heroes-path.webp': [1100, 260],
  '/images/diagram-heroes.webp': [960, 220],
  '/images/diagram-home-path.webp': [1100, 320],
  '/images/diagram-quests-foundry-delta.webp': [1100, 300],
  '/images/diagram-quests-priority.webp': [1100, 280],
  '/images/diagram-quests.webp': [960, 280],
  '/images/diagram-steam-bind.webp': [1100, 280],
  '/images/diagram-steam-notes.webp': [1100, 300],
  '/images/diagram-transfer-decision.webp': [1100, 360],
  '/images/diagram-transfer.webp': [1100, 320],
  '/images/diagram-uncheater.webp': [1100, 300],
  '/images/steam-capsule.webp': [231, 87],
  '/images/steam-header.webp': [460, 215],
  '/images/steam-ss-battle.webp': [960, 540],
  '/images/steam-ss-heroes.webp': [960, 540],
  '/images/steam-ss-world.webp': [600, 338],
  '/images/avatars/ras.webp': [160, 160],
  '/images/avatars/mercedes.webp': [160, 160],
  '/images/avatars/aither.webp': [160, 160],
  '/images/avatars/judith.webp': [160, 160],
  '/images/avatars/angelic-montmorancy.webp': [160, 160],
  '/images/avatars/falconer-kluri.webp': [160, 160],
  '/images/avatars/commander-lorina.webp': [160, 160],
  '/images/avatars/alexa.webp': [160, 160],
  '/images/avatars/furious.webp': [160, 160],
  '/images/avatars/silk.webp': [160, 160],
  '/images/avatars/vildred.webp': [160, 160],
  '/images/avatars/luna.webp': [160, 160],
};

function elementChipClass(el: string): string {
  const key = el.trim().toLowerCase();
  if (key === 'fire') return 'chip chip-fire';
  if (key === 'ice') return 'chip chip-ice';
  if (key === 'earth') return 'chip chip-earth';
  if (key === 'light') return 'chip chip-light';
  if (key === 'dark') return 'chip chip-dark';
  return 'chip chip-role';
}

function prioClass(p: string): string {
  const key = p.trim().toLowerCase();
  if (key === 'high') return 'prio-bar prio-high';
  if (key === 'later') return 'prio-bar prio-later';
  return 'prio-bar prio-mid';
}

function prioLabel(
  p: string,
  labels: { high: string; mid: string; later: string },
): string {
  const key = p.trim().toLowerCase();
  if (key === 'high') return labels.high;
  if (key === 'later') return labels.later;
  return labels.mid;
}

type HeroRow = readonly [
  string,
  string,
  string,
  string,
  string,
  string,
  string,
];

function heroesInGroup(rows: readonly HeroRow[], group: string): HeroRow[] {
  return rows.filter((r) => r[5] === group);
}

const RENDERED_HERO_GROUPS = new Set(['tutorial', 'specialty', 'farmer']);

// These three heroes only lose their rendered id={slug} card when a locale's
// group key is translated away from the three keys HeroesView renders. Link
// them to the real section that already names them rather than to a missing
// fragment. Locales that render the cards keep their per-hero fragment.
const HERO_FRAGMENT_FALLBACKS: Record<string, string> = {
  'angelic-montmorancy': 'specialty-change',
  'falconer-kluri': 'specialty-change',
  'commander-lorina': 'specialty-change',
};

function heroFragment(locale: Locale, slug: string): string {
  const fallback = HERO_FRAGMENT_FALLBACKS[slug];
  if (!fallback) return slug;
  const rows = CONTENT['/heroes/'][locale].heroes as unknown as HeroRow[];
  const row = rows.find((r) => r[0] === slug);
  return row && RENDERED_HERO_GROUPS.has(row[5]) ? slug : fallback;
}

function roleChipsFor(slug: string) {
  const chips = ROLE_CHIPS[slug];
  if (!chips || chips.length < 1 || chips.length > 2) {
    throw new Error(`Hero card ${slug} needs 1–2 role chips`);
  }
  return chips;
}


function Fig({
  src,
  alt,
  credit,
}: {
  src: string;
  alt: string;
  credit?: string;
}) {
  const [w, h] = IMAGE_SIZE[src] ?? [960, 540];
  const isDiagram = src.includes('/diagram-');
  return (
    <figure className={`site-fig ${isDiagram ? 'site-fig--diagram' : 'site-fig--photo'}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={w} height={h} loading="lazy" />
      {credit ? <figcaption className="muted">{credit}</figcaption> : null}
    </figure>
  );
}

function DeepBlock({
  locale,
  h2,
  paras,
}: {
  locale: Locale;
  h2: string;
  paras: readonly string[];
}) {
  return (
    <section>
      <h2>{h2}</h2>
      {paras.map((para) => (
        <p key={para.slice(0, 32)}>
          <RichInline locale={locale} marked={para} />
        </p>
      ))}
    </section>
  );
}

function CoreDeepenSection({
  locale,
  path,
}: {
  locale: Locale;
  path: keyof typeof CORE_DEEPEN;
}) {
  const block = CORE_DEEPEN[path]?.[locale] as DeepenBlock | undefined;
  if (!block) return null;
  return (
    <section className="core-deepen">
      <h2>{block.h2}</h2>
      {block.lead ? (
        <p>
          <RichInline locale={locale} marked={block.lead} />
        </p>
      ) : null}
      {block.cards?.map((card) => (
        <div key={card.title} className="card">
          <h3>{card.title}</h3>
          <p>
            <RichInline locale={locale} marked={card.body} />
          </p>
        </div>
      ))}
      {block.steps && block.steps.length > 0 ? (
        <ol className="steps">
          {block.steps.map((step) => (
            <li key={step.slice(0, 40)}>
              <RichInline locale={locale} marked={step} />
            </li>
          ))}
        </ol>
      ) : null}
      {block.limits && block.limits.length > 0 ? (
        <ul>
          {block.limits.map((item) => (
            <li key={item.slice(0, 40)}>
              <RichInline locale={locale} marked={item} />
            </li>
          ))}
        </ul>
      ) : null}
      {block.sources && block.sources.length > 0 ? (
        <ul className="sources">
          {block.sources.map(([href, label, date]) => (
            <li key={href}>
              <ExternalLink href={href}>{label}</ExternalLink>
              {date ? ` — ${date}` : null}
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

function FaqBlock({
  locale,
  h2,
  faqs,
}: {
  locale: Locale;
  h2: string;
  faqs: readonly (readonly [string, string])[];
}) {
  return (
    <section className="faq">
      <h2>{h2}</h2>
      {faqs.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <FaqRich locale={locale} marked={a} />
        </details>
      ))}
    </section>
  );
}

/** Late-2026 on-page additions for the thinnest content pages. */
function SupplementSections({
  sections,
}: {
  sections: readonly SupplementSection[];
}) {
  return (
    <>
      {sections.map((s) => (
        <section key={s.h2}>
          <h2>{s.h2}</h2>
          <p>{s.intro}</p>
          <ul>
            {s.bullets.map((b) => (
              <li key={b.slice(0, 48)}>{b}</li>
            ))}
          </ul>
          {s.source ? (
            <p className="sources">
              <ExternalLink href={s.source.href}>{s.source.label}</ExternalLink>
            </p>
          ) : null}
        </section>
      ))}
    </>
  );
}

/**
 * FAQ hub answers may mark one phrase as a link: [[label|/path/]] or
 * [[label|https://…]]. Visible text drops the markup; JSON-LD uses the same
 * plain string (paths stay as text, not HTML).
 */
function faqPlain(marked: string): string {
  return marked.replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, '$1');
}

// /tier-list/ is the English resource page. The locale /{locale}/tier-list/
// route is a different Steam build guide, so these wiki links must not be
// localized to the reader's current locale.
const ENGLISH_ONLY_PATHS = new Set(['/tier-list/']);

function richParts(locale: Locale, marked: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const re = /\[\[([^|\]]+)\|([^\]]+)\]\]/g;
  let last = 0;
  let key = 0;
  let match: RegExpExecArray | null;
  while ((match = re.exec(marked))) {
    if (match.index > last) {
      nodes.push(<span key={key++}>{marked.slice(last, match.index)}</span>);
    }
    const label = match[1];
    const href = match[2];
    if (href.startsWith('https://') || href.startsWith('http://')) {
      nodes.push(
        <ExternalLink key={key++} href={href}>
          {label}
        </ExternalLink>,
      );
    } else if (href.startsWith('#')) {
      // Wiki links to a same-page section must stay on this page, not become
      // /{locale}/#id (which points at the home page and loses the target).
      nodes.push(
        <a key={key++} href={href}>
          {label}
        </a>,
      );
    } else if (href === '/case-files/') {
      // ko / zh-tw / th have full pages. Other locales stay on the English URL.
      if (isCaseFilesLocale(locale)) {
        nodes.push(
          <L key={key++} locale={locale} href={href}>
            {label}
          </L>,
        );
      } else {
        nodes.push(
          <Link key={key++} href={href}>
            {label}
          </Link>,
        );
      }
    } else if (ENGLISH_ONLY_PATHS.has(href)) {
      nodes.push(
        <Link key={key++} href={href}>
          {label}
        </Link>,
      );
    } else {
      nodes.push(
        <L key={key++} locale={locale} href={href}>
          {label}
        </L>,
      );
    }
    last = match.index + match[0].length;
  }
  if (last < marked.length) {
    nodes.push(<span key={key++}>{marked.slice(last)}</span>);
  }
  return nodes;
}

function FaqRich({ locale, marked }: { locale: Locale; marked: string }) {
  return <p>{richParts(locale, marked)}</p>;
}

function RichInline({ locale, marked }: { locale: Locale; marked: string }) {
  return <>{richParts(locale, marked)}</>;
}

const COMMENT_EVENT_ANCHOR = 'celebrate-3000-comment';
const CARROT_EVENT_ANCHOR = 'gather-carrots';
const EVENT_ANCHOR_STYLE = { scrollMarginTop: '8rem' } as const;

/** Render [[label|href]] only. Leave every other bullet as text — no URL autolink. */
function MarkedBullet({ locale, text }: { locale: Locale; text: string }) {
  if (!text.includes('[[')) return text;
  return <RichInline locale={locale} marked={text} />;
}

function updatesEventAnchor(bullets: readonly string[]): string | undefined {
  const blob = bullets.join('\n');
  if (blob.includes('/view/14628607')) return COMMENT_EVENT_ANCHOR;
  if (blob.includes('/view/14606362')) return CARROT_EVENT_ANCHOR;
  return undefined;
}

function questEventAnchor(text: string): string | undefined {
  if (text.includes('/view/14628607')) return COMMENT_EVENT_ANCHOR;
  if (text.includes(`#${CARROT_EVENT_ANCHOR}`)) return CARROT_EVENT_ANCHOR;
  return undefined;
}

const GW_LINK: Record<Locale, string> = {
  "en": "Guild War on Foundry",
  "ko": "파운드리 길드전",
  "ja": "ファウンドリのギルド戦",
  "zh-tw": "Foundry 公會戰",
  "th": "Guild War บน Foundry",
  "es": "Guild War en Foundry",
  "pt": "Guild War no Foundry",
  "de": "Guild War auf Foundry",
  "fr": "Guild War sur Foundry",
  "pl": "Guild War na Foundry"
};

const TIER_LINK_LABEL: Record<Locale, string> = {
  "en": "Tier list — Steam/transfer lens",
  "ko": "티어표 — Steam/이전 관점",
  "ja": "ティア表 — Steam/引き継ぎ視点",
  "zh-tw": "節奏榜 — Steam／轉移視角",
  "th": "จัดอันดับ — มุมมอง Steam/โอนบัญชี",
  "es": "Tier list — enfoque Steam/transferencia",
  "pt": "Lista de tiers — foco Steam/transferência",
  "de": "Tier-Liste — Steam-/Transfer-Perspektive",
  "fr": "Liste de tiers — approche Steam/transfert",
  "pl": "Lista tierów — ujęcie Steam/transfer"
};

const HUB_OPEN: Record<Locale, string> = {
  en: "Open guide →",
  ko: "가이드 열기 →",
  ja: "ガイドを開く →",
  "zh-tw": "開啟指南 →",
  th: "เปิดคู่มือ →",
  es: "Abrir guía →",
  pt: "Abrir guia →",
  de: "Guide öffnen →",
  fr: "Ouvrir le guide →",
  pl: "Otwórz poradnik →"
};

const HOME_FAQ_HREFS = [
  '/steam-transfer/',
  '/steam-transfer/',
  '/foundry/',
  '/demo-delete-warning/',
] as const;

/** Strip [[label|href]] markup before passing copy to a plain-text checklist. */
function stripMarked(text: string): string {
  return text.replace(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g, "$1");
}

const TIER_AVATAR_ALT: Record<Locale, string> = {
  "en": " — self-drawn element-colour avatar (not official art)",
  "ko": " — 자작 속성색 아바타(공식 아트 아님)",
  "ja": " — 自作属性色アバター（公式アートではありません）",
  "zh-tw": " — 自繪屬性色頭像（非官方立繪）",
  "th": " — อวตารสีตามธาตุที่วาดเอง (ไม่ใช่ภาพทางการ)",
  "es": " — avatar propio con colores de elemento (no es arte oficial)",
  "pt": " — avatar de cor de elemento desenhado por nós (não é arte oficial)",
  "de": " — selbst gezeichneter Elementarfarben-Avatar (keine offizielle Art)",
  "fr": " — avatar dessiné par nos soins aux couleurs de l’élément (pas un visuel officiel)",
  "pl": " — ręcznie rysowany awatar w kolorach żywiołu (nieoficjalny art)"
};

export function HomeView({ locale }: { locale: Locale }) {
  const c = CONTENT['/'][locale];
  const isPl = locale === 'pl';
  return (
    <PageShell locale={locale} path="/">
      <WebPageJsonLd name={c.h1} description={c.meta} path="/" locale={locale} />
      <FaqJsonLd faqs={c.faqs} />
      <section className="hero">
        <h1>{c.h1}</h1>
        {!isGrowthLocale(locale) && <><p className="quick-answer">
          <strong>TL;DR — </strong>
          <RichInline locale={locale} marked={c.answer} />
        </p>
        <p>{c.hero}</p>
        <div className="cta-row">
          <ExternalLink href={OFFICIAL.steamStore} className="btn btn-primary">
            {c.cta_store}
          </ExternalLink>
          <L locale={locale} href="/download/">
            <span className="btn btn-secondary">{c.cta_dl}</span>
          </L>
          <L locale={locale} href="/steam-transfer/">
            <span className="btn btn-secondary">{c.cta_tr}</span>
          </L>
          <L locale={locale} href="/foundry/">
            <span className="btn btn-secondary">{c.cta_fd}</span>
          </L>
          {isCaseFilesLocale(locale) ? (
            <L locale={locale} href="/case-files/">
              <span className="btn btn-secondary">{c.cta_cf}</span>
            </L>
          ) : (
            <Link href="/case-files/">
              <span className="btn btn-secondary">
                {c.cta_cf}
                {` (${ENGLISH_LABEL[locale]})`}
              </span>
            </Link>
          )}
        </div></>}
        {isGrowthLocale(locale) && <GrowthHomePaths locale={locale} />}
      </section>
      <IndepNotice locale={locale} />
      <AdBanner468 />
      <div className="kpi-strip" aria-label={isPl ? 'Najważniejsze informacje' : 'Hub highlights'}>
        <span className="chip chip-dark">{isPl ? 'Aplikacja Steam 5019180' : 'Steam app 5019180'}</span>
        <span className="chip chip-light">Foundry → 2026-12-31</span>
        {isPl ? <span className="chip chip-ice">Niezależny poradnik</span> : null}
        <span className="chip chip-fire">{isPl ? 'Potwierdź na STOVE' : 'Verify on STOVE'}</span>
        <span className="chip chip-earth">{c.kpi_covenant}</span>
      </div>
      {!isGrowthLocale(locale) && <LastVerified copy={HOME_VERIFIED[locale]} />}
      {!isGrowthLocale(locale) && <section className="hub-section" aria-labelledby="hub-cards-h2">
        <h2 id="hub-cards-h2">{c.hubs_h2}</h2>
        {(() => {
          const dl = CONTENT['/download/'][locale] as { h1: string; lead: string; hub_blurb?: string };
          const byHref = new Map(c.hubs.map((h) => [h[0], h] as const));
          const primary = [
            byHref.get('/steam-transfer/'),
            byHref.get('/foundry/'),
            [
              '/download/',
              dl.h1,
              dl.hub_blurb ?? dl.lead,
              '',
            ] as const,
          ].filter(Boolean) as readonly (readonly string[])[];
          const primaryHrefs = new Set(primary.map((h) => h[0]));
          const secondary = c.hubs.filter(([href]) => !primaryHrefs.has(href));
          return (
            <>
              <div className="hub-grid hub-grid-primary">
                {primary.map(([href, title, blurb, img]) => (
                  <L
                    key={href}
                    locale={locale}
                    href={href}
                    className="hub-card hub-card-primary"
                  >
                    {img ? (
                      <>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={img}
                          alt={
                            img === '/images/diagram-transfer.webp'
                              ? c.img_transfer_alt
                              : ''
                          }
                          width={IMAGE_SIZE[img]?.[0] ?? 1100}
                          height={IMAGE_SIZE[img]?.[1] ?? 300}
                          loading="lazy"
                        />
                      </>
                    ) : null}
                    <div className="hub-card-body">
                      <strong>{title}</strong>
                      <span>{blurb}</span>
                      <span className="hub-card-cta">
                        {href === '/steam-transfer/'
                          ? c.cta_tr
                          : href === '/foundry/'
                            ? c.cta_fd
                            : c.cta_dl}{' '}
                        →
                      </span>
                    </div>
                  </L>
                ))}
              </div>
              {secondary.length > 0 ? (
                <ul className="hub-more">
                  {secondary.map(([href, title]) => (
                    <li key={href}>
                      <L locale={locale} href={href}>
                        {title}
                      </L>
                    </li>
                  ))}
                </ul>
              ) : null}
            </>
          );
        })()}
      </section>}
      <section className="start-5" aria-labelledby="get-started-h2">
        <h2 id="get-started-h2">{START5[locale].h2}</h2>
        <ol className="steps">
          {START5[locale].steps.map((segs, i) => (
            <li key={i}>
              <RichLine locale={locale} segs={segs} />
            </li>
          ))}
        </ol>
      </section>
      <section id="troubleshoot" className="faq">
        <h2>{c.trouble_h2}</h2>
        {c.trouble.map(([title, body]) => (
          <details key={title}>
            <summary>{title}</summary>
            <p>{body}</p>
          </details>
        ))}
      </section>
      <section id="faq" className="faq">
        <h2>{c.faq_h2}</h2>
        {c.faqs.map(([q, a], i) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
            <p>
              <L locale={locale} href={HOME_FAQ_HREFS[i] ?? '/faq/'}>
                {HUB_OPEN[locale]}
              </L>
            </p>
          </details>
        ))}
        <p>
          <L locale={locale} href="/faq/">
            {c.faq_more}
          </L>
        </p>
      </section>
      <section>
        <h2>{c.map_h2}</h2>
        <div className="card">
          <h3>{c.map_steam}</h3>
          <ul>
            {c.map_links_steam.map(([h, l]) => (
              <li key={h}>
                <L locale={locale} href={h}>
                  {l}
                </L>
              </li>
            ))}
          </ul>
          <h3>{c.map_foundry}</h3>
          <ul>
            {c.map_links_fd.map(([h, l]) => (
              <li key={h}>
                {h === '/case-files/' ? (
                  isCaseFilesLocale(locale) ? (
                    <L locale={locale} href="/case-files/">
                      {l}
                    </L>
                  ) : (
                    <Link href="/case-files/">{l}</Link>
                  )
                ) : (
                  <L locale={locale} href={h}>
                    {l}
                  </L>
                )}
              </li>
            ))}
          </ul>
          <h3>{c.map_ong}</h3>
          <ul>
            {c.map_links_ong.map(([h, l]) => (
              <li key={h}>
                <L locale={locale} href={h}>
                  {l}
                </L>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CoreDeepenSection locale={locale} path="/" />
      <section className="sources">
        <h2>{c.sources_h2}</h2>
        <ul>
          <li>
            <ExternalLink href={OFFICIAL.steamStore}>
              Steam — Epic Seven (app 5019180)
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href={OFFICIAL.stoveLaunch}>STOVE Launch</ExternalLink>
          </li>
          <li>
            <ExternalLink href={OFFICIAL.stoveSteamFaq}>
              STOVE Steam FAQ
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href={OFFICIAL.stoveFoundry}>
              STOVE Foundry
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href={OFFICIAL.stoveDemoDelete}>
              STOVE Demo deletion
            </ExternalLink>
          </li>
        </ul>
      </section>
    </PageShell>
  );
}

const DOWNLOAD_FOUNDRY_LABEL: Record<Locale, string> = {
  "en": "Foundry calendar",
  "ko": "파운드리 캘린더",
  "ja": "ファウンドリ日程",
  "zh-tw": "Foundry 日程",
  "th": "ปฏิทิน Foundry",
  "es": "Calendario de Foundry",
  "pt": "Calendário do Foundry",
  "de": "Foundry-Kalender",
  "fr": "Calendrier Foundry",
  "pl": "Kalendarz Foundry"
};

export function DownloadView({ locale }: { locale: Locale }) {
  const c = CONTENT['/download/'][locale] as typeof CONTENT['/download/']['en'] & {
    demo_h2?: string;
    demo?: readonly string[];
    anticheat_h2?: string;
    anticheat?: readonly string[];
    deep_h2?: string;
    deep?: readonly string[];
    link_transfer?: string;
    link_faq?: string;
    link_notes?: string;
    link_foundry?: string;
    link_demo?: string;
  };
  const faqs = c.faqs.map(([q, a]) => [q, faqPlain(a)] as const);
  return (
    <PageShell locale={locale} path="/download/">
      <WebPageJsonLd name={c.h1} description={c.meta} path="/download/" locale={locale} />
      <FaqJsonLd faqs={faqs} />
      <h1>{c.h1}</h1>
      <IndepNotice locale={locale} compact />
      <QuickAnswer text={c.answer} locale={locale} />
      <p>{c.lead}</p>
      <p>
        <ExternalLink href={OFFICIAL.steamStore} className="btn btn-outline">
          {c.cta}
        </ExternalLink>
      </p>
      <AdBanner468 />
      <h2>{c.before_h2}</h2>
      <Checklist
        items={c.steps.map(stripMarked)}
        doneText={CHECKLIST_COPY[locale].downloadDone}
        officialHref={OFFICIAL.steamStore}
        officialLabel="Steam app 5019180"
      />
      <h2>{c.after_h2}</h2>
      <ul>
        {c.after.map((s) => (
          <li key={s.slice(0, 24)}>
            <RichInline locale={locale} marked={s} />
          </li>
        ))}
      </ul>
      {c.demo_h2 && c.demo ? (
        <section>
          <h2>{c.demo_h2}</h2>
          {c.demo.map((para) => (
            <p key={para.slice(0, 32)}>
              <RichInline locale={locale} marked={para} />
            </p>
          ))}
        </section>
      ) : null}
      {c.anticheat_h2 && c.anticheat ? (
        <section>
          <h2>{c.anticheat_h2}</h2>
          {c.anticheat.map((para) => (
            <p key={para.slice(0, 32)}>
              <RichInline locale={locale} marked={para} />
            </p>
          ))}
        </section>
      ) : null}
      {c.deep_h2 && c.deep ? (
        <DeepBlock locale={locale} h2={c.deep_h2} paras={c.deep} />
      ) : null}
      <CoreDeepenSection locale={locale} path="/download/" />
      <h2>{c.refs_h2}</h2>
      <ul className="sources">
        <li>
          <ExternalLink href={OFFICIAL.steamStore}>Steam</ExternalLink>
        </li>
        <li>
          <ExternalLink href={OFFICIAL.stoveLaunch}>Launch</ExternalLink>
        </li>
        <li>
          <ExternalLink href={OFFICIAL.stoveSteamFaq}>Steam FAQ</ExternalLink>
        </li>
      </ul>
      <section className="faq">
        <h2>{c.faq_h2}</h2>
        {c.faqs.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <FaqRich locale={locale} marked={a} />
          </details>
        ))}
      </section>
      <h2>{c.related_h2}</h2>
      <ul>
        <li>
          <L locale={locale} href="/steam-transfer/">
            {c.link_transfer || 'STOVE↔Steam transfer guide'}
          </L>
        </li>
        <li>
          <L locale={locale} href="/faq/">
            {c.link_faq || 'Epic Seven Steam FAQ'}
          </L>
        </li>
        <li>
          <L locale={locale} href="/steam-notes/">
            {c.link_notes || 'Steam client notes'}
          </L>
        </li>
        <li>
          <L locale={locale} href="/foundry/">
            {c.link_foundry || DOWNLOAD_FOUNDRY_LABEL[locale]}
          </L>
        </li>
        <li>
          <L locale={locale} href="/demo-delete-warning/">
            {c.link_demo || 'Demo delete warning'}
          </L>
        </li>
      </ul>
    </PageShell>
  );
}

export function TransferView({ locale }: { locale: Locale }) {
  const c = CONTENT['/steam-transfer/'][locale];
  const faqs = c.faqs.map(([q, a]) => [q, faqPlain(a)] as const);
  return (
    <PageShell locale={locale} path="/steam-transfer/">
      <WebPageJsonLd name={c.h1} description={c.meta} path="/steam-transfer/" locale={locale} />
      <FaqJsonLd faqs={faqs} />
      <h1>{c.h1}</h1>
      <IndepNotice locale={locale} compact />
      <LastVerified
        copy={TRANSFER_VERIFIED[locale]}
        date={locale === 'en' ? TRANSFER_EN_FIRST_SCREEN_VERIFIED_DATE : VERIFIED_DATE}
      />
      <p className="quick-answer">
        {quickAnswerLabel(locale) ? <strong>{quickAnswerLabel(locale)}</strong> : null}
        <RichInline locale={locale} marked={c.answer} />
      </p>
      <p>{c.goal}</p>
      <AdBanner468 />
      <h2>{c.before_h2}</h2>
      <Checklist
        items={c.before}
        doneText={CHECKLIST_COPY[locale].transferDone}
        officialHref={OFFICIAL.stoveSteamFaq}
        officialLabel="STOVE Steam FAQ"
      />
      <Fig
        src="/images/diagram-transfer.webp"
        alt={c.img_alt}
        credit="Unofficial STOVE→Steam transfer diagram"
      />
      <Fig
        src="/images/diagram-transfer-decision.webp"
        alt={c.img_alt2}
        credit="Unofficial wrong-bind decision tree · epicsevensteam.com"
      />
      <Fig
        src="/images/steam-header.webp"
        alt={c.img_alt3}
        credit="Steam store header · app 5019180 · Steam CDN"
      />
      <Diagram nodes={c.diagram} aria={c.diagram_aria} />
      <h2>{c.rec_h2}</h2>
      <ol className="steps">
        {c.steps.map(([t, b], i) => (
          <li key={t}>
            <strong>{t}</strong> {b}
            {i === 3 ? (
              <>
                {' '}
                <L locale={locale} href="/download/">
                  {c.link_download}
                </L>
                . {c.demo_risk}{' '}
                <L locale={locale} href="/demo-delete-warning/">
                  {c.link_demo}
                </L>
                .
              </>
            ) : null}
          </li>
        ))}
      </ol>
      <h2>{c.conflict_h2}</h2>
      <div className="card warn">
        <p>{c.conflict_intro}</p>
        <ol>
          {c.conflict_steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <p className="muted">{c.conflict_note}</p>
        {locale === 'en' ? (
          <p>
            The full Convert steps are on the{' '}
            <a href="/wrong-bind/">wrong-bind recovery page</a>.
          </p>
        ) : null}
      </div>
      <h2 id="cooldown">{c.cooldown_h2}</h2>
      <div className="card warn">
        <p>{c.cooldown_lead}</p>
        <table className="data">
          <thead>
            <tr>
              {c.cooldown_th.map((t) => (
                <th key={t}>{t}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {c.cooldown_rows.map((row) => (
              <tr key={row[0]}>
                {row.map((cell) => (
                  <td key={cell}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="muted">{c.cooldown_note}</p>
        {locale === 'en' ? (
          <p>
            More on these two stuck-transfer messages is on the{' '}
            <a href="/already-registered/">already-registered and greyed-button page</a>.
          </p>
        ) : null}
      </div>
      <h2>{c.tree_h2}</h2>
      {c.tree.map(([h, body]) => (
        <div key={h} className="card">
          <h3>{h}</h3>
          <p>{body}</p>
        </div>
      ))}
      <h2>{c.vs_h2}</h2>
      <p>
        {c.vs}{' '}
        <L locale={locale} href="/foundry/">
          {c.link_foundry}
        </L>
        .
        {locale === 'en' ? (
          <>
            {' '}
            A dedicated comparison is on the{' '}
            <a href="/transfer-vs-foundry/">transfer vs Foundry page</a>.
          </>
        ) : null}
      </p>
      <h2>{c.cross_h2}</h2>
      <ul>
        <li>{c.cross[0]}</li>
        <li>
          {c.related_label}{' '}
          <L locale={locale} href="/demo-delete-warning/">
            {c.link_demo}
          </L>
          ,{' '}
          <L locale={locale} href="/steam-notes/">
            {c.link_notes}
          </L>
          ,{' '}
          <L locale={locale} href="/faq/">
            {c.link_faq}
          </L>
          ,{' '}
          <L locale={locale} href="/download/">
            {c.link_download}
          </L>
          .
        </li>
      </ul>
      <DeepBlock locale={locale} h2={c.deep_h2} paras={c.deep} />
      <CoreDeepenSection locale={locale} path="/steam-transfer/" />
      <section className="faq">
        <h2>{c.faq_h2}</h2>
        {c.faqs.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <FaqRich locale={locale} marked={a} />
            {locale === 'en' && q === 'STOVE says “already been registered” — what now?' ? (
              <p>
                The full steps are on the{' '}
                <a href="/already-registered/">already-registered and greyed-button page</a>.
              </p>
            ) : null}
            {locale === 'en' && q === 'What if Steam already made a new account?' ? (
              <p>
                The full steps are on the{' '}
                <a href="/wrong-bind/">wrong-bind recovery page</a>.
              </p>
            ) : null}
            {locale === 'en' && q === 'Does transfer move me onto Foundry?' ? (
              <p>
                A dedicated comparison is on the{' '}
                <a href="/transfer-vs-foundry/">transfer vs Foundry page</a>.
              </p>
            ) : null}
          </details>
        ))}
      </section>
      <h2>{c.src_h2}</h2>
      <ul className="sources">
        <li>
          <ExternalLink href={OFFICIAL.stoveSteamFaq}>Steam FAQ</ExternalLink>
        </li>
        <li>
          <ExternalLink href={OFFICIAL.stoveAccountTransferGuide}>
            Account conversion guide (view/14609690)
          </ExternalLink>
        </li>
        <li>
          <ExternalLink href={OFFICIAL.stoveLaunch}>Launch</ExternalLink>
        </li>
        <li>
          <ExternalLink href={OFFICIAL.steamStore}>Steam store</ExternalLink>
        </li>
        <li>
          <ExternalLink href={OFFICIAL.stoveDemoDelete}>
            STOVE demo deletion precaution
          </ExternalLink>
        </li>
      </ul>
    </PageShell>
  );
}

export function DemoView({ locale }: { locale: Locale }) {
  const c = CONTENT['/demo-delete-warning/'][locale];
  return (
    <PageShell locale={locale} path="/demo-delete-warning/">
      <WebPageJsonLd name={c.h1} description={c.meta} path="/demo-delete-warning/" locale={locale} />
      <FaqJsonLd faqs={c.faqs} />
      <h1>{c.h1}</h1>
      <IndepNotice locale={locale} compact />
      <h2>{locale === 'en' ? 'Quick answer' : 'TL;DR'}</h2>
      <p className="quick-answer">{c.answer}</p>
      <div className="card warn">
        <p>
          <strong>{c.warn_title}</strong> {c.warn}
        </p>
        <p>
          <ExternalLink href={OFFICIAL.stoveDemoDelete}>STOVE</ExternalLink>
        </p>
      </div>
      <AdBanner468 />
      <h2>{c.table_h2}</h2>
      <table className="data">
        <thead>
          <tr>
            {c.th.map((t) => (
              <th key={t}>{t}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {c.rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell) => (
                <td key={cell}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <h2>{c.do_h2}</h2>
      <ul>
        {c.dos.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <h2>{c.diff_h2}</h2>
      <p>{c.diff}</p>
      <ol>
        {c.diff_steps.map((s) => (
          <li key={s.slice(0, 40)}>{s}</li>
        ))}
      </ol>
      <DeepBlock locale={locale} h2={c.deep_h2} paras={c.deep} />
      <FaqBlock locale={locale} h2={c.faq_h2} faqs={c.faqs} />
      <h2>{c.related_h2}</h2>
      <ul>
        <li>
          <L locale={locale} href="/steam-transfer/">
            {c.link_transfer}
          </L>
        </li>
        <li>
          <L locale={locale} href="/steam-notes/">
            {c.link_notes}
          </L>
        </li>
        <li>
          <L locale={locale} href="/faq/">
            {c.link_faq}
          </L>
        </li>
        <li>
          <L locale={locale} href="/foundry/">
            {c.link_foundry}
          </L>
        </li>
      </ul>
    </PageShell>
  );
}

export function FaqView({ locale }: { locale: Locale }) {
  const c = CONTENT['/faq/'][locale];
  const dl = CONTENT['/download/'][locale];
  const allFaqs = [...c.faqs, ...FAQ_EXTRA[locale]];
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: allFaqs.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: faqPlain(a) },
    })),
  };
  return (
    <PageShell locale={locale} path="/faq/">
      <WebPageJsonLd name={c.h1} description={c.meta} path="/faq/" locale={locale} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <h1>{c.h1}</h1>
      <IndepNotice locale={locale} compact />
      <p className="quick-answer">
        {quickAnswerLabel(locale) ? <strong>{quickAnswerLabel(locale)}</strong> : null}
        <RichInline locale={locale} marked={c.answer} />
      </p>
      <Fig
        src="/images/diagram-transfer-decision.webp"
        alt={c.img_alt}
        credit="Unofficial FAQ flowchart · wrong bind, Convert the temporary account, then convert the original"
      />
      <p>{c.lead}</p>
      <AdBanner468 />
      <h2>{c.check_h2}</h2>
      <Checklist
        items={c.checks}
        doneText={CHECKLIST_COPY[locale].faqDone}
        officialHref={OFFICIAL.stoveSteamFaq}
        officialLabel="STOVE Steam FAQ"
      />
      {FAQ_GROUPS[locale].map((group) => (
        <section className="faq" key={group.h2}>
          <h2>{group.h2}</h2>
          <p>{group.intro}</p>
          {group.items.map((i) => {
            const [q, a] = allFaqs[i];
            return (
              <details key={q}>
                <summary>{q}</summary>
                <FaqRich locale={locale} marked={a} />
                {locale === 'en' &&
                (q.includes('already been registered') ||
                  q.includes('Transfer button greyed out')) ? (
                  <p>
                    The full steps are on the{' '}
                    <a href="/already-registered/">already-registered and greyed-button page</a>.
                  </p>
                ) : null}
                {locale === 'en' && q.includes('why a new Heir') ? (
                  <p>
                    More on an empty Steam account is on the{' '}
                    <a href="/wrong-bind/">wrong-bind recovery page</a>.
                  </p>
                ) : null}
                {locale === 'en' &&
                q === 'Can I play Foundry on Steam and continue on mobile?' ? (
                  <p>
                    A dedicated comparison of login transfer and Foundry is on the{' '}
                    <a href="/transfer-vs-foundry/">transfer vs Foundry page</a>.
                  </p>
                ) : null}
              </details>
            );
          })}
        </section>
      ))}
      <h2>{dl.related_h2}</h2>
      <ul>
        <li>
          <L locale={locale} href="/steam-transfer/">
            {dl.link_transfer}
          </L>
        </li>
        <li>
          <L locale={locale} href="/foundry/">
            {dl.link_foundry}
          </L>
        </li>
        <li>
          <L locale={locale} href="/download/">
            {dl.h1}
          </L>
        </li>
        <li>
          <L locale={locale} href="/steam-notes/">
            {dl.link_notes}
          </L>
        </li>
        <li>
          <L locale={locale} href="/demo-delete-warning/">
            {dl.link_demo}
          </L>
        </li>
        {locale === 'en' ? (
          <>
            <li>
              <a href="/already-registered/">Already registered or a greyed-out Transfer button</a>
            </li>
            <li>
              <a href="/wrong-bind/">Wrong-bind recovery: Steam opened a new account</a>
            </li>
            <li>
              <a href="/transfer-vs-foundry/">Transfer vs Foundry</a>
            </li>
          </>
        ) : null}
      </ul>
      <CoreDeepenSection locale={locale} path="/faq/" />
      <h2>{c.src_h2}</h2>
      <ul className="sources">
        <li>
          <ExternalLink href={OFFICIAL.stoveSteamFaq}>Steam FAQ</ExternalLink>
        </li>
        <li>
          <ExternalLink href={OFFICIAL.stoveFoundry}>Foundry</ExternalLink>
        </li>
        <li>
          <ExternalLink href={OFFICIAL.stoveDemoDelete}>Demo</ExternalLink>
        </li>
        <li>
          <ExternalLink href={OFFICIAL.steamStore}>Steam</ExternalLink>
        </li>
      </ul>
    </PageShell>
  );
}

export function SteamNotesView({ locale }: { locale: Locale }) {
  const c = CONTENT['/steam-notes/'][locale];
  return (
    <PageShell locale={locale} path="/steam-notes/">
      <FaqJsonLd faqs={c.faqs} />
      <h1>{c.h1}</h1>
      <IndepNotice locale={locale} compact />
      <QuickAnswer text={c.answer} locale={locale} />
      <Fig
        src="/images/diagram-uncheater.webp"
        alt={c.img_alt2}
        credit="Unofficial UNCHEATER triage · epicsevensteam.com"
      />
      <p>{c.lead}</p>
      <AdBanner468 />
      {isGrowthLocale(locale) && <SteamSymptomNavigator locale={locale} />}
      <h2>{c.acct_h2}</h2>
      <ul>
        {c.acct.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <h2>{c.bind_h2}</h2>
      <p>{c.bind_lead}</p>
      <h3>{c.bind_sym_h3}</h3>
      <ul>
        {c.bind_sym.map((s) => (
          <li key={s.slice(0, 40)}>{s}</li>
        ))}
      </ul>
      <h3>{c.bind_fix_h3}</h3>
      <p>
        {c.bind_fix}{' '}
        <L locale={locale} href="/steam-transfer/">
          {c.link_transfer}
        </L>
        .
      </p>
      <h2>{c.sec_h2}</h2>
      <p>
        <RichInline locale={locale} marked={c.sec_prose} />
      </p>
      <ol className="steps">
        {c.sec.map((s) => (
          <li key={s.slice(0, 48)}>
            <RichInline locale={locale} marked={s} />
          </li>
        ))}
      </ol>
      <h2>{c.launch_h2}</h2>
      {c.launch.map(([h, body]) => (
        <div key={h} className="card">
          <h3>{h}</h3>
          <p>{body}</p>
        </div>
      ))}
      <h2>{c.lang_h2}</h2>
      <p>{c.lang}</p>
      <h2>{c.spec_h2}</h2>
      <table className="data">
        <tbody>
          {c.specs.map(([k, v]) => (
            <tr key={k}>
              <th>{k}</th>
              <td>{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <DeepBlock locale={locale} h2={c.deep_h2} paras={c.deep} />
      <FaqBlock locale={locale} h2={c.faq_h2} faqs={c.faqs} />
      <h2>{c.get_h2}</h2>
      <p>
        <ExternalLink href={OFFICIAL.steamStore} className="btn btn-outline">
          {c.cta}
        </ExternalLink>
      </p>
      <h2>{c.related_h2}</h2>
      <ul>
        <li>
          <L locale={locale} href="/steam-transfer/">
            {c.link_transfer}
          </L>
        </li>
        <li>
          <L locale={locale} href="/demo-delete-warning/">
            {c.link_demo}
          </L>
        </li>
        <li>
          <L locale={locale} href="/download/">
            {c.link_download}
          </L>
        </li>
        <li>
          <L locale={locale} href="/faq/">
            {c.link_faq}
          </L>
        </li>
        <li>
          <L locale={locale} href="/foundry/">
            {c.link_foundry}
          </L>
        </li>
        {locale === 'en' ? (
          <>
            <li>
              <a href="/already-registered/">Already registered or a greyed-out Transfer button</a>
            </li>
            <li>
              <a href="/wrong-bind/">Wrong-bind recovery: Steam opened a new account</a>
            </li>
          </>
        ) : null}
      </ul>
    </PageShell>
  );
}

export function FoundryView({ locale }: { locale: Locale }) {
  const c = CONTENT['/foundry/'][locale];
  const faqs = c.faqs.map(([q, a]) => [q, faqPlain(a)] as const);
  return (
    <PageShell locale={locale} path="/foundry/">
      <WebPageJsonLd name={c.h1} description={c.meta} path="/foundry/" locale={locale} />
      <FaqJsonLd faqs={faqs} />
      <h1>{c.h1}</h1>
      <IndepNotice locale={locale} compact />
      <LastVerified
        copy={FOUNDRY_VERIFIED[locale]}
        date={
          isCaseFilesLocale(locale)
            ? '2026-12-05'
            : FOUNDRY_VERIFIED_DATE
        }
      />
      <p className="quick-answer">
        {quickAnswerLabel(locale) ? <strong>{quickAnswerLabel(locale)}</strong> : null}
        <RichInline locale={locale} marked={c.answer} />
      </p>
      {isGrowthLocale(locale) && <FoundryActionRoutes locale={locale} />}
      {locale === 'en' ? (
        <p className="muted">
          Long-tail Foundry guides:{' '}
          <Link href="/foundry/server/">server overview</Link>
          {' · '}
          <Link href="/foundry/reroll/">reroll</Link>
          {' · '}
          <Link href="/foundry/best-starters/">best starters</Link>
          {' · '}
          <Link href="/foundry/codes/">codes vs rewards</Link>
        </p>
      ) : null}
      <AdBanner468 />
      {isGrowthLocale(locale) && <p><a href="#calendar">{GROWTH_COPY[locale].full}</a></p>}
      <nav className="anchor-nav" aria-label={c.guide_h2}>
        <span className="anchor-nav-label">{c.guide_h2}</span>
        {isGrowthLocale(locale) && <EvergreenJump locale={locale} kind="route" />}
        <a href="#server-guide">{c.unlock_h2}</a>
        <a href="#codes">{c.codes_h2}</a>
        <a href="#guild-war">{GW_LINK[locale]}</a>
        <a href="#calendar">{c.cal_h2}</a>
      </nav>
      <p>{c.lead}</p>
      <p className="as-of">{c.as_of}</p>
      {isGrowthLocale(locale) && <FoundryRoadmap locale={locale} />}
      <h2 id="server-guide">{c.guide_h2}</h2>
      <table className="data">
        <thead>
          <tr>
            {c.guide_th.map((t) => (
              <th key={t}>{t}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {c.guide.map((row) => (
            <tr key={row[0]}>
              {row.map((cell) => (
                <td key={cell}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <Fig
        src="/images/diagram-foundry-vs-transfer.webp"
        alt={c.img_alt2}
        credit="Unofficial Transfer vs Foundry comparison · epicsevensteam.com"
      />
      <Fig
        src="/images/diagram-foundry-milestones.webp"
        alt={c.img_alt3}
        credit="Unofficial Foundry milestone strip · cite STOVE dates"
      />
      <h2 id="codes">{c.codes_h2}</h2>
      <p>{c.codes_note}</p>
      <h2>{c.vs_h2}</h2>
      <p>
        {c.vs}{' '}
        <L locale={locale} href="/steam-transfer/">
          {c.link_transfer}
        </L>
        .
        {locale === 'en' ? (
          <>
            {' '}
            A dedicated comparison of login transfer and Foundry is on the{' '}
            <a href="/transfer-vs-foundry/">transfer vs Foundry page</a>.
          </>
        ) : null}
      </p>
      <h2>{c.unlock_h2}</h2>
      <table className="data">
        <thead>
          <tr>
            {c.th.map((t) => (
              <th key={t}>{t}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {c.unlock.map((row) => (
            <tr key={row[0]}>
              {row.map((cell) => (
                <td key={cell}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <details id="calendar" className="reference-details" open={!isGrowthLocale(locale)}><summary>{isGrowthLocale(locale) ? GROWTH_COPY[locale].full : c.cal_h2}</summary>
      <h2>{c.cal_h2}</h2>
      <table className="data">
        <thead>
          <tr>
            {c.th2.map((t) => (
              <th key={t}>{t}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {c.events.map((row) => (
            <tr key={row[0] + row[1]}>
              {row.map((cell, i) => (
                <td key={cell}>
                  {locale === 'en' && i === 0 && row[0].includes('Call of Chaos') ? (
                    <a href="/call-of-chaos/">{cell}</a>
                  ) : (
                    cell
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <h2>{c.buff_h2}</h2>
      <ul>
        {c.buffs.map((s) => (
          <li key={s.slice(0, 20)}>{s}</li>
        ))}
      </ul>
      <h2>{c.reward_h2}</h2>
      <div className="card">
        {c.rewards.map(([h, p]) => (
          <div key={h}>
            <h3>{h}</h3>
            <p>{p}</p>
          </div>
        ))}
      </div>
      <h2>{c.side_h2}</h2>
      <p>
        {c.side}{' '}
        <L locale={locale} href="/secret-rabbit-hole/">
          →
        </L>
      </p>
      </details>
      <h2 id="guild-war">{c.gw_h2}</h2>
      <p className="quick-answer">
        {quickAnswerLabel(locale) ? <strong>{quickAnswerLabel(locale)}</strong> : null}
        {c.gw_answer}
      </p>
      <h3>{c.gw_unlock_h3}</h3>
      <p>{c.gw_unlock}</p>
      <h3>{c.gw_prep_h3}</h3>
      <ul>
        {c.gw_prep.map((s) => (
          <li key={s.slice(0, 40)}>
            <RichInline locale={locale} marked={s} />
          </li>
        ))}
      </ul>
      <h3>{c.gw_reward_h3}</h3>
      <p>{c.gw_reward}</p>
      <h2>{c.ends_h2}</h2>
      <table className="data">
        <thead>
          <tr>
            {c.ends_th.map((t) => (
              <th key={t}>{t}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {c.ends.map((row) => (
            <tr key={row[0]}>
              {row.map((cell) => (
                <td key={cell}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <h2>{c.related_h2}</h2>
      <ul>
        <li>
          <L locale={locale} href="/steam-transfer/">
            {c.link_transfer}
          </L>
        </li>
        <li>
          <L locale={locale} href="/quests/">
            {c.link_quests}
          </L>
        </li>
        {locale === 'en' ? (
          <li>
            <L locale={locale} href="/case-files/">
              Epic Seven Case Files (Steam)
            </L>
          </li>
        ) : isCaseFilesLocale(locale) ? (
          <li>
            <L locale={locale} href="/case-files/">
              {locale === 'ko'
                ? 'Epic Seven 케이스 파일(Steam)'
                : locale === 'zh-tw'
                  ? 'Epic Seven 案例檔案（Steam）'
                  : 'แฟ้มคดี Epic Seven (Steam)'}
            </L>
          </li>
        ) : null}
        <li>
          <L locale={locale} href="/heroes/">
            {c.link_heroes}
          </L>
        </li>
        <li>
          <L locale={locale} href="/download/">
            {c.link_download}
          </L>
        </li>
        <li>
          <L locale={locale} href="/faq/">
            {c.link_faq}
          </L>
        </li>
        <li>
          <L locale={locale} href="/banners/">
            {c.link_banners}
          </L>
        </li>
      </ul>
      <DeepBlock locale={locale} h2={c.deep_h2} paras={c.deep} />
      <CoreDeepenSection locale={locale} path="/foundry/" />
      <FaqBlock locale={locale} h2={c.faq_h2} faqs={c.faqs} />
      <h2>{c.src_h2}</h2>
      <ul className="sources">
        <li>
          <ExternalLink href={OFFICIAL.stoveFoundry}>Foundry</ExternalLink>
        </li>
        <li>
          <ExternalLink href={OFFICIAL.stoveVersion87Update}>
            The Call of Chaos S2 / 11.19 update (view/14638143)
          </ExternalLink>
        </li>
        <li>
          <ExternalLink href={OFFICIAL.stoveLaunch}>
            STOVE Launch (view/14606481)
          </ExternalLink>
        </li>
        <li>
          <ExternalLink href={OFFICIAL.stoveHome}>STOVE hub</ExternalLink>
        </li>
        <li>
          <ExternalLink href={OFFICIAL.steamNewsFoundry}>Steam news</ExternalLink>
        </li>
        <li>
          <ExternalLink href={OFFICIAL.stoveSecretRabbitCase}>
            Case Files
          </ExternalLink>
        </li>
      </ul>
    </PageShell>
  );
}

export function RabbitView({ locale }: { locale: Locale }) {
  const c = CONTENT['/secret-rabbit-hole/'][locale];
  return (
    <PageShell locale={locale} path="/secret-rabbit-hole/">
      <WebPageJsonLd
        name={c.h1}
        description={c.meta}
        path="/secret-rabbit-hole/"
        locale={locale}
      />
      <h1>{c.h1}</h1>
      <IndepNotice locale={locale} compact />
      {locale === 'en' ? (
        <p className="quick-answer">
          Epic Seven Secret Rabbit Hole is the side-story hub: Alencia Case
          Files and the side story run through 10 December 2026, 02:59 UTC.
          The Lucky Board and Moro Mystic banner ended 19 November.
        </p>
      ) : null}
      {locale === 'en' ? (
        <p className="answer">
          <strong>Case Files:</strong>{' '}
          <L locale={locale} href="/case-files/">
            Case Files guide (Steam)
          </L>
        </p>
      ) : isCaseFilesLocale(locale) ? (
        <p className="answer">
          <strong>Case Files:</strong>{' '}
          <L locale={locale} href="/case-files/">
            {locale === 'ko'
              ? '케이스 파일 가이드 (Steam)'
              : locale === 'zh-tw'
                ? '案例檔案指南（Steam）'
                : 'ไกด์แฟ้มคดี (Steam)'}
          </L>
        </p>
      ) : null}
      {isActiveEventsLocale(locale) && <PalaceMaidRabbitNote locale={locale} />}
      <div className="card warn">
        <h2>{c.deadline_h2}</h2>
        <p>
          <RichInline locale={locale} marked={c.deadline_text} />
        </p>
      </div>
      <AdBanner468 />
      <p>{c.lead}</p>
      <h2>{c.glance_h2}</h2>
      <table className="data">
        <thead>
          <tr>
            {c.th.map((t) => (
              <th key={t}>{t}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {c.rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell) => (
                <td key={cell}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <h2>{c.case_h2}</h2>
      <div className="card">
        <ol>
          {c.case_steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <p className="muted">
          {c.case_note}{' '}
          <ExternalLink href={OFFICIAL.stoveSecretRabbitCase}>STOVE</ExternalLink>
        </p>
      </div>
      <h2>{c.daily_h2}</h2>
      <p>
        {c.daily}{' '}
        <ExternalLink href={OFFICIAL.stoveLuckyBoard}>STOVE</ExternalLink>
      </p>
      <SupplementSections sections={RABBIT_SUPPLEMENT[locale]} />
      <h2>{c.related_h2}</h2>
      <ul>
        <li>
          <L locale={locale} href="/foundry/#guild-war">
            {GW_LINK[locale]}
          </L>
        </li>
        <li>
          <L locale={locale} href="/banners/">
            Banners
          </L>
        </li>
      </ul>
    </PageShell>
  );
}

export function BannersView({ locale }: { locale: Locale }) {
  const c = CONTENT['/banners/'][locale];
  const next = 'next_h2' in c ? c : null;
  const upcoming = 'upcoming_h2' in c ? c : null;
  const lastVerified =
    locale === 'en' && 'last_verified' in c ? c.last_verified : null;
  return (
    <PageShell locale={locale} path="/banners/">
      <WebPageJsonLd
        name={c.h1}
        description={c.meta}
        path="/banners/"
        locale={locale}
        type="CollectionPage"
      />
      <h1>{c.h1}</h1>
      <IndepNotice locale={locale} compact />
      {lastVerified ? (
        <p className="last-verified">
          Last verified: <time dateTime={lastVerified}>{lastVerified}</time>
        </p>
      ) : null}
      <QuickAnswer text={c.answer} locale={locale} />
      <p>{c.lead}</p>
      {next ? (
        <article className="card pickup">
          <p className="as-of">{next.next_kicker}</p>
          <h2>{next.next_h2}</h2>
          <p className="pickup-window">{next.next_window}</p>
          <p>
            <RichInline locale={locale} marked={next.next_body} />
          </p>
          <p className="muted">{next.next_note}</p>
          <p className="sources">
            <ExternalLink href={OFFICIAL.stoveVersion87Update}>
              {next.next_source}
            </ExternalLink>
          </p>
          {isActiveEventsLocale(locale) ? <PalaceMaidBannerNote locale={locale} /> : null}
          {locale === 'en' ? (
            <p>
              Official 11/19 update: this hero and artifact are set as a Global
              Banned Hero and Artifact in the E7WC 2026 Grand Final. Details:{' '}
              <a href="/e7wc-2026-grand-final/">
                E7WC 2026 Grand Final and cheer comment event
              </a>
              .
            </p>
          ) : null}
        </article>
      ) : null}
      {upcoming ? (
        <article className="card pickup">
          <p className="as-of">{upcoming.upcoming_kicker}</p>
          <h2>{upcoming.upcoming_h2}</h2>
          <p className="pickup-window">{upcoming.upcoming_window}</p>
          <p>
            <RichInline locale={locale} marked={upcoming.upcoming_body} />
          </p>
          <p className="muted">{upcoming.upcoming_note}</p>
          <p className="sources">
            <ExternalLink href={upcoming.upcoming_href}>
              {upcoming.upcoming_source}
            </ExternalLink>
          </p>
        </article>
      ) : null}
      <AdBanner468 />
      <article className="card pickup">
        <p className="as-of">{c.pickup_kicker}</p>
        <h2>{c.pickup_h2}</h2>
        <p>
          <strong>{c.pickup_artifact}</strong>
        </p>
        <p className="pickup-window">{c.pickup_window}</p>
        <p>
          <RichInline locale={locale} marked={c.pickup_body} />
        </p>
        <p className="muted">{c.pickup_note}</p>
        <p className="sources">
          <ExternalLink href={OFFICIAL.stoveAnnouncements}>
            {c.pickup_source}
          </ExternalLink>
        </p>
      </article>
      <article className="card">
        <h2>{c.launch_h2}</h2>
        <ul>
          {c.launch.map((s) => (
            <li key={s.slice(0, 30)}>
              <MarkedBullet locale={locale} text={s} />
            </li>
          ))}
        </ul>
        <p className="sources">
          <ExternalLink href={OFFICIAL.stoveFoundry}>STOVE Foundry</ExternalLink>
        </p>
      </article>
      <article className="card">
        <h2>{c.how_h2}</h2>
        <ul>
          {c.how.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </article>
      <SupplementSections sections={BANNERS_SUPPLEMENT[locale]} />
      <p>
        {c.also}{' '}
        <L locale={locale} href="/heroes/">
          Heroes
        </L>{' '}
        ·{' '}
        <L locale={locale} href="/updates/">
          Updates
        </L>{' '}
        ·{' '}
        <L locale={locale} href="/foundry/">
          Foundry
        </L>
        {' · '}
        <L locale={locale} href="/foundry/#guild-war">
          {GW_LINK[locale]}
        </L>
        {' · '}
        <L locale={locale} href="/tier-list/">
          {TIER_LINK_LABEL[locale]}
        </L>
      </p>
    </PageShell>
  );
}

export function UpdatesView({ locale }: { locale: Locale }) {
  const c = CONTENT['/updates/'][locale];
  return (
    <PageShell locale={locale} path="/updates/">
      <WebPageJsonLd
        name={c.h1}
        description={c.meta}
        path="/updates/"
        locale={locale}
        type="WebPage"
      />
      <h1>{c.h1}</h1>
      <IndepNotice locale={locale} compact />
      <QuickAnswer text={c.answer} locale={locale} />
      <p>
        <RichInline locale={locale} marked={c.lead} />
      </p>
      {isActiveEventsLocale(locale) && <ActiveEventRoutes locale={locale} />}
      {locale === 'en' ? <EnglishLimitedEventCards /> : null}
      <AdBanner468 />
      {c.cards.map(([title, bullets, src]) => {
        const anchor = updatesEventAnchor(bullets);
        return (
          <article className="card" key={title}>
            <h2 id={anchor} style={anchor ? EVENT_ANCHOR_STYLE : undefined}>
              {title}
            </h2>
            <ul>
              {bullets.map((b) => (
                <li key={b}>
                  <MarkedBullet locale={locale} text={b} />
                </li>
              ))}
            </ul>
            {src ? <p className="sources">{src}</p> : null}
          </article>
        );
      })}
      <SupplementSections sections={UPDATES_SUPPLEMENT[locale]} />
      <p>
        {c.cont}{' '}
        <L locale={locale} href="/foundry/">
          Foundry
        </L>{' '}
        ·{' '}
        <L locale={locale} href="/banners/">
          Banners
        </L>{' '}
        ·{' '}
        <L locale={locale} href="/quests/">
          Quests
        </L>
      </p>
    </PageShell>
  );
}

export function MaintenanceView({ locale }: { locale: Locale }) {
  const c = CONTENT['/maintenance/'][locale];
  return (
    <PageShell locale={locale} path="/maintenance/">
      <WebPageJsonLd name={c.h1} description={c.meta} path="/maintenance/" locale={locale} />
      <h1>{c.h1}</h1>
      <IndepNotice locale={locale} compact />
      <p className="answer">
        <RichInline locale={locale} marked={c.answer} />
      </p>
      <p>{c.lead}</p>
      <AdBanner468 />
      {c.cards.map(([title, bullets]) => (
        <article className="card" key={title}>
          <h2>{title}</h2>
          <ul>
            {bullets.map((b) => (
              <li key={b}>
                <RichInline locale={locale} marked={b} />
              </li>
            ))}
          </ul>
        </article>
      ))}
      <article className="card">
        <h2>{c.how_h2}</h2>
        <ul>
          {c.how.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </article>
      <SupplementSections sections={MAINTENANCE_SUPPLEMENT[locale]} />
      <p>
        <L locale={locale} href="/updates/">
          Updates
        </L>{' '}
        ·{' '}
        <L locale={locale} href="/foundry/">
          Foundry
        </L>{' '}
        ·{' '}
        <L locale={locale} href="/steam-notes/">
          Steam notes
        </L>
      </p>
    </PageShell>
  );
}


function LegalLinks({
  locale,
  current,
}: {
  locale: Locale;
  current: 'privacy' | 'terms' | 'contact' | 'about';
}) {
  const labels = FOOTER[locale];
  const items = [
    ['/privacy/', 'privacy', labels.privacy],
    ['/terms/', 'terms', labels.terms],
    ['/contact/', 'contact', labels.contact],
    ['/about/', 'about', labels.about],
  ] as const;
  return (
    <p>
      {items.map(([href, key, label], i) => (
        <span key={href}>
          {i > 0 ? ' · ' : null}
          {current === key ? (
            label
          ) : (
            <L locale={locale} href={href}>
              {label}
            </L>
          )}
        </span>
      ))}
    </p>
  );
}

export function AboutView({ locale }: { locale: Locale }) {
  const c = CONTENT['/about/'][locale];
  return (
    <PageShell locale={locale} path="/about/">
      <h1>{c.h1}</h1>
      <IndepNotice locale={locale} />
      <p>{c.p1}</p>
      <h2>{c.tools_h2}</h2>
      <ul>
        {c.tools.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <h2>{c.not_h2}</h2>
      <ul>
        {c.nots.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <h2>{c.how_h2}</h2>
      <ul>
        {c.how.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <h2>{c.dom_h2}</h2>
      <p>{c.dom}</p>
      <h2>{c.contact_h2}</h2>
      <p>
        <a href={`mailto:${CONTACT_PRIVACY}`}>{CONTACT_PRIVACY}</a> — {c.contact}
      </p>
      <h2>{c.off_h2}</h2>
      <ul>
        <li>
          <ExternalLink href={OFFICIAL.steamStore}>Steam</ExternalLink>
        </li>
        <li>
          <ExternalLink href={OFFICIAL.stoveHome}>STOVE</ExternalLink>
        </li>
      </ul>
      <h2>{c.legal_h2}</h2>
      <p>{c.legal}</p>
      <LegalLinks locale={locale} current="about" />
    </PageShell>
  );
}

export function ContactView({ locale }: { locale: Locale }) {
  const c = CONTENT['/contact/'][locale];
  return (
    <PageShell locale={locale} path="/contact/">
      <h1>{c.h1}</h1>
      <IndepNotice locale={locale} />
      <p>{c.lead}</p>
      <p>{c.lead2}</p>
      <h2>{c.scope_h2}</h2>
      <ul>
        {c.scope.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <h2>{c.how_h2}</h2>
      <ul>
        {c.how.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <h2>{c.limits_h2}</h2>
      <ul>
        {c.limits.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <h2>{c.official_h2}</h2>
      <ul>
        {c.official.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <ul>
        <li>
          <ExternalLink href={OFFICIAL.stoveCustomerService}>{c.off_cs}</ExternalLink>
        </li>
        <li>
          <ExternalLink href={OFFICIAL.stoveSteamFaq}>{c.off_faq}</ExternalLink>
        </li>
        <li>
          <ExternalLink href={OFFICIAL.steamStore}>{c.off_store}</ExternalLink>
        </li>
      </ul>
      <h2>{c.contact_h2}</h2>
      <p>
        <a href={`mailto:${CONTACT_PRIVACY}`}>{CONTACT_PRIVACY}</a> — {c.contact}
      </p>
      <LegalLinks locale={locale} current="contact" />
    </PageShell>
  );
}

export function PrivacyView({ locale }: { locale: Locale }) {
  const c = CONTENT['/privacy/'][locale];
  return (
    <PageShell locale={locale} path="/privacy/">
      <h1>{c.h1}</h1>
      <p className="muted">
        <time dateTime="2026-12-05">{c.updated}</time>
      </p>
      <IndepNotice locale={locale} compact />
      <p>{c.p1}</p>
      <h2>{c.collect_h2}</h2>
      <ul>
        {c.collect.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <h2>{c.ads_h2}</h2>
      <ul>
        {c.ads.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <h2>{c.out_h2}</h2>
      <p>{c.out}</p>
      <h2>{c.contact_h2}</h2>
      <p>
        <a href={`mailto:${CONTACT_PRIVACY}`}>{CONTACT_PRIVACY}</a> — {c.contact}
      </p>
      <h2>{c.changes_h2}</h2>
      <p>{c.changes}</p>
      <LegalLinks locale={locale} current="privacy" />
    </PageShell>
  );
}

export function TermsView({ locale }: { locale: Locale }) {
  const c = CONTENT['/terms/'][locale];
  return (
    <PageShell locale={locale} path="/terms/">
      <h1>{c.h1}</h1>
      <p className="muted">
        <time dateTime="2026-12-04">{c.updated}</time>
      </p>
      <IndepNotice locale={locale} compact />
      <p>{c.lead}</p>
      <h2>{c.who_h2}</h2>
      <ul>
        {c.who.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <h2>{c.purpose_h2}</h2>
      <ul>
        {c.purpose.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <h2>{c.not_h2}</h2>
      <ul>
        {c.nots.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <h2>{c.ip_h2}</h2>
      <ul>
        {c.ip.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <h2>{c.use_h2}</h2>
      <ul>
        {c.use.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <h2>{c.ads_h2}</h2>
      <ul>
        {c.ads.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <h2>{c.warranty_h2}</h2>
      <ul>
        {c.warranty.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <h2>{c.changes_h2}</h2>
      <p>{c.changes}</p>
      <h2>{c.contact_h2}</h2>
      <p>
        <a href={`mailto:${CONTACT_PRIVACY}`}>{CONTACT_PRIVACY}</a> — {c.contact}
      </p>
      <LegalLinks locale={locale} current="terms" />
    </PageShell>
  );
}

export function HeroesView({ locale }: { locale: Locale }) {
  const c = CONTENT['/heroes/'][locale];
  const fd = CONTENT['/foundry/'][locale];
  const dl = CONTENT['/download/'][locale];
  const prioLabels = {
    high: c.prio_high,
    mid: c.prio_mid,
    later: c.prio_later,
  };
  const groups: { id: string; key: string; h2: string; body: string; fig: string; alt: string; credit: string }[] = [
    {
      id: 'tutorial-early-leads',
      key: 'tutorial',
      h2: c.group_tutorial_h2,
      body: c.group_tutorial_body,
      fig: '/images/diagram-heroes.webp',
      alt: c.img_alt,
      credit: 'Unofficial roles banner · epicsevensteam.com',
    },
    {
      id: 'specialty-change',
      key: 'specialty',
      h2: c.group_specialty_h2,
      body: c.group_specialty_body,
      fig: '/images/diagram-heroes-groups.webp',
      alt: c.img_alt2,
      credit: 'Unofficial on-site hero group cards · epicsevensteam.com',
    },
    {
      id: 'farmers-hunt',
      key: 'farmer',
      h2: c.group_farmer_h2,
      body: c.group_farmer_body,
      fig: '/images/diagram-heroes-path.webp',
      alt: c.img_alt4,
      credit: 'Unofficial early build-order diagram · epicsevensteam.com',
    },
  ];
  const rows = c.heroes as unknown as HeroRow[];

  return (
    <PageShell locale={locale} path="/heroes/">
      <FaqJsonLd faqs={c.faqs} />
      <h1>{c.h1}</h1>
      <IndepNotice locale={locale} compact />
      <QuickAnswer text={c.answer} locale={locale} />
      <LastVerified copy={HEROES_VERIFIED[locale]} />
      {locale === 'en' ? (
        <section id="character-directory" aria-labelledby="character-directory-h2">
          <h2 id="character-directory-h2">Character directory (15 guides)</h2>
          <p>
            Individual pages covering skills, gear, and Foundry worth — not
            name-swap templates. Start here for search demand and Foundry
            relevance.
          </p>
          <ul className="hero-directory-list">
            {HERO_PAGES.map((h) => (
              <li key={h.slug}>
                <Link href={`/heroes/${h.slug}/`}>
                  {h.name}
                </Link>
                {' — '}
                {h.element} {h.role}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <p className="muted">
        <L locale={locale} href="/tier-list/">
          {TIER_LINK_LABEL[locale]}
        </L>
      </p>
      {locale === 'en' && (
        <p className="muted">
          Comparing substats on a piece? Use the{' '}
          <Link href="/gear-score-calculator/">
            Epic Seven gear score calculator
          </Link>
          .
        </p>
      )}
      {locale === 'en' && (
        <p className="muted">
          For sourced starter and hunt notes, see the{' '}
          <Link href="/hero-builds/">Epic Seven hero builds</Link> library.
        </p>
      )}
      {locale === 'en' && (
        <p className="muted">
          To match a roster against dated hunt and expedition sample teams, use
          the <Link href="/team-builder/">Epic Seven team builder</Link>.
        </p>
      )}
      <nav className="anchor-nav" aria-label={c.anchors_label}>
        <span className="anchor-nav-label">{c.anchors_label}</span>
        <a href="#elements">{c.anchor_elements}</a>
        <a href="#classes">{c.anchor_classes}</a>
        <a href="#specialty-change">{c.anchor_specialty}</a>
        <a href="#farmers-hunt">{c.anchor_farmer}</a>
      </nav>
      <p className="prio-note muted">{c.prio_note}</p>
      <AdBanner468 />
      <div className="kpi-strip" id="elements" aria-label={c.anchor_elements}>
        <span className="chip chip-fire">Fire</span>
        <span className="chip chip-ice">Ice</span>
        <span className="chip chip-earth">Earth</span>
        <span className="chip chip-light">Light</span>
        <span className="chip chip-dark">Dark</span>
      </div>
      <div className="kpi-strip" id="classes" aria-label={c.anchor_classes}>
        <span className="chip chip-role">Knight</span>
        <span className="chip chip-role">Warrior</span>
        <span className="chip chip-role">Mage</span>
        <span className="chip chip-role">Ranger</span>
        <span className="chip chip-role">Soul Weaver</span>
        <span className="chip chip-role">Thief</span>
      </div>
      <Fig
        src="/images/diagram-heroes-compare.webp"
        alt={c.img_alt3}
        credit="Unofficial role focus schematic · epicsevensteam.com"
      />
      <p>{c.lead}</p>
      <h2>{c.onsite_h2}</h2>
      <p>{c.onsite}</p>
      {groups.map((g) => {
        const list = heroesInGroup(rows, g.key);
        return (
          <section key={g.id} id={g.id} className="hero-group">
            <h2>{g.h2}</h2>
            <div
              className={prioClass(
                g.key === 'specialty' ? 'high' : g.key === 'tutorial' ? 'mid' : 'mid',
              )}
              role="img"
              aria-label={`${c.prio_label}: ${
                g.key === 'specialty' ? c.prio_high : c.prio_mid
              }`}
            >
              <span className="prio-label">{c.prio_label}</span>
              <span className="prio-value">
                {g.key === 'specialty' ? c.prio_high : c.prio_mid}
              </span>
            </div>
            <p>{g.body}</p>
            <Fig src={g.fig} alt={g.alt} credit={g.credit} />
            <div className="hero-grid">
              {list.map(([slug, name, role, el, brief, _group, prio]) => (
                <article key={slug} id={slug} className="hero-card card">
                  <div className="hero-card-main">
                    <h3>
                      <a href={`#${slug}`}>{name}</a>
                    </h3>
                    <div className="hero-card-chips">
                      <span className={elementChipClass(el)}>{el}</span>
                      <span className="chip chip-role">{role}</span>
                    </div>
                    <div
                      className={prioClass(prio)}
                      role="img"
                      aria-label={`${c.prio_label}: ${prioLabel(prio, prioLabels)}`}
                    >
                      <span className="prio-label">{c.prio_label}</span>
                      <span className="prio-value">
                        {prioLabel(prio, prioLabels)}
                      </span>
                    </div>
                    <p className="hero-brief">{brief}</p>
                    <div className="hero-focus-chips">
                      {roleChipsFor(slug).map((chip) => (
                        <span
                          key={chip.label}
                          className="chip chip-focus"
                          {...(chip.aria !== chip.label
                            ? { 'aria-label': chip.aria }
                            : {})}
                        >
                          {chip.label}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        );
      })}
      <h2>{c.cite_h2}</h2>
      <p>{c.cite}</p>
      <h2>{c.roster_h2}</h2>
      <table className="data">
        <thead>
          <tr>
            {c.th.map((t) => (
              <th key={t}>{t}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([slug, name, role, el, brief, _group, prio]) => (
            <tr key={slug}>
              <td>
                <a href={`#${heroFragment(locale, slug)}`}>{name}</a>
              </td>
              <td>
                <span className="chip chip-role">{role}</span>
              </td>
              <td>
                <span className={elementChipClass(el)}>{el}</span>
              </td>
              <td>{prioLabel(prio, prioLabels)}</td>
              <td>{brief}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="muted">{c.note}</p>
      <DeepBlock locale={locale} h2={c.deep_h2} paras={c.deep} />
      <CoreDeepenSection locale={locale} path="/heroes/" />
      <FaqBlock locale={locale} h2={c.faq_h2} faqs={c.faqs} />
      <h2>{c.related_h2}</h2>
      <ul>
        <li>
          <L locale={locale} href="/banners/">
            {fd.link_banners}
          </L>
        </li>
        <li>
          <L locale={locale} href="/foundry/">
            {dl.link_foundry}
          </L>
        </li>
        <li>
          <L locale={locale} href="/tier-list/">
            {TIER_LINK_LABEL[locale]}
          </L>
        </li>
        <li>
          <L locale={locale} href="/quests/">
            {fd.link_quests}
          </L>
        </li>
        <li>
          <L locale={locale} href="/steam-transfer/">
            {dl.link_transfer}
          </L>
        </li>
      </ul>
      <details className="further-reading">
        <summary>{c.further_summary}</summary>
        <h2>{c.further_h2}</h2>
        <p className="muted">{c.further_note}</p>
        <ul>
          {c.further.map(([name, href]) => (
            <li key={href}>
              <ExternalLink href={href}>{name}</ExternalLink>
            </li>
          ))}
        </ul>
      </details>
    </PageShell>
  );
}

export function QuestsView({ locale }: { locale: Locale }) {
  const c = CONTENT['/quests/'][locale];
  const fd = CONTENT['/foundry/'][locale];
  const dl = CONTENT['/download/'][locale];
  const cl = CHECKLIST_COPY[locale];
  const foundryRe = /Foundry|파운드리|ファウンドリ|伺服器|เซิร์ฟเวอร์/i;
  const legacyRe = /legacy|레거시|原服|レガシー|Legado|Héritage|Altbestand|เดิม/i;
  const scopeFor = (task: string) =>
    foundryRe.test(task) && !legacyRe.test(task) ? cl.scopeFoundry : cl.scopeBoth;
  const questRows: (readonly [string, string, string, string])[] = [
    ...c.daily.map(
      (task) =>
        [cl.resetDaily, stripMarked(task), scopeFor(task), cl.noteTimer] as const,
    ),
    ...c.weekly.map(
      (task) =>
        [cl.resetWeekly, stripMarked(task), scopeFor(task), cl.noteTimer] as const,
    ),
  ];
  return (
    <PageShell locale={locale} path="/quests/">
      <WebPageJsonLd name={c.h1} description={c.meta} path="/quests/" locale={locale} />
      <FaqJsonLd faqs={c.faqs} />
      <h1>{c.h1}</h1>
      <IndepNotice locale={locale} compact />
      <p className="quick-answer">
        {quickAnswerLabel(locale) ? <strong>{quickAnswerLabel(locale)}</strong> : null}
        <RichInline locale={locale} marked={c.answer} />
      </p>
      <p>{c.lead}</p>
      <p className="muted">{c.reset_note}</p>
      {isGrowthLocale(locale) ? <TaskChecklist copy={GROWTH_COPY[locale]} /> : (
      <QuestChecklist
        headers={cl.questTh}
        rows={questRows}
        doneText={cl.questDone}
      />
      )}
      {isGrowthLocale(locale) && <ClaimWindows locale={locale} />}
      {isActiveEventsLocale(locale) && <ActiveEventRoutes locale={locale} />}
      {locale === 'en' ? <EnglishLimitedEventCards /> : null}
      <AdBanner468 />
      <Fig
        src="/images/diagram-quests.webp"
        alt={c.img_alt}
        credit="Unofficial quest rhythm diagram"
      />
      <Fig
        src="/images/diagram-quests-foundry-delta.webp"
        alt={c.img_alt2}
        credit="Unofficial Foundry vs legacy quest delta · epicsevensteam.com"
      />
      <Fig
        src="/images/diagram-quests-priority.webp"
        alt={c.img_alt3}
        credit="Unofficial quest priority strip · epicsevensteam.com"
      />
      <h2>{c.foundry_h2}</h2>
      <ul>
        {c.foundry_delta.map((s) => (
          <li key={s.slice(0, 40)}><RichInline locale={locale} marked={s} /></li>
        ))}
      </ul>
      <p>
        <RichInline locale={locale} marked={c.foundry_track} />
      </p>
      <h2>{c.hub_h2}</h2>
      <p>
        {c.hub}{' '}
        <L locale={locale} href="/secret-rabbit-hole/">
          {c.link_rabbit}
        </L>{' '}
        ·{' '}
        <L locale={locale} href="/foundry/">
          {c.link_foundry}
        </L>
        .
      </p>
      <h2>{c.main_h2}</h2>
      <ul>
        {c.main.map((s) => (
          <li key={s.slice(0, 40)}>{s}</li>
        ))}
      </ul>
      {!isGrowthLocale(locale) && <>
      <h2>{c.daily_h2}</h2>
      <ul>
        {c.daily.map((s) => (
          <li key={s.slice(0, 40)}>{s}</li>
        ))}
      </ul>
      <h2>{c.weekly_h2}</h2>
      <ul>
        {c.weekly.map((s) => (
          <li key={s.slice(0, 40)}>{s}</li>
        ))}
      </ul>
      </>}
      <h2>{c.event_h2}</h2>
      <ul>
        {c.event.map((s) => {
          const anchor = questEventAnchor(s);
          return (
            <li
              key={s.slice(0, 40)}
              id={anchor}
              style={anchor ? EVENT_ANCHOR_STYLE : undefined}
            >
              <MarkedBullet locale={locale} text={s} />
            </li>
          );
        })}
      </ul>
      <h2 id="case-files">{c.case_files_h2}</h2>
      {c.case_files.map((s) => (
        <p key={s.slice(0, 48)}>{s}</p>
      ))}
      {locale === 'en' ? (
        <p>
          <L locale={locale} href="/case-files/">
            Epic Seven Case Files (Steam) — full guide
          </L>
        </p>
      ) : isCaseFilesLocale(locale) ? (
        <p>
          <L locale={locale} href="/case-files/">
            {locale === 'ko'
              ? 'Epic Seven 케이스 파일(Steam) — 전체 가이드'
              : locale === 'zh-tw'
                ? 'Epic Seven 案例檔案（Steam）— 完整指南'
                : 'แฟ้มคดี Epic Seven (Steam) — คู่มือฉบับเต็ม'}
          </L>
        </p>
      ) : null}
      <p>
        <L locale={locale} href="/">
          {c.link_home}
        </L>{' '}
        ·{' '}
        <L locale={locale} href="/foundry/">
          {c.link_foundry}
        </L>
        .
      </p>
      <DeepBlock locale={locale} h2={c.deep_h2} paras={c.deep} />
      <CoreDeepenSection locale={locale} path="/quests/" />
      <FaqBlock locale={locale} h2={c.faq_h2} faqs={c.faqs} />
      <h2>{c.related_h2}</h2>
      <ul>
        <li>
          <L locale={locale} href="/foundry/#server-guide">
            {c.link_foundry}
          </L>
        </li>
        <li>
          <L locale={locale} href="/foundry/#guild-war">
            {GW_LINK[locale]}
          </L>
        </li>
        <li>
          <L locale={locale} href="/heroes/">
            {fd.link_heroes}
          </L>
        </li>
        <li>
          <L locale={locale} href="/steam-transfer/">
            {dl.link_transfer}
          </L>
        </li>
        <li>
          <ExternalLink href={OFFICIAL.stoveSteamFaq}>STOVE Steam FAQ</ExternalLink>
        </li>
      </ul>
    </PageShell>
  );
}

/* ------------------------------------------------------------------ */
/* /steam-tier-list/ (English) and /{locale}/tier-list/ — Steam/        */
/* transfer build priorities. No letter grades are rendered here.       */
/* ------------------------------------------------------------------ */

function TierItem({ hero, locale }: { hero: TierHero; locale: Locale }) {
  const content = (
    <>
      {hero.avatar ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="tier-avatar"
          src={`/images/avatars/${hero.slug}.webp`}
          alt={`${hero.name}${TIER_AVATAR_ALT[locale]}`}
          width={28}
          height={28}
          loading="lazy"
        />
      ) : (
        <span className="tier-initial" aria-hidden="true">
          {hero.name.slice(0, 2)}
        </span>
      )}
      <span>{hero.name}</span>
    </>
  );
  if (!hero.avatar) {
    return <span className="tier-chip tier-chip--text">{content}</span>;
  }
  return (
    <L
      locale={locale}
      href={`/heroes/#${heroFragment(locale, hero.slug)}`}
      className="tier-chip"
    >
      {content}
    </L>
  );
}

function TierHeroCard({
  hero,
  locale,
  note,
}: {
  hero: TierHero;
  locale: Locale;
  note: string;
}) {
  const showAvatar = hero.avatar && locale !== 'en';
  return (
    <article className="hero-card tier-card">
      {showAvatar ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="hero-avatar"
          src={`/images/avatars/${hero.slug}.webp`}
          alt={`${hero.name}${TIER_AVATAR_ALT[locale]}`}
          width={160}
          height={160}
          loading="lazy"
        />
      ) : (
        <span className="tier-monogram" aria-hidden="true">
          {hero.name.slice(0, 2)}
        </span>
      )}
      <div className="hero-card-main">
        <h3>
          {hero.avatar ? (
            <L
              locale={locale}
              href={`/heroes/#${heroFragment(locale, hero.slug)}`}
            >
              {hero.name}
            </L>
          ) : (
            hero.name
          )}
        </h3>
        <div className="hero-card-chips">
          <span className={elementChipClass(hero.element)}>{hero.element}</span>
          <span className="chip chip-role">{hero.role}</span>
        </div>
        <p className="hero-brief">{note}</p>
      </div>
    </article>
  );
}

export function TierListView({ locale }: { locale: Locale }) {
  const c = TIER_LIST_COPY[locale];
  const faqs = c.faqs.map(([q, a]) => [q, faqPlain(a)] as const);
  const avatarHeroes = TIER_HEROES.filter((hero) => hero.avatar);
  const beyondHeroes = TIER_HEROES.filter((hero) => !hero.avatar);
  const pagePath = locale === 'en' ? '/steam-tier-list/' : '/tier-list/';
  const lastVerified =
    locale === 'en'
      ? '2026-11-13'
      : locale === 'ko' || locale === 'zh-tw' || locale === 'th'
        ? '2026-11-16'
        : '2026-11-03';

  return (
    <PageShell
      locale={locale}
      path={pagePath}
      languages={LOCALES}
      languagePaths={STEAM_TIER_PATHS}
    >
      <FaqJsonLd faqs={faqs} />
      <h1>{c.h1}</h1>
      <IndepNotice locale={locale} />
      <p className="last-verified">
        {c.last_before}
        <time dateTime={lastVerified}>{lastVerified}</time>
        {c.last_after}
      </p>
      {locale === 'en' && (
        <p className="muted">
          The build-priority body copy is not the subject of this batch’s
          rewrite. The official Guild War and World Arena dates were re-checked
          on 2026-11-13 against the Steam/STOVE source text.
        </p>
      )}
      <QuickAnswer text={c.answer} locale={locale} />
      <AdBanner468 />
      <nav className="anchor-nav" aria-label={c.anchors_label}>
        <span className="anchor-nav-label">{c.anchors_label}</span>
        <a href="#steam-lens">{c.anchor_why}</a>
        <a href="#steam-constraints">{c.anchor_constraints}</a>
        <a href="#pve">{c.anchor_pve}</a>
        <a href="#guild-war">{c.anchor_gw}</a>
        <a href="#world-arena">{c.anchor_wa}</a>
        <a href="#budget">{c.anchor_budget}</a>
        <a href="#plan">{c.anchor_plan}</a>
        <a href="#roster">{c.anchor_roster}</a>
        <a href="#faq">{c.anchor_faq}</a>
      </nav>
      <p className="prio-note muted">{c.lens_note}</p>
      {locale === 'en' && (
        <p className="muted">
          Looking for mode-specific sources, update dates and limits? See the{' '}
          <Link href="/tier-list/">tier-list resource page</Link>.
        </p>
      )}
      {locale === 'en' && (
        <p className="muted">
          To score a piece&apos;s substats, use the{' '}
          <Link href="/gear-score-calculator/">
            Epic Seven gear score calculator
          </Link>
          .
        </p>
      )}
      {locale === 'en' && (
        <p className="muted">
          For sourced starter and hunt character notes, see the{' '}
          <Link href="/hero-builds/">Epic Seven hero builds</Link> library.
        </p>
      )}
      {locale === 'en' && (
        <p className="muted">
          To match a roster against dated hunt and expedition sample teams, use
          the <Link href="/team-builder/">Epic Seven team builder</Link>.
        </p>
      )}
      <p>{c.lead}</p>

      <section id="steam-lens">
        <h2>{c.why_h2}</h2>
        <p>{c.why_p1}</p>
        <p>{c.why_p2}</p>
        <p>{c.why_p3}</p>
        <aside className="card warn">
          <h3>{c.not_h2}</h3>
          <p>{c.not_p}</p>
          {locale === 'en' && (
            <p>
              Mode sources, update dates and limits are compared on the{' '}
              <Link href="/tier-list/">tier-list resource page</Link>.
            </p>
          )}
        </aside>
      </section>

      <section id="steam-constraints">
        <h2>{c.constraints_h2}</h2>
        <p>{c.constraints_intro}</p>
        <ul>
          {c.constraints.map((item) => (
            <li key={item.slice(0, 40)}>
              <RichInline locale={locale} marked={item} />
            </li>
          ))}
        </ul>
      </section>

      <section id="pve">
        <h2>{c.pve_h2}</h2>
        <p>{c.pve_intro}</p>
        <p className="muted">{c.pve_note}</p>
      </section>

      <section id="guild-war">
        <h2>{c.gw_h2}</h2>
        <p className="quick-answer">
          {quickAnswerLabel(locale) ? <strong>{quickAnswerLabel(locale)}</strong> : null}
          {c.gw_answer}
        </p>
        <p>{c.gw_intro}</p>
        <h3>{c.gw_off_h3}</h3>
        <p className="muted">{c.gw_off_note}</p>
        <h3>{c.gw_def_h3}</h3>
        <p className="muted">{c.gw_def_note}</p>
        <h3>{c.gw_prep_h3}</h3>
        <ul>
          {c.gw_prep.map((item) => (
            <li key={item.slice(0, 40)}>{item}</li>
          ))}
        </ul>
        <p>
          <L locale={locale} href="/foundry/#guild-war">
            {c.gw_link_label}
          </L>
        </p>
      </section>

      <section id="world-arena">
        <h2>{c.wa_h2}</h2>
        <p className="quick-answer">
          {quickAnswerLabel(locale) ? <strong>{quickAnswerLabel(locale)}</strong> : null}
          {c.wa_answer}
        </p>
        <p>{c.wa_intro}</p>
        <h3>{c.wa_draft_h3}</h3>
        <ul>
          {c.wa_draft.map((item) => (
            <li key={item.slice(0, 40)}>{item}</li>
          ))}
        </ul>
        <h3>{c.wa_counter_h3}</h3>
        <ul>
          {c.wa_counter.map((item) => (
            <li key={item.slice(0, 40)}>{item}</li>
          ))}
        </ul>
        <p className="muted">{c.wa_note}</p>
      </section>

      <section id="budget">
        <h2>{c.budget_h2}</h2>
        <p>{c.budget_intro}</p>
        <table className="data">
          <thead>
            <tr>
              {c.budget_th.map((th) => (
                <th key={th}>{th}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {c.budget.map((row) => (
              <tr key={row[0]}>
                {row.map((cell) => (
                  <td key={cell}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section id="plan">
        <h2>{c.plan_h2}</h2>
        <p>{c.plan_intro}</p>
        <ol className="steps">
          {c.plan.map((item) => (
            <li key={item.slice(0, 40)}>
              <RichInline locale={locale} marked={item} />
            </li>
          ))}
        </ol>
      </section>

      <section id="roster">
        <h2>{c.roster_h2}</h2>
        <p>
          <RichInline locale={locale} marked={c.roster_intro} />
        </p>
        <div className="hero-grid tier-hero-grid">
          {avatarHeroes.map((hero) => (
            <TierHeroCard
              key={hero.slug}
              hero={hero}
              locale={locale}
              note={c.hero_notes[hero.slug] ?? ''}
            />
          ))}
        </div>
        <h2>{c.beyond_h2}</h2>
        <p>
          <RichInline locale={locale} marked={c.beyond_intro} />
        </p>
        <div className="hero-grid tier-hero-grid">
          {beyondHeroes.map((hero) => (
            <TierHeroCard
              key={hero.slug}
              hero={hero}
              locale={locale}
              note={c.hero_notes[hero.slug] ?? ''}
            />
          ))}
        </div>
      </section>

      <section id="banners">
        <h2>{c.banners_h2}</h2>
        <p>
          <RichInline locale={locale} marked={c.banners_p} />
        </p>
      </section>

      <section className="faq" id="faq">
        <h2>{c.faq_h2}</h2>
        {c.faqs.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <FaqRich locale={locale} marked={a} />
          </details>
        ))}
      </section>

      <section className="sources">
        <h2>{c.sources_h2}</h2>
        <p className="muted">
          <RichInline locale={locale} marked={c.sources_note} />
        </p>
        <ul>
          <li>
            <ExternalLink href={OFFICIAL.stoveHome}>
              STOVE — Epic Seven notices
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href={OFFICIAL.steamStore}>
              Steam — Epic Seven (app 5019180)
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href={OFFICIAL.stoveFoundry}>
              STOVE — Foundry notice (view/14571828)
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href={OFFICIAL.stoveSteamFaq}>
              STOVE — Steam FAQ (view/14378309)
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href="https://epic7db.com/tier-list">
              epic7db — PvE/PvP boards
            </ExternalLink>{' '}
            — PvE 2025-08-28; PvP 2026-03-28
          </li>
          <li>
            <ExternalLink href="https://www.gacha.gg/epic-seven/tier-list">
              gacha.gg — RTA tier list
            </ExternalLink>{' '}
            — RTA pick/ban data; read the tab date and sample
          </li>
          <li>
            <ExternalLink href="https://www.hideoutgacha.com/games/epic-seven/tier-list">
              hideoutgacha — RTA usage
            </ExternalLink>{' '}
            — Fall 2026 Champion+; page-reported totals
          </li>
          <li>
            <ExternalLink href="https://epic7helper.com/tier-list">
              Epic Helper — RTA win/ban rates
            </ExternalLink>{' '}
            — November 2026 label; different threshold
          </li>
          <li>
            <ExternalLink href="https://epicseven.fandom.com/wiki/Tier_List">
              Epic Seven Fandom — Tier List
            </ExternalLink>{' '}
            — explicitly no longer maintained; history only
          </li>
          {locale === 'en' && (
            <li>
              <Link href="/tier-list/">
                Tier-list resources by mode — dates, methods and limits
              </Link>
            </li>
          )}
        </ul>
      </section>

      <section>
        <h2>{c.related_h2}</h2>
        <ul>
          {c.related.map(([href, label]) => (
            <li key={href}>
              <L locale={locale} href={href}>
                {label}
              </L>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
