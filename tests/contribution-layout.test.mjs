import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  DEFAULT_RING_CONFIG,
  buildContributionRingLayout,
  normalizeContributionHeight,
} from '../src/lib/contributionLayout.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SNAPSHOT_PATH = path.resolve(__dirname, '..', 'src', 'data', 'githubContributions.json');

test('normalizeContributionHeight is logarithmic, monotonic, bounded, and readable at count=1', () => {
  assert.equal(normalizeContributionHeight(0, 31), 0);
  assert.equal(normalizeContributionHeight(-5, 31), 0);

  const h1 = normalizeContributionHeight(1, 31);
  const h4 = normalizeContributionHeight(4, 31);
  const h12 = normalizeContributionHeight(12, 31);
  const h31 = normalizeContributionHeight(31, 31);

  assert.ok(h1 > 0 && h1 < h4 && h4 < h12 && h12 < h31, 'Heights must increase monotonically');
  assert.equal(h31, 1);

  const h1HighMax = normalizeContributionHeight(1, 50);
  assert.ok(
    h1HighMax >= 0.15 && h1HighMax <= 1,
    `Expected count=1 height >= 0.15 even at maxCount=50, got ${h1HighMax}`,
  );
});

test('buildContributionRingLayout keeps coordinates within ring bounds and is deterministic', () => {
  const sample = {
    totalContributions: 19,
    maxCount: 10,
    weeks: [
      [
        { date: '2026-01-01', count: 0, level: 0 },
        { date: '2026-01-02', count: 1, level: 1 },
        { date: '2026-01-03', count: 0, level: 0 },
        { date: '2026-01-04', count: 3, level: 2 },
        { date: '2026-01-05', count: 0, level: 0 },
        { date: '2026-01-06', count: 0, level: 0 },
        { date: '2026-01-07', count: 10, level: 4 },
      ],
      [
        { date: '2026-01-08', count: 0, level: 0 },
        { date: '2026-01-09', count: 5, level: 2 },
        { date: '2026-01-10', count: 0, level: 0 },
        { date: '2026-01-11', count: 0, level: 0 },
        { date: '2026-01-12', count: 0, level: 0 },
        { date: '2026-01-13', count: 0, level: 0 },
        { date: '2026-01-14', count: 0, level: 0 },
      ],
    ],
  };

  const first = buildContributionRingLayout(sample);
  const second = buildContributionRingLayout(sample);

  assert.deepEqual(first, second, 'Layout output must be deterministic across calls');
  assert.equal(first.activeCells.length, 4);
  assert.equal(first.dormantCells.length, 10);
  assert.equal(first.activeCells.length + first.dormantCells.length, 14);
  assert.equal(first.summary.activeDays, 4);
  assert.equal(first.summary.totalContributions, 19);

  for (const cell of [...first.activeCells, ...first.dormantCells, ...first.groundFloraCells]) {
    assert.ok(
      cell.radius >= DEFAULT_RING_CONFIG.innerRadius &&
        cell.radius <= DEFAULT_RING_CONFIG.outerRadius,
      `Cell radius ${cell.radius} out of bounds`,
    );
    const actualR = Math.hypot(cell.x, cell.z);
    assert.ok(Math.abs(actualR - cell.radius) < 1e-9);
  }
  for (const cell of first.dormantCells) {
    assert.equal(cell.count, 0);
    assert.ok(typeof cell.seed2 === 'number' && cell.seed2 >= 0 && cell.seed2 < 1);
  }
});

test('buildContributionRingLayout handles empty and malformed inputs gracefully', () => {
  for (const badInput of [null, undefined, {}, { weeks: [] }, { weeks: [null] }]) {
    const layout = buildContributionRingLayout(badInput);
    assert.deepEqual(layout.activeCells, []);
    assert.deepEqual(layout.dormantCells, []);
    assert.deepEqual(layout.groundFloraCells, []);
    assert.deepEqual(layout.waterCells, []);
    assert.deepEqual(layout.lilyPadCells, []);
    assert.deepEqual(layout.shrubCells, []);
    assert.deepEqual(layout.mushroomCells, []);
    assert.deepEqual(layout.fireflyCells, []);
    assert.equal(layout.summary.totalContributions, 0);
  }
});

test('quiet-day forest terrain partitions lagoons, lily pads, understory, mushrooms, and fireflies', async () => {
  const raw = await fs.readFile(SNAPSHOT_PATH, 'utf8');
  const snapshot = JSON.parse(raw);
  const first = buildContributionRingLayout(snapshot);
  const second = buildContributionRingLayout(snapshot);

  assert.deepEqual(first, second, 'Enhanced terrain layout must be deterministic');
  assert.ok(first.waterCells.length > 0, 'Expected lagoon waterCells');
  assert.ok(first.lilyPadCells.length > 0, 'Expected lilyPadCells');
  assert.ok(first.shrubCells.length > 0, 'Expected shrubCells');
  assert.ok(first.mushroomCells.length > 0, 'Expected mushroomCells');
  assert.ok(first.fireflyCells.length > 0, 'Expected fireflyCells');

  const waterDates = new Set();
  for (const cell of first.waterCells) {
    assert.equal(cell.count, 0);
    assert.equal(cell.orthoZeroNeighbors, 4);
    assert.ok(cell.dayIndex >= 1 && cell.dayIndex <= 5, 'Lagoons must stay inset from cliff edges');
    waterDates.add(cell.date);
  }

  for (const pad of first.lilyPadCells) {
    assert.ok(waterDates.has(pad.date), 'Lily pads must lie inside waterCells');
  }

  for (const cell of [...first.shrubCells, ...first.mushroomCells]) {
    assert.equal(cell.count, 0);
    assert.ok(cell.orthoZeroNeighbors < 4, 'Shrubs/mushrooms must stay outside lagoons');
    assert.equal(waterDates.has(cell.date), false);
  }

  for (const f of first.fireflyCells) {
    assert.ok(
      f.radius >= DEFAULT_RING_CONFIG.innerRadius && f.radius <= DEFAULT_RING_CONFIG.outerRadius,
    );
  }
});

test('checked-in githubContributions.json snapshot matches expected schema', async () => {
  const raw = await fs.readFile(SNAPSHOT_PATH, 'utf8');
  const snapshot = JSON.parse(raw);

  assert.equal(snapshot.username, 'aryanisran');
  assert.ok(snapshot.totalContributions > 0, 'Expected totalContributions > 0');
  assert.ok(snapshot.activeDays > 0, 'Expected activeDays > 0');
  assert.ok(Array.isArray(snapshot.weeks) && snapshot.weeks.length >= 52);

  for (const week of snapshot.weeks) {
    assert.ok(Array.isArray(week));
    for (const day of week) {
      assert.match(day.date, /^\d{4}-\d{2}-\d{2}$/);
      assert.ok(typeof day.count === 'number' && day.count >= 0);
      assert.ok(typeof day.level === 'number' && day.level >= 0 && day.level <= 4);
    }
  }
});
