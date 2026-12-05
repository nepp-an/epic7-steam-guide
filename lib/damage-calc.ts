/** Unofficial Epic Seven damage estimate.
 * Community-documented shape (Reddit / common calculators):
 * Damage ≈ Attack * SkillMultiplier * HitType * Element * (300 / (300 + Defense))
 * Elemental advantage ≈ ×1.1; disadvantage does not reduce damage directly (miss chance instead).
 * This is not an official Smilegate formula and omits many skill-specific scalars.
 */

export type ElementRelation = 'advantage' | 'neutral' | 'disadvantage';
export type HitType = 'normal' | 'crit' | 'crushing' | 'miss';

export type DamageInput = {
  attack: number;
  defense: number;
  skillMultiplier: number; // e.g. 1.0 = 100%
  critDamage: number; // e.g. 1.5 = 150% displayed crit damage
  element: ElementRelation;
  hitType: HitType;
};

export type DamageResult = {
  preDefense: number;
  defenseFactor: number;
  elementFactor: number;
  hitFactor: number;
  finalDamage: number;
};

export function elementFactor(element: ElementRelation): number {
  if (element === 'advantage') return 1.1;
  // Disadvantage mainly raises miss chance in classic writeups; damage multiplier stays 1.
  return 1;
}

export function hitFactor(hitType: HitType, critDamage: number): number {
  switch (hitType) {
    case 'miss':
      return 0.75;
    case 'crushing':
      return 1.3;
    case 'crit':
      return Math.max(critDamage, 0);
    default:
      return 1;
  }
}

export function estimateDamage(input: DamageInput): DamageResult {
  const attack = Math.max(0, input.attack);
  const defense = Math.max(0, input.defense);
  const skill = Math.max(0, input.skillMultiplier);
  const preDefense = attack * skill;
  const defenseFactor = 300 / (300 + defense);
  const el = elementFactor(input.element);
  const hit = hitFactor(input.hitType, input.critDamage);
  const finalDamage = preDefense * defenseFactor * el * hit;
  return {
    preDefense,
    defenseFactor,
    elementFactor: el,
    hitFactor: hit,
    finalDamage,
  };
}

export function formatDamage(n: number): string {
  if (!Number.isFinite(n)) return '—';
  return Math.round(n).toLocaleString('en-US');
}
