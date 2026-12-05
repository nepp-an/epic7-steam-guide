import type { ReactNode } from 'react';

/** Original SVG diagrams for evergreen pages — no official art. */

const GOLD = '#c9a24a';
const INK = '#f2ebe0';
const MUTED = '#a39b8c';
const BG = '#07060a';
const PANEL = '#121018';
const CRIMSON = '#8b2e3a';

function Frame({
  title,
  children,
  viewBox = '0 0 1100 320',
  height = 320,
}: {
  title: string;
  children: ReactNode;
  viewBox?: string;
  height?: number;
}) {
  return (
    <figure className="guide-diagram">
      <svg
        viewBox={viewBox}
        width="1100"
        height={height}
        role="img"
        aria-label={title}
      >
        <title>{title}</title>
        <rect width="1100" height={height} rx="10" fill={BG} />
        <rect
          x="1.5"
          y="1.5"
          width="1097"
          height={height - 3}
          rx="9"
          fill="none"
          stroke={GOLD}
          strokeOpacity="0.5"
          strokeWidth="2"
        />
        {children}
      </svg>
      <figcaption className="muted">{title}</figcaption>
    </figure>
  );
}

export function DamageFormulaDiagram() {
  const steps = [
    ['Attack', 'ATK'],
    ['Skill %', '× skill'],
    ['Hit type', '× hit'],
    ['Element', '× elem'],
    ['Defense', '× 300/(300+DEF)'],
  ];
  return (
    <Frame title="Unofficial community damage flow (schematic)">
      <text x="40" y="48" fill={GOLD} fontFamily="Cinzel, Georgia, serif" fontSize="26" fontWeight="600">
        Damage estimate flow
      </text>
      <text x="40" y="78" fill={MUTED} fontFamily="Source Sans 3, system-ui, sans-serif" fontSize="15">
        ATK × skill × hit type × element × 300/(300+DEF) — community teaching model, not Smilegate
      </text>
      {steps.map(([label, sub], i) => {
        const x = 40 + i * 210;
        return (
          <g key={label}>
            <rect x={x} y="120" width="180" height="110" rx="8" fill={PANEL} stroke={GOLD} strokeOpacity="0.45" />
            <text x={x + 90} y="168" textAnchor="middle" fill={INK} fontFamily="Source Sans 3, system-ui, sans-serif" fontSize="20" fontWeight="700">
              {label}
            </text>
            <text x={x + 90} y="198" textAnchor="middle" fill={GOLD} fontFamily="Source Sans 3, system-ui, sans-serif" fontSize="14">
              {sub}
            </text>
            {i < steps.length - 1 ? (
              <text x={x + 190} y="180" fill={GOLD} fontSize="28">
                →
              </text>
            ) : null}
          </g>
        );
      })}
      <text x="40" y="280" fill={MUTED} fontFamily="Source Sans 3, system-ui, sans-serif" fontSize="14">
        Result updates live in the calculator below. Skill-specific HP/Speed scalars are omitted.
      </text>
    </Frame>
  );
}

export function RedeemStepsDiagram() {
  const steps = [
    ['1', 'Official coupon page', 'epic7.onstove.com'],
    ['2', 'Correct server / world', 'not a leftover guest'],
    ['3', 'Confirm nickname', 'blank = wrong account'],
    ['4', 'Paste one code', 'submit once'],
    ['5', 'In-game Mail', 'claim rewards'],
  ];
  return (
    <Frame title="Redeem steps schematic — official web coupon path" height={300}>
      <text x="40" y="48" fill={GOLD} fontFamily="Cinzel, Georgia, serif" fontSize="26" fontWeight="600">
        How to redeem a coupon
      </text>
      <text x="40" y="76" fill={MUTED} fontFamily="Source Sans 3, system-ui, sans-serif" fontSize="15">
        Steam clients use the same STOVE membership — there is no separate Steam coupon box
      </text>
      {steps.map(([n, title, sub], i) => {
        const x = 36 + i * 210;
        return (
          <g key={n}>
            <rect x={x} y="110" width="190" height="130" rx="8" fill={PANEL} stroke={i === 0 ? GOLD : CRIMSON} strokeOpacity="0.55" />
            <circle cx={x + 28} cy={140} r="16" fill={GOLD} />
            <text x={x + 28} y={146} textAnchor="middle" fill="#07060a" fontSize="16" fontWeight="700">
              {n}
            </text>
            <text x={x + 16} y="180" fill={INK} fontFamily="Source Sans 3, system-ui, sans-serif" fontSize="16" fontWeight="700">
              {title}
            </text>
            <text x={x + 16} y="208" fill={MUTED} fontFamily="Source Sans 3, system-ui, sans-serif" fontSize="13">
              {sub}
            </text>
          </g>
        );
      })}
    </Frame>
  );
}

