export const STORAGE_KEY = 'kt-roadmap-state-v3';

export const INITIAL_XP = 400;

export const MILESTONES = [
  {
    level: 1,
    rank: 'Rookie Miner',
    requiredXp: 0,
    rewardKt: 50,
    reward: '+50 KT',
    rewardShort: '50 KT',
    tier: 'TIER 01',
    description: 'Base mining unlocked. Start earning KT.',
    motif: 'acorn',
  },
  {
    level: 2,
    rank: 'Node Runner',
    requiredXp: 200,
    rewardKt: 100,
    reward: '+100 KT',
    rewardShort: '100 KT',
    tier: 'TIER 02',
    description: 'Steady uptime. Bonus KT unlocked.',
    motif: 'compass',
  },
  {
    level: 3,
    rank: 'Hash Builder',
    requiredXp: 500,
    rewardKt: 200,
    reward: '+200 KT',
    rewardShort: '200 KT',
    tier: 'TIER 03',
    description: 'Higher hashrate tier and KT drop.',
    motif: 'bell',
  },
  {
    level: 4,
    rank: 'Block Validator',
    requiredXp: 900,
    rewardKt: 350,
    reward: '+350 KT',
    rewardShort: '350 KT',
    tier: 'TIER 04',
    description: 'Verified mining streak reward.',
    motif: 'shield',
  },
  {
    level: 5,
    rank: 'Rig Operator',
    requiredXp: 1400,
    rewardKt: 500,
    reward: '+500 KT',
    rewardShort: '500 KT',
    tier: 'TIER 05',
    description: 'Scaled output across active rigs.',
    motif: 'lantern',
  },
  {
    level: 6,
    rank: 'Pool Leader',
    requiredXp: 2000,
    rewardKt: 700,
    reward: '+700 KT',
    rewardShort: '700 KT',
    tier: 'TIER 06',
    description: 'Top-tier pool share reward.',
    motif: 'pine',
  },
  {
    level: 7,
    rank: 'Chain Guardian',
    requiredXp: 2700,
    rewardKt: 950,
    reward: '+950 KT',
    rewardShort: '950 KT',
    tier: 'TIER 07',
    description: 'High-yield validator milestone.',
    motif: 'crown',
  },
  {
    level: 8,
    rank: 'Genesis Whale',
    requiredXp: 3500,
    rewardKt: 1300,
    reward: '+1,300 KT',
    rewardShort: '1,300 KT',
    tier: 'TIER 08',
    description: 'Max KT Miner rank unlocked.',
    motif: 'star',
  },
];

export const TASKS = [
  {
    id: 'daily-checkin',
    title: 'Daily Mining Check-In',
    description: 'Keep your active mining session running.',
    xpReward: 100,
  },
  {
    id: 'decorate-pine',
    title: 'Activate Hash Boost',
    description: 'Boost mining output for 24 hours.',
    xpReward: 400,
  },
  {
    id: 'wrap-presents',
    title: 'Validate 10 Blocks',
    description: 'Confirm mined blocks on the network.',
    xpReward: 500,
  },
  {
    id: 'frost-trail',
    title: 'Join Mining Pool',
    description: 'Contribute hashrate to a pool.',
    xpReward: 600,
  },
  {
    id: 'lantern-watch',
    title: '7-Day Uptime Streak',
    description: 'Mine continuously for 7 days.',
    xpReward: 700,
  },
  {
    id: 'north-star-summit',
    title: 'Complete Genesis Tier',
    description: 'Reach max rank on KT Miner.',
    xpReward: 800,
  },
];

const VALID_LEVELS = new Set(MILESTONES.map((m) => m.level));
const VALID_TASK_IDS = new Set(TASKS.map((t) => t.id));
const MILESTONE_BY_LEVEL = new Map(MILESTONES.map((m) => [m.level, m]));
const TASK_BY_ID = new Map(TASKS.map((t) => [t.id, t]));

export function getLevelForXp(xp) {
  const safeXp = Math.max(0, Number.isFinite(xp) ? Math.floor(xp) : 0);
  let level = MILESTONES[0].level;

  for (const milestone of MILESTONES) {
    if (safeXp >= milestone.requiredXp) {
      level = milestone.level;
    }
  }

  return level;
}

export function getMilestoneForLevel(level) {
  return MILESTONE_BY_LEVEL.get(Number(level)) ?? MILESTONES[0];
}

export function getNextMilestone(level) {
  return MILESTONES.find((milestone) => milestone.level === level + 1) ?? null;
}

export function getProgressPercent(xp, targetXp) {
  const safeXp = Math.max(0, Number.isFinite(xp) ? xp : 0);
  if (!Number.isFinite(targetXp) || targetXp <= 0) {
    return 100;
  }

  return Math.min(100, Math.floor((safeXp / targetXp) * 100));
}

function getUniqueSortedLevels(levels, xp) {
  if (!Array.isArray(levels)) {
    return [];
  }

  const seen = new Set();
  for (const rawLevel of levels) {
    const level = Number(rawLevel);
    const milestone = MILESTONE_BY_LEVEL.get(level);
    if (VALID_LEVELS.has(level) && milestone && xp >= milestone.requiredXp) {
      seen.add(level);
    }
  }

  return [...seen].sort((a, b) => a - b);
}

