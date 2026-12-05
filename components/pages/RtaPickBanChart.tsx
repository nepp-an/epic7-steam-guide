import { ExternalLink } from '@/components/ExternalLink';
import {
  RTA_STATS_FILTER,
  RTA_STATS_PAGE_UPDATED,
  RTA_STATS_SEASON,
  RTA_STATS_SOURCE,
  RTA_STATS_TOP20,
} from '@/lib/rta-stats';

function parseRate(raw: string): number {
  return Number.parseFloat(raw.replace('%', '').trim()) || 0;
}

/** Original SVG bar chart of locked Champion+ pick/ban rates — no letter grades. */
export function RtaPickBanChart() {
  const width = 1100;
  const rowH = 28;
  const top = 70;
  const left = 230;
  const barMax = 780;
  const height = top + RTA_STATS_TOP20.length * rowH + 40;
  const maxRate = Math.max(...RTA_STATS_TOP20.map((r) => parseRate(r.pick_ban_rate)), 1);

  return (
    <figure className="guide-diagram" id="rta-chart">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width={width}
        height={height}
        role="img"
        aria-label="Champion+ pick/ban rate top 20 bar chart from epic7rtastats.com"
      >
        <title>
          Epic7RTAStats Champion+ pick/ban rates top 20 — {RTA_STATS_SEASON},{' '}
          {RTA_STATS_PAGE_UPDATED}
        </title>
        <rect width={width} height={height} rx="10" fill="#07060a" />
        <rect
          x="1.5"
          y="1.5"
          width={width - 3}
          height={height - 3}
          rx="9"
          fill="none"
          stroke="#c9a24a"
          strokeOpacity="0.5"
          strokeWidth="2"
        />
        <text
          x="40"
          y="36"
          fill="#c9a24a"
          fontFamily="Cinzel, Georgia, serif"
          fontSize="22"
          fontWeight="600"
        >
          Champion+ pick/ban rate — top 20
        </text>
        <text
          x="40"
          y="58"
          fill="#a39b8c"
          fontFamily="Source Sans 3, system-ui, sans-serif"
          fontSize="13"
        >
          {RTA_STATS_SEASON} · {RTA_STATS_FILTER} · source updated {RTA_STATS_PAGE_UPDATED} ·
          community stats, not letter grades
        </text>
        {RTA_STATS_TOP20.map((row, i) => {
          const rate = parseRate(row.pick_ban_rate);
          const w = (rate / maxRate) * barMax;
          const y = top + i * rowH;
          return (
            <g key={row.rank}>
              <text
                x="220"
                y={y + 18}
                textAnchor="end"
                fill="#f2ebe0"
                fontFamily="Source Sans 3, system-ui, sans-serif"
                fontSize="13"
              >
                {row.rank}. {row.hero}
              </text>
              <rect
                x={left}
                y={y + 4}
                width={w}
                height="16"
                rx="3"
                fill={i < 5 ? '#c9a24a' : '#8b2e3a'}
                fillOpacity={i < 5 ? 0.85 : 0.75}
              />
              <text
                x={left + w + 8}
                y={y + 17}
                fill="#a39b8c"
                fontFamily="Source Sans 3, system-ui, sans-serif"
                fontSize="12"
              >
                {row.pick_ban_rate}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="muted">
        Exact rates from the locked{' '}
        <ExternalLink href={RTA_STATS_SOURCE}>epic7rtastats.com/heroes</ExternalLink>{' '}
        snapshot. Not an official Smilegate tier list; no SS/S/A grades invented
        here.
      </figcaption>
    </figure>
  );
}