export function FoundryVsTransferDiagram() {
  return (
    <Frame title="Foundry server vs Steam login transfer — independent comparison" height={300}>
      <text x="40" y="48" fill={GOLD} fontFamily="Cinzel, Georgia, serif" fontSize="24" fontWeight="600">
        Two different decisions
      </text>
      <rect x="40" y="80" width="480" height="180" rx="8" fill={PANEL} stroke={GOLD} strokeOpacity="0.5" />
      <text x="60" y="120" fill={GOLD} fontSize="22" fontFamily="Cinzel, Georgia, serif">
        Foundry server
      </text>
      <text x="60" y="156" fill={INK} fontSize="16" fontFamily="Source Sans 3, system-ui, sans-serif">
        Opt into a new world on purpose
      </text>
      <text x="60" y="186" fill={MUTED} fontSize="15" fontFamily="Source Sans 3, system-ui, sans-serif">
        Own celebration buffs, GW timing, Rank 70 path
      </text>
      <text x="60" y="216" fill={MUTED} fontSize="15" fontFamily="Source Sans 3, system-ui, sans-serif">
        Does not move an old Heir automatically
      </text>

      <rect x="580" y="80" width="480" height="180" rx="8" fill={PANEL} stroke={CRIMSON} strokeOpacity="0.55" />
      <text x="600" y="120" fill={GOLD} fontSize="22" fontFamily="Cinzel, Georgia, serif">
        Steam transfer
      </text>
      <text x="600" y="156" fill={INK} fontSize="16" fontFamily="Source Sans 3, system-ui, sans-serif">
        Change how you sign in
      </text>
      <text x="600" y="186" fill={MUTED} fontSize="15" fontFamily="Source Sans 3, system-ui, sans-serif">
        Keeps legacy-server progress
      </text>
      <text x="600" y="216" fill={MUTED} fontSize="15" fontFamily="Source Sans 3, system-ui, sans-serif">
        Not a Foundry server move
      </text>
    </Frame>
  );
}

export function FoundryStartersDiagram() {
  const rows = [
    ['1', 'Furious / F.Kluri', 'Defense break first'],
    ['2', 'Angelic Montmorancy', 'Cleanse + Immunity'],
    ['3', 'Sigret / Vildred', 'Hunt damage / farmer'],
    ['4', 'Luna (Rank 70 path)', 'Verify STOVE join'],
  ];
  return (
    <Frame title="Foundry opening priority schematic from existing starter notes" height={300}>
      <text x="40" y="48" fill={GOLD} fontFamily="Cinzel, Georgia, serif" fontSize="24" fontWeight="600">
        Opening build order
      </text>
      <text x="40" y="76" fill={MUTED} fontSize="15" fontFamily="Source Sans 3, system-ui, sans-serif">
        Hunt enablers and specialty supports before vanity PvP — not a second tier list
      </text>
      {rows.map(([n, title, sub], i) => {
        const y = 100 + i * 42;
        const w = 980 - i * 40;
        return (
          <g key={n}>
            <rect x="40" y={y} width={w} height="34" rx="6" fill={PANEL} stroke={GOLD} strokeOpacity={0.35 + i * 0.08} />
            <text x="58" y={y + 23} fill={GOLD} fontSize="16" fontWeight="700">
              {n}
            </text>
            <text x="90" y={y + 23} fill={INK} fontSize="16" fontFamily="Source Sans 3, system-ui, sans-serif">
              {title}
            </text>
            <text x={w - 10} y={y + 23} textAnchor="end" fill={MUTED} fontSize="14" fontFamily="Source Sans 3, system-ui, sans-serif">
              {sub}
            </text>
          </g>
        );
      })}
    </Frame>
  );
}

export function FoundryRerollChecklistDiagram() {
  const items = [
    'Only on a disposable new Foundry Heir',
    'Judge early summons vs starter priorities',
    'Never delete a transferred membership to reset',
    'When you keep a Heir, stop rerolling',
  ];
  return (
    <Frame title="Foundry reroll checklist schematic" height={280}>
      <text x="40" y="48" fill={GOLD} fontFamily="Cinzel, Georgia, serif" fontSize="24" fontWeight="600">
        Reroll checklist
      </text>
      {items.map((text, i) => {
        const y = 90 + i * 42;
        return (
          <g key={text}>
            <rect x="40" y={y} width="36" height="28" rx="4" fill="none" stroke={GOLD} strokeWidth="2" />
            <text x="52" y={y + 20} fill={GOLD} fontSize="16" fontWeight="700">
              {i + 1}
            </text>
            <text x="96" y={y + 20} fill={INK} fontSize="18" fontFamily="Source Sans 3, system-ui, sans-serif">
              {text}
            </text>
          </g>
        );
      })}
    </Frame>
  );
}

export function CelebrationVsCouponDiagram() {
  return (
    <Frame title="Celebration rewards vs coupon codes — contrast schematic" height={260}>
      <rect x="40" y="60" width="480" height="160" rx="8" fill={PANEL} stroke={GOLD} strokeOpacity="0.5" />
      <text x="60" y="100" fill={GOLD} fontSize="20" fontFamily="Cinzel, Georgia, serif">
        Foundry celebration rewards
      </text>
      <text x="60" y="136" fill={INK} fontSize="15" fontFamily="Source Sans 3, system-ui, sans-serif">
        Mailbox gifts, login items, event UI
      </text>
      <text x="60" y="166" fill={MUTED} fontSize="14" fontFamily="Source Sans 3, system-ui, sans-serif">
        Claim only what the client shows
      </text>

      <rect x="580" y="60" width="480" height="160" rx="8" fill={PANEL} stroke={CRIMSON} strokeOpacity="0.55" />
      <text x="600" y="100" fill={GOLD} fontSize="20" fontFamily="Cinzel, Georgia, serif">
        Coupon codes
      </text>
      <text x="600" y="136" fill={INK} fontSize="15" fontFamily="Source Sans 3, system-ui, sans-serif">
        Official STOVE coupon page only
      </text>
      <text x="600" y="166" fill={MUTED} fontSize="14" fontFamily="Source Sans 3, system-ui, sans-serif">
        See /codes/ for the official string list
      </text>
      <text x="40" y="40" fill={GOLD} fontFamily="Cinzel, Georgia, serif" fontSize="22" fontWeight="600">
        Two different “codes” searches
      </text>
    </Frame>
  );
}
