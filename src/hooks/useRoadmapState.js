import { useEffect, useRef, useState } from 'react';
import {
  MILESTONES,
  STORAGE_KEY,
  TASKS,
  completeTask,
  createInitialState,
  getMilestoneForLevel,
  getNextMilestone,
  getProgressPercent,
  loadRoadmapState,
  saveRoadmapState,
} from '../utils/roadmapLogic';

export function useRoadmapState() {
  const [roadmapState, setRoadmapState] = useState(() => loadRoadmapState());
  const [displayedXp, setDisplayedXp] = useState(() => roadmapState.xp);
  const [levelUpData, setLevelUpData] = useState(null);
  const [floatingBursts, setFloatingBursts] = useState([]);
  const [isBouncing, setIsBouncing] = useState(false);
  const [bunnyExcited, setBunnyExcited] = useState(false);

  const burstIdRef = useRef(0);
  const prevXpRef = useRef(roadmapState.xp);

  const { xp, ktBalance, currentLevel, creditedLevels, completedTaskIds } = roadmapState;

  useEffect(() => {
    saveRoadmapState(roadmapState);
  }, [roadmapState]);

  useEffect(() => {
    function handleStorage(event) {
      if (event.key === STORAGE_KEY || event.key === null) {
        setRoadmapState(loadRoadmapState());
      }
    }
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  useEffect(() => {
    const startXp = prevXpRef.current;
    prevXpRef.current = xp;
    if (startXp === xp) return undefined;

    const duration = 560;
    const startTime = performance.now();
    let frameId;
    function tick(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayedXp(Math.round(startXp + (xp - startXp) * eased));
      if (t < 1) frameId = requestAnimationFrame(tick);
    }
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [xp]);

  function triggerHop(durationMs = 850) {
    setBunnyExcited(true);
    window.setTimeout(() => setBunnyExcited(false), durationMs);
  }

  function triggerXpFeedback(amount) {
    burstIdRef.current += 1;
    const id = burstIdRef.current;
    const offsetX = ((id % 3) - 1) * 18;
    setFloatingBursts((prev) => [...prev, { id, label: `+${amount} XP`, offsetX }]);
    setIsBouncing(true);
    triggerHop(950);
    window.setTimeout(() => setIsBouncing(false), 500);
    window.setTimeout(() => {
      setFloatingBursts((prev) => prev.filter((item) => item.id !== id));
    }, 1150);
  }

  function handleCompleteTask(taskId, onBeforeLevelUp) {
    const task = TASKS.find((t) => t.id === taskId);
    if (!task) return;
    const result = completeTask(roadmapState, taskId);
    if (!result.didUpdate) return;

    setRoadmapState(result.state);
    triggerXpFeedback(task.xpReward);

    if (result.newlyCreditedLevels.length > 0) {
      const highest = Math.max(...result.newlyCreditedLevels);
      const milestone = getMilestoneForLevel(highest);
      const rewardSum = result.newlyCreditedLevels.reduce(
        (sum, lvl) => sum + getMilestoneForLevel(lvl).rewardKt,
        0,
      );
      if (onBeforeLevelUp) onBeforeLevelUp();
      window.setTimeout(() => {
        setLevelUpData({ level: milestone.level, rank: milestone.rank, rewardKt: rewardSum });
      }, 280);
    }
  }

  function handleResetProgress() {
    setRoadmapState(createInitialState());
    setLevelUpData(null);
  }

  const currentMilestone = getMilestoneForLevel(currentLevel);
  const nextMilestone = getNextMilestone(currentLevel);
  const maxMilestone = MILESTONES[MILESTONES.length - 1];
  const targetXp = nextMilestone ? nextMilestone.requiredXp : maxMilestone.requiredXp;
  const xpRemaining = nextMilestone ? Math.max(0, targetXp - xp) : 0;
  const progressPercent = nextMilestone ? getProgressPercent(xp, targetXp) : 100;
  const trailPercent = Math.round((currentLevel / MILESTONES.length) * 100);
  const questsPercent = Math.round((completedTaskIds.length / TASKS.length) * 100);
  const pendingTasksCount = TASKS.filter((t) => !completedTaskIds.includes(t.id)).length;

  return {
    xp,
    displayedXp,
    ktBalance,
    currentLevel,
    creditedLevels,
    completedTaskIds,
    currentMilestone,
    nextMilestone,
    targetXp,
    xpRemaining,
    progressPercent,
    trailPercent,
    questsPercent,
    pendingTasksCount,
    floatingBursts,
    isBouncing,
    bunnyExcited,
    levelUpData,
    setLevelUpData,
    handleCompleteTask,
    handleResetProgress,
    triggerHop,
  };
}
