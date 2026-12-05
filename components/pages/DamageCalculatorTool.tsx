'use client';

import { useMemo, useState } from 'react';
import {
  estimateDamage,
  formatDamage,
  type ElementRelation,
  type HitType,
} from '@/lib/damage-calc';

function num(raw: string, fallback = 0): number {
  const v = Number(raw);
  return Number.isFinite(v) ? Math.max(0, v) : fallback;
}

export function DamageCalculatorTool() {
  const [attack, setAttack] = useState('3500');
  const [defense, setDefense] = useState('1000');
  const [skillPct, setSkillPct] = useState('100');
  const [critDmgPct, setCritDmgPct] = useState('250');
  const [element, setElement] = useState<ElementRelation>('neutral');
  const [hitType, setHitType] = useState<HitType>('crit');

  const result = useMemo(
    () =>
      estimateDamage({
        attack: num(attack),
        defense: num(defense),
        skillMultiplier: num(skillPct) / 100,
        critDamage: num(critDmgPct) / 100,
        element,
        hitType,
      }),
    [attack, defense, skillPct, critDmgPct, element, hitType],
  );

  const factors = [
    { label: 'Pre-defense', value: result.preDefense, max: Math.max(result.preDefense, 1) },
    {
      label: 'After defense',
      value: result.preDefense * result.defenseFactor,
      max: Math.max(result.preDefense, 1),
    },
    {
      label: 'After element',
      value: result.preDefense * result.defenseFactor * result.elementFactor,
      max: Math.max(result.preDefense, 1),
    },
    {
      label: 'Final (hit type)',
      value: result.finalDamage,
      max: Math.max(result.preDefense * Math.max(result.hitFactor, 1), result.finalDamage, 1),
    },
  ];

  return (
    <div className="card" id="calculator">
      <div className="task-grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(12rem,1fr))' }}>
        <label>
          Attack
          <input
            type="number"
            min={0}
            value={attack}
            onChange={(e) => setAttack(e.target.value)}
            inputMode="decimal"
          />
        </label>
        <label>
          Target defense
          <input
            type="number"
            min={0}
            value={defense}
            onChange={(e) => setDefense(e.target.value)}
            inputMode="decimal"
          />
        </label>
        <label>
          Skill multiplier %
          <input
            type="number"
            min={0}
            value={skillPct}
            onChange={(e) => setSkillPct(e.target.value)}
            inputMode="decimal"
          />
        </label>
        <label>
          Crit damage %
          <input
            type="number"
            min={0}
            value={critDmgPct}
            onChange={(e) => setCritDmgPct(e.target.value)}
            inputMode="decimal"
            disabled={hitType !== 'crit'}
          />
        </label>
        <label>
          Elemental advantage
          <select
            value={element}
            onChange={(e) => setElement(e.target.value as ElementRelation)}
          >
            <option value="advantage">Advantage (×1.1)</option>
            <option value="neutral">Neutral (×1.0)</option>
            <option value="disadvantage">Disadvantage (×1.0; miss risk)</option>
          </select>
        </label>
        <label>
          Hit type
          <select
            value={hitType}
            onChange={(e) => setHitType(e.target.value as HitType)}
          >
            <option value="crit">Critical</option>
            <option value="normal">Normal</option>
            <option value="crushing">Crushing (×1.3)</option>
            <option value="miss">Miss (×0.75)</option>
          </select>
        </label>
      </div>

      <p className="quick-answer" style={{ marginTop: '1rem' }}>
        <strong>Estimated damage: </strong>
        <span data-testid="damage-result">{formatDamage(result.finalDamage)}</span>
      </p>

      <div className="damage-live-bars" aria-label="Live damage breakdown graphic">
        {factors.map((f) => {
          const pct = Math.min(100, (f.value / f.max) * 100);
          return (
            <div className="damage-live-row" key={f.label}>
              <span className="damage-live-label">{f.label}</span>
              <span className="damage-live-track" aria-hidden="true">
                <span className="damage-live-fill" style={{ width: `${pct}%` }} />
              </span>
              <span className="damage-live-value">{formatDamage(f.value)}</span>
            </div>
          );
        })}
      </div>

      <ul className="muted">
        <li>Pre-defense: {formatDamage(result.preDefense)}</li>
        <li>Defense factor 300/(300+DEF): {result.defenseFactor.toFixed(4)}</li>
        <li>Element factor: ×{result.elementFactor.toFixed(2)}</li>
        <li>Hit factor: ×{result.hitFactor.toFixed(2)}</li>
      </ul>
    </div>
  );
}
