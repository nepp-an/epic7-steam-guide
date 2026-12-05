import type { HeroPage } from '@/lib/hero-directory';

const ELEMENT_COLORS: Record<string, { fill: string; stroke: string; soft: string }> = {
  Fire: { fill: '#e85d4c', stroke: '#f0a090', soft: '#3b1411' },
  Ice: { fill: '#5fb6e8', stroke: '#b5e0f5', soft: '#0f2434' },
  Earth: { fill: '#7bc47e', stroke: '#c5ead0', soft: '#152418' },
  Light: { fill: '#c9a24a', stroke: '#f0d878', soft: '#2e2610' },
  Dark: { fill: '#9b80d4', stroke: '#d4cbf5', soft: '#1a132f' },
};

/** Full sourced skill title; wrap at word breaks, never ellipsize. */
function skillLabelLines(name: string, maxChars = 16): string[] {
  const cleaned = name
    .replace(/\s*\((S[123]|Passive)[^)]*\)/i, '')
    .replace(/\s*,\s*Passive$/i, '')
    .trim() || name.trim();
  const words = cleaned.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length <= maxChars || !current) {
      current = next;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.length ? lines : [cleaned];
}

/** Original typographic SVG kit card — no official portraits or skill icons. */
export function HeroKitGlance({ hero }: { hero: HeroPage }) {
  const palette = ELEMENT_COLORS[hero.element] ?? ELEMENT_COLORS.Light;
  const initials = hero.name
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  const skills = hero.skills.slice(0, 3);

  return (
    <figure className="hero-kit-glance" aria-label={`${hero.name} kit at a glance`}>
      <svg
        viewBox="0 0 1100 300"
        width="1100"
        height="300"
        role="img"
        aria-labelledby={`kit-${hero.slug}-title`}
      >
        <title id={`kit-${hero.slug}-title`}>
          {hero.name} kit at a glance — {hero.element} {hero.role}, skills S1 to S3
        </title>
        <rect width="1100" height="300" rx="10" fill="#07060a" />
        <rect
          x="1.5"
          y="1.5"
          width="1097"
          height="297"
          rx="9"
          fill="none"
          stroke={palette.fill}
          strokeOpacity="0.55"
          strokeWidth="2"
        />
        <rect x="24" y="24" width="180" height="252" rx="8" fill={palette.soft} />
        <circle cx="114" cy="110" r="54" fill="#07060a" stroke={palette.fill} strokeWidth="3" />
        <text
          x="114"
          y="122"
          textAnchor="middle"
          fill={palette.stroke}
          fontFamily="Cinzel, Georgia, serif"
          fontSize="36"
          fontWeight="600"
        >
          {initials}
        </text>
        <text
          x="114"
          y="190"
          textAnchor="middle"
          fill={palette.fill}
          fontFamily="Source Sans 3, system-ui, sans-serif"
          fontSize="18"
          fontWeight="700"
        >
          {hero.element}
        </text>
        <text
          x="114"
          y="216"
          textAnchor="middle"
          fill="#d8d2c4"
          fontFamily="Source Sans 3, system-ui, sans-serif"
          fontSize="15"
        >
          {hero.role}
        </text>

        <text
          x="230"
          y="58"
          fill="#c9a24a"
          fontFamily="Cinzel, Georgia, serif"
          fontSize="34"
          fontWeight="600"
        >
          {hero.name}
        </text>
        <text
          x="230"
          y="88"
          fill="#a39b8c"
          fontFamily="Source Sans 3, system-ui, sans-serif"
          fontSize="16"
        >
          {hero.rarity} · kit at a glance (unofficial schematic)
        </text>

        {skills.map((skill, i) => {
          const x = 230 + i * 280;
          return (
            <g key={skill.name}>
              <rect
                x={x}
                y="120"
                width="250"
                height="136"
                rx="8"
                fill="#121018"
                stroke={palette.fill}
                strokeOpacity="0.45"
              />
              <text
                x={x + 18}
                y="150"
                fill={palette.fill}
                fontFamily="Cinzel, Georgia, serif"
                fontSize="18"
                fontWeight="600"
              >
                {`S${i + 1}`}
              </text>
              <text
                x={x + 18}
                y="176"
                fill="#f2ebe0"
                fontFamily="Source Sans 3, system-ui, sans-serif"
                fontSize="16"
              >
                {skillLabelLines(skill.name).map((line, li) => (
                  <tspan key={line} x={x + 18} dy={li === 0 ? 0 : 20}>
                    {line}
                  </tspan>
                ))}
              </text>
              <text
                x={x + 18}
                y="230"
                fill="#8f8778"
                fontFamily="Source Sans 3, system-ui, sans-serif"
                fontSize="13"
              >
                sourced skill label
              </text>
              {i < skills.length - 1 ? (
                <path
                  d={`M ${x + 258} 180 L ${x + 272} 180`}
                  stroke="#c9a24a"
                  strokeWidth="2"
                  markerEnd="url(#kit-arrow)"
                />
              ) : null}
            </g>
          );
        })}
        <defs>
          <marker
            id="kit-arrow"
            markerWidth="8"
            markerHeight="8"
            refX="6"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L6,3 L0,6 Z" fill="#c9a24a" />
          </marker>
        </defs>
      </svg>
      <figcaption className="muted">
        Independent schematic — element colour field and skill labels only. No
        official character art.
      </figcaption>
    </figure>
  );
}
