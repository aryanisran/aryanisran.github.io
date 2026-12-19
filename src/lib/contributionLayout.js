export const DEFAULT_RING_CONFIG = {
  innerRadius: 1.34,
  outerRadius: 2.24,
  islandInnerRadius: 1.2,
  islandOuterRadius: 2.38,
  minTreeHeight: 0.28,
  maxTreeHeight: 1.32,
  logFloorMax: 12,
  radialJitter: 0.024,
  angularJitter: 0.014,
  groundFloraChance: 0.32,
};

/**
 * Deterministic FNV-1a 32-bit hash returning a float in [0, 1).
 */
export function hashString(input) {
  const str = String(input ?? '');
  let hash = 0x811c9dc5;
  for (let i = 0; i < str.length; i += 1) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0) / 0x100000000;
}

/**
 * Logarithmic height normalization in [0, 1] so low-commit days stay
 * readable while peak merge/sprint days still stand out cleanly.
 */
export function normalizeContributionHeight(count, maxCount, logFloorMax = 12) {
  if (!(count > 0)) return 0;
  const effectiveMax = Math.max(Number(maxCount) || 0, logFloorMax);
  return Math.min(1, Math.log1p(count) / Math.log1p(effectiveMax));
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

/**
 * Maps a GitHub contribution calendar snapshot onto a theme-agnostic polar ring
 * layout so forest, city, or other instanced 3D renderers can share the same coordinates.
 */
export function buildContributionRingLayout(data, config = {}) {
  const cfg = { ...DEFAULT_RING_CONFIG, ...config };
  const rawWeeks = Array.isArray(data?.weeks) ? data.weeks : [];
  const weeks = rawWeeks.filter((week) => Array.isArray(week));
  const weekCount = weeks.length;

  if (weekCount === 0) {
    return {
      activeCells: [],
      dormantCells: [],
      groundFloraCells: [],
      waterCells: [],
      lilyPadCells: [],
      shrubCells: [],
      mushroomCells: [],
      fireflyCells: [],
      summary: {
        totalContributions: 0,
        activeDays: 0,
        maxCount: 0,
        weekCount: 0,
        firstDate: null,
        lastDate: null,
      },
    };
  }

  let scannedMax = 0;
  let scannedTotal = 0;
  let scannedActive = 0;
  let firstDate = null;
  let lastDate = null;

  for (let w = 0; w < weekCount; w += 1) {
    const days = weeks[w];
    for (let d = 0; d < days.length; d += 1) {
      const day = days[d];
      if (!day || typeof day !== 'object') continue;
      const count = Math.max(0, Number(day.count) || 0);
      scannedTotal += count;
      if (count > 0) scannedActive += 1;
      if (count > scannedMax) scannedMax = count;
      if (typeof day.date === 'string' && day.date) {
        if (!firstDate || day.date < firstDate) firstDate = day.date;
        if (!lastDate || day.date > lastDate) lastDate = day.date;
      }
    }
  }

  const maxCount = Math.max(Number(data?.maxCount) || 0, scannedMax);
  const totalContributions = Math.max(Number(data?.totalContributions) || 0, scannedTotal);
  const zeroGrid = Array.from({ length: weekCount }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => {
      const day = weeks[w]?.[d];
      return day && typeof day === 'object' ? (Math.max(0, Number(day.count) || 0) === 0 ? 1 : 0) : 0;
    }),
  );

  const activeCells = [];
  const dormantCells = [];
  const groundFloraCells = [];
  const waterCells = [];
  const lilyPadCells = [];
  const shrubCells = [];
  const mushroomCells = [];
  const fireflyCells = [];
  const radiusSpan = cfg.outerRadius - cfg.innerRadius;
  const heightSpan = cfg.maxTreeHeight - cfg.minTreeHeight;

  for (let weekIndex = 0; weekIndex < weekCount; weekIndex += 1) {
    const days = weeks[weekIndex];
    const baseAngle = (weekIndex / weekCount) * Math.PI * 2;

    for (let rawDayIndex = 0; rawDayIndex < days.length; rawDayIndex += 1) {
      const day = days[rawDayIndex];
      if (!day || typeof day !== 'object') continue;

      const dayIndex = clamp(rawDayIndex, 0, 6);
      const date = typeof day.date === 'string' ? day.date : `w${weekIndex}-d${dayIndex}`;
      const count = Math.max(0, Number(day.count) || 0);
      const level = clamp(Number(day.level) || 0, 0, 4);

      const seed = hashString(date);
      const seedR = hashString(`${date}:r`);
      const seedA = hashString(`${date}:a`);
      const seedRot = hashString(`${date}:rot`);

      const baseRadius = cfg.innerRadius + (dayIndex / 6) * radiusSpan;
      const radius = clamp(
        baseRadius + (seedR * 2 - 1) * cfg.radialJitter,
        cfg.innerRadius,
        cfg.outerRadius,
      );
      const angle = baseAngle + (seedA * 2 - 1) * cfg.angularJitter;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const rotationY = seedRot * Math.PI * 2;

      if (count > 0) {
        const heightNorm = normalizeContributionHeight(count, maxCount, cfg.logFloorMax);
        const height = cfg.minTreeHeight + heightNorm * heightSpan;
        activeCells.push({
          index: activeCells.length,
          date,
          count,
          level,
          weekIndex,
          dayIndex,
          angle,
          radius,
          x,
          z,
          heightNorm,
          height,
          seed,
          rotationY,
        });
      } else {
        const seed2 = hashString(`${date}:u`);
        const prevW = (weekIndex - 1 + weekCount) % weekCount;
        const nextW = (weekIndex + 1) % weekCount;
        const orthoZeroNeighbors =
          (zeroGrid[prevW]?.[dayIndex] || 0) +
          (zeroGrid[nextW]?.[dayIndex] || 0) +
          (dayIndex > 0 ? zeroGrid[weekIndex]?.[dayIndex - 1] || 0 : 0) +
          (dayIndex < 6 ? zeroGrid[weekIndex]?.[dayIndex + 1] || 0 : 0);

        const dormantCell = {
          index: dormantCells.length,
          date,
          count: 0,
          level: 0,
          weekIndex,
          dayIndex,
          angle,
          radius,
          x,
          z,
          heightNorm: 0,
          height: 0,
          seed,
          seed2,
          orthoZeroNeighbors,
          rotationY,
        };
        dormantCells.push(dormantCell);

        if (orthoZeroNeighbors === 4) {
          waterCells.push(dormantCell);
          if (seed2 < 0.22) {
            lilyPadCells.push(dormantCell);
          }
        } else {
          if (seed < 0.58) {
            shrubCells.push(dormantCell);
          }
          if (seed >= 0.42 && seed < 0.9) {
            mushroomCells.push(dormantCell);
          }
        }

        if (
          (orthoZeroNeighbors === 4 && seed < 0.42) ||
          (orthoZeroNeighbors < 4 && seed2 < 0.24)
        ) {
          fireflyCells.push({
            index: fireflyCells.length,
            date,
            x,
            z,
            radius,
            phase: seed * Math.PI * 2,
            speed: 0.35 + seed2 * 0.45,
            size: 1.6 + hashString(`${date}:fs`) * 1.8,
            colorMix: hashString(`${date}:fc`),
          });
        }

        if (seed < cfg.groundFloraChance) {
          groundFloraCells.push({
            index: groundFloraCells.length,
            date,
            count: 0,
            level: 0,
            weekIndex,
            dayIndex,
            angle,
            radius,
            x,
            z,
            heightNorm: 0,
            height: 0,
            seed,
            rotationY,
          });
        }
      }
    }
  }

  return {
    activeCells,
    dormantCells,
    groundFloraCells,
    waterCells,
    lilyPadCells,
    shrubCells,
    mushroomCells,
    fireflyCells,
    summary: {
      totalContributions,
      activeDays: scannedActive,
      maxCount,
      weekCount,
      firstDate: data?.firstDate || firstDate,
      lastDate: data?.lastDate || lastDate,
    },
  };
}