function getUniqueTaskIds(taskIds) {
  if (!Array.isArray(taskIds)) {
    return [];
  }

  const seen = new Set();
  for (const id of taskIds) {
    if (typeof id === 'string' && VALID_TASK_IDS.has(id)) {
      seen.add(id);
    }
  }

  return [...seen];
}

export function reconcileState(rawState) {
  const rawXp = Number(rawState?.xp);
  const xp = Number.isFinite(rawXp) && rawXp >= 0 ? Math.floor(rawXp) : INITIAL_XP;
  const completedTaskIds = getUniqueTaskIds(rawState?.completedTaskIds);

  const rawLevels = Array.isArray(rawState?.creditedLevels)
    ? rawState.creditedLevels
    : [];
  const hadInvalidCreditedLevel = rawLevels.some((rawLevel) => {
    const level = Number(rawLevel);
    const milestone = MILESTONE_BY_LEVEL.get(level);
    return !milestone || !VALID_LEVELS.has(level) || xp < milestone.requiredXp;
  });

  const creditedSet = new Set(getUniqueSortedLevels(rawLevels, xp));
  const currentLevel = getLevelForXp(xp);

  const newlyCreditedLevels = [];
  let newlyCreditedKt = 0;

  for (const milestone of MILESTONES) {
    if (xp >= milestone.requiredXp && !creditedSet.has(milestone.level)) {
      creditedSet.add(milestone.level);
      newlyCreditedLevels.push(milestone.level);
      newlyCreditedKt += milestone.rewardKt;
    }
  }

  const creditedLevels = [...creditedSet].sort((a, b) => a - b);
  const expectedKtFromLevels = creditedLevels.reduce(
    (sum, lvl) => sum + (MILESTONE_BY_LEVEL.get(lvl)?.rewardKt ?? 0),
    0,
  );
  const rawKtBalance = Number(rawState?.ktBalance);
  const hasValidKtBalance = Number.isFinite(rawKtBalance) && rawKtBalance >= 0;

  const ktBalance =
    hasValidKtBalance && !hadInvalidCreditedLevel
      ? Math.floor(rawKtBalance) + newlyCreditedKt
      : expectedKtFromLevels;

  return {
    state: {
      xp,
      ktBalance,
      currentLevel,
      creditedLevels,
      completedTaskIds,
    },
    newlyCreditedLevels,
  };
}

export function createInitialState() {
  return reconcileState({
    xp: INITIAL_XP,
    ktBalance: 0,
    creditedLevels: [],
    completedTaskIds: [],
  }).state;
}

export function completeTask(state, taskId) {
  const task = TASK_BY_ID.get(taskId);
  if (!task || task.xpReward <= 0) {
    return { state, didUpdate: false, newlyCreditedLevels: [] };
  }

  if (state.completedTaskIds.includes(taskId)) {
    return { state, didUpdate: false, newlyCreditedLevels: [] };
  }

  const { state: nextState, newlyCreditedLevels } = reconcileState({
    ...state,
    xp: state.xp + task.xpReward,
    completedTaskIds: [...state.completedTaskIds, taskId],
  });

  return { state: nextState, didUpdate: true, newlyCreditedLevels };
}

export function addXp(state, amount) {
  const xpGain = Number.isFinite(amount) && amount > 0 ? Math.floor(amount) : 0;
  if (xpGain === 0) {
    return { state, didUpdate: false, newlyCreditedLevels: [] };
  }

  const { state: nextState, newlyCreditedLevels } = reconcileState({
    ...state,
    xp: state.xp + xpGain,
  });

  return { state: nextState, didUpdate: true, newlyCreditedLevels };
}

export function claimLevelReward(state, level) {
  const milestone = MILESTONE_BY_LEVEL.get(Number(level));
  if (!milestone) {
    return { state, status: 'invalid' };
  }

  if (state.xp < milestone.requiredXp) {
    return { state, status: 'locked' };
  }

  if (state.creditedLevels.includes(milestone.level)) {
    return { state, status: 'already_claimed' };
  }

  const { state: nextState } = reconcileState({
    ...state,
    creditedLevels: [...state.creditedLevels, milestone.level],
    ktBalance: state.ktBalance + milestone.rewardKt,
  });

  return { state: nextState, status: 'claimed' };
}

function getDefaultStorage() {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function loadRoadmapState(storage = getDefaultStorage()) {
  if (!storage) {
    return createInitialState();
  }

  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) {
      return createInitialState();
    }

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') {
      return createInitialState();
    }

    return reconcileState(parsed).state;
  } catch {
    return createInitialState();
  }
}

export function saveRoadmapState(state, storage = getDefaultStorage()) {
  if (!storage) {
    return false;
  }

  try {
    storage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        xp: state.xp,
        ktBalance: state.ktBalance,
        creditedLevels: state.creditedLevels,
        completedTaskIds: state.completedTaskIds,
      }),
    );
    return true;
  } catch {
    return false;
  }
}
