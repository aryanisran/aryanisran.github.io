import { execSync } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const OUTPUT_PATH = path.join(ROOT_DIR, 'src', 'data', 'githubContributions.json');
const USERNAME = process.env.GITHUB_CONTRIB_USER?.trim() || 'aryanisran';

const LEVEL_MAP = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

const QUERY = `
  query($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
            }
          }
        }
      }
    }
  }
`;

function resolveToken() {
  const envToken =
    process.env.GH_CONTRIB_TOKEN?.trim() || process.env.GITHUB_TOKEN?.trim() || '';
  if (envToken) {
    return envToken;
  }

  try {
    return execSync('gh auth token', {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return '';
  }
}

async function hasExistingSnapshot() {
  try {
    const stat = await fs.stat(OUTPUT_PATH);
    return stat.size > 0;
  } catch {
    return false;
  }
}

async function handleFailure(reason) {
  if (await hasExistingSnapshot()) {
    console.warn(`[sync:contributions] ${reason}. Keeping existing fallback snapshot.`);
    return;
  }
  console.error(`[sync:contributions] ${reason}, and no fallback snapshot exists.`);
  process.exitCode = 1;
}

function normalizeCalendar(calendar) {
  const rawWeeks = Array.isArray(calendar?.weeks) ? calendar.weeks : [];
  let activeDays = 0;
  let maxCount = 0;
  let firstDate = null;
  let lastDate = null;

  const weeks = rawWeeks.map((week) => {
    const days = Array.isArray(week?.contributionDays) ? week.contributionDays : [];
    return days.map((day) => {
      const count = Math.max(0, Number(day?.contributionCount) || 0);
      const level = LEVEL_MAP[day?.contributionLevel] ?? 0;
      const date = String(day?.date || '');

      if (count > 0) activeDays += 1;
      if (count > maxCount) maxCount = count;
      if (date) {
        if (!firstDate || date < firstDate) firstDate = date;
        if (!lastDate || date > lastDate) lastDate = date;
      }

      return { date, count, level };
    });
  });

  return {
    username: USERNAME,
    generatedAt: new Date().toISOString(),
    totalContributions: Math.max(0, Number(calendar?.totalContributions) || 0),
    activeDays,
    maxCount,
    firstDate,
    lastDate,
    weeks,
  };
}

async function run() {
  const token = resolveToken();
  if (!token) {
    await handleFailure('No GitHub token available (set GH_CONTRIB_TOKEN, GITHUB_TOKEN, or login with gh)');
    return;
  }

  let response;
  try {
    response = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'aryanisran-portfolio-sync',
      },
      body: JSON.stringify({
        query: QUERY,
        variables: { login: USERNAME },
      }),
    });
  } catch (err) {
    await handleFailure(`Network request failed: ${err?.message || err}`);
    return;
  }

  if (!response.ok) {
    await handleFailure(`GitHub GraphQL responded with HTTP ${response.status}`);
    return;
  }

  let payload;
  try {
    payload = await response.json();
  } catch (err) {
    await handleFailure(`Failed to parse GraphQL JSON: ${err?.message || err}`);
    return;
  }

  if (Array.isArray(payload?.errors) && payload.errors.length > 0) {
    const messages = payload.errors.map((e) => e.message).join('; ');
    await handleFailure(`GitHub GraphQL error: ${messages}`);
    return;
  }

  const calendar = payload?.data?.user?.contributionsCollection?.contributionCalendar;
  if (!calendar || !Array.isArray(calendar.weeks)) {
    await handleFailure('Unexpected GitHub GraphQL response shape');
    return;
  }

  const snapshot = normalizeCalendar(calendar);
  await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await fs.writeFile(OUTPUT_PATH, `${JSON.stringify(snapshot)}\n`, 'utf8');

  console.log(
    `[sync:contributions] Wrote ${snapshot.totalContributions} contributions (${snapshot.activeDays} active days across ${snapshot.weeks.length} weeks) to src/data/githubContributions.json`,
  );
}

run().catch(async (err) => {
  await handleFailure(`Unexpected error: ${err?.message || err}`);
});
