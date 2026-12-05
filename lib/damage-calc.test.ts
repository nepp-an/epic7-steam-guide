import test from 'node:test';
import assert from 'node:assert/strict';
import { estimateDamage } from './damage-calc.ts';

test('estimateDamage returns a positive result for typical inputs', () => {
  const r = estimateDamage({
    attack: 3500,
    defense: 1000,
    skillMultiplier: 1,
    critDamage: 2.5,
    element: 'advantage',
    hitType: 'crit',
  });
  assert.ok(r.finalDamage > 0);
  assert.equal(Number(r.elementFactor.toFixed(2)), 1.1);
});
