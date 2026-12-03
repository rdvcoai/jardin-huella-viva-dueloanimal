import assert from 'node:assert/strict';
import { isChristmasSeasonActive, CHRISTMAS_SEASON_CONFIG } from '../src/config/seasonalConfig.ts';
import { getActiveGestureCategories, getActiveGestureOptions } from '../src/data/gestures.ts';

assert.equal(CHRISTMAS_SEASON_CONFIG.timezone, 'America/Bogota');
assert.equal(CHRISTMAS_SEASON_CONFIG.label, 'Especial de Navidad');

// Boundary tests in America/Bogota (UTC-5)
assert.equal(isChristmasSeasonActive(new Date('2026-11-30T23:59:59-05:00')), false, 'Before Dec 1 2026 should be false');
assert.equal(isChristmasSeasonActive(new Date('2026-12-01T00:00:00-05:00')), true, 'Dec 1 2026 00:00 should be true');
assert.equal(isChristmasSeasonActive(new Date('2026-12-24T23:59:59-05:00')), true, 'Dec 24 2026 should be true');
assert.equal(isChristmasSeasonActive(new Date('2027-01-06T23:59:59-05:00')), true, 'Jan 6 2027 23:59:59 Bogota should be true');
assert.equal(isChristmasSeasonActive(new Date('2027-01-07T00:00:00-05:00')), false, 'Jan 7 2027 00:00:00 Bogota should be false');

// UTC equivalent checks for Bogota midnight (05:00 UTC)
assert.equal(isChristmasSeasonActive(new Date('2027-01-07T04:59:59Z')), true, '04:59:59Z is 23:59:59 Jan 6 in Bogota');
assert.equal(isChristmasSeasonActive(new Date('2027-01-07T05:00:00Z')), false, '05:00:00Z is 00:00:00 Jan 7 in Bogota');

// Catalog active vs expired
const activeDate = new Date('2026-12-15T12:00:00-05:00');
const activeCats = getActiveGestureCategories(activeDate);
const activeGifts = getActiveGestureOptions(activeDate).filter((g) => g.category === 'temporada');
assert.equal(activeCats.some((c) => c.key === 'temporada'), true);
assert.deepEqual(
  activeGifts.map((g) => g.label),
  ['Corona navideña', 'Bota navideña', 'Bastoncito de dulce navideño', 'Arbolito de Navidad']
);

const expiredDate = new Date('2027-01-07T00:00:00-05:00');
const expiredCats = getActiveGestureCategories(expiredDate);
const expiredGifts = getActiveGestureOptions(expiredDate).filter((g) => g.category === 'temporada');
assert.equal(expiredCats.some((c) => c.key === 'temporada'), false);
assert.equal(expiredGifts.length, 0);

console.log('PASS: All Christmas season boundary & catalog tests passed (America/Bogota).');
