import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqJsonLd, JsonLd } from '@/components/JsonLd';
import { IndepNotice } from '@/components/IndepNotice';
import { PageShell } from '@/components/PageShell';
import { DamageCalculatorTool } from '@/components/pages/DamageCalculatorTool';
import { DamageFormulaDiagram } from '@/components/pages/GuideDiagrams';
import { BRAND, SITE_ORIGIN, absoluteUrl, pageMetadata } from '@/lib/site';

const PATH = '/damage-calculator/';
const TITLE = 'Epic Seven Damage Calculator';
const H1 = 'Epic Seven Damage Calculator';
const DESCRIPTION =
  'Unofficial Epic Seven damage calculator: enter attack, defense, crit, and elemental advantage to estimate hit damage. Community formula, not Smilegate.';

const FAQS = [
  [
    'Is this an official Epic Seven damage formula?',
    'No. Smilegate does not publish a full public damage equation for every skill. This tool uses a widely cited community shape: Attack × skill multiplier × hit type × element × 300/(300+Defense). Skill-specific HP or Speed scalars are omitted.',
  ],
  [
    'How does elemental advantage affect damage?',
    'Classic community writeups multiply damage by about 1.1 on elemental advantage. Disadvantage mainly increases miss chance rather than applying a direct damage penalty in those writeups.',
  ],
  [
    'Why does changing Crit Damage only matter on Critical hits?',
    'Crit Damage is the hit-type multiplier used when you select Critical. Normal, Crushing, and Miss use fixed factors (1.0, 1.3, 0.75) in this simplified model.',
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
          '@type': 'WebApplication',
          name: TITLE,
          url: absoluteUrl(PATH),
          description: DESCRIPTION,
          applicationCategory: 'BrowserApplication',
          operatingSystem: 'Any',
          browserRequirements: 'Requires JavaScript',
          inLanguage: 'en',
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
        Formula notes checked{' '}
        <time dateTime="2026-12-05">2026-12-05</time> (Asia/Shanghai). Unofficial
        estimate only.
      </p>
      <p className="quick-answer">
        <strong>TL;DR — </strong>
        Enter Attack, target Defense, skill multiplier, Crit Damage, elemental
        advantage, and hit type. The result updates immediately. This is a
        teaching estimate, not a guaranteed in-game number.
      </p>
      <DamageFormulaDiagram />
      <DamageCalculatorTool />
      <section id="how-it-works" aria-labelledby="how-h2">
        <h2 id="how-h2">How these parameters affect damage</h2>
        <ol>
          <li>
            <strong>Attack</strong> scales almost every Attack-based skill.
            Raising Attack raises pre-defense damage linearly in this model.
          </li>
          <li>
            <strong>Defense</strong> reduces damage through the factor
            300/(300+Defense). Going from 700 to 1,400 Defense cuts that factor
            roughly in half — Defense break and penetration matter because they
            change effective Defense before this step.
          </li>
          <li>
            <strong>Skill multiplier</strong> is the skill’s own coefficient
            (100% = 1.0). Many skills also add hidden HP or Speed terms that this
            page does not model.
          </li>
          <li>
            <strong>Crit</strong> replaces the normal hit factor with your Crit
            Damage (for example 250% → ×2.5). Miss uses ×0.75; Crushing uses
            ×1.3.
          </li>
          <li>
            <strong>Elemental advantage</strong> applies about ×1.1 on advantage
            in classic community formulas. Disadvantage is modeled here as ×1.0
            with higher miss risk in the real client.
          </li>
        </ol>
        <p className="muted">
          For gear roll quality use the{' '}
          <Link href="/gear-score-calculator/">gear score calculator</Link>. For
          hero kit notes see the <Link href="/heroes/">hero directory</Link>.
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
    </PageShell>
  );
}
