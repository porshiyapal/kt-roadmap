import { useEffect, useState } from 'react';
import './App.css';
import EditorialHero from './components/EditorialHero';
import FloatingRingDock from './components/FloatingRingDock';
import LevelUpModal from './components/LevelUpModal';
import MilestoneDetailModal from './components/MilestoneDetailModal';
import MilestoneGrid from './components/MilestoneGrid';
import MobileBottomNav from './components/MobileBottomNav';
import NextUnlockBanner from './components/NextUnlockBanner';
import StudioTopBar from './components/StudioTopBar';
import WinterTrail from './components/WinterTrail';
import { useRoadmapState } from './hooks/useRoadmapState';
import { getMilestoneForLevel } from './utils/roadmapLogic';

function App() {
  const {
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
  } = useRoadmapState();

  const [xpPopupOpen, setXpPopupOpen] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState(null);

  useEffect(() => {
    if (!xpPopupOpen && selectedLevel === null && !levelUpData) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setXpPopupOpen(false);
        setSelectedLevel(null);
        setLevelUpData(null);
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [xpPopupOpen, selectedLevel, levelUpData, setLevelUpData]);

  const selectedMilestone = selectedLevel !== null ? getMilestoneForLevel(selectedLevel) : null;

  function openQuests() {
    setSelectedLevel(null);
    setXpPopupOpen(true);
  }

  function handleSelectLevel(level) {
    setXpPopupOpen(false);
    setSelectedLevel(level);
  }

  function handleTaskClaim(taskId) {
    handleCompleteTask(taskId, () => setXpPopupOpen(false));
  }

  function handleReset() {
    handleResetProgress();
    setSelectedLevel(null);
  }

  return (
    <div className="roadmap-page">
      {/* Unified Continuous Himalayan World Texture Behind Entire App */}
      <div className="world-backdrop" aria-hidden="true">
        <img src="/himalayan-winter.jpg" alt="" className="world-backdrop-img" />
        <div className="world-backdrop-veil" />
        <div className="world-mist-band" />
      </div>

      <div className="page-content-layer">
        <FloatingRingDock
          progressPercent={progressPercent}
          trailPercent={trailPercent}
          questsPercent={questsPercent}
          nextMilestone={nextMilestone}
          xpRemaining={xpRemaining}
          currentLevel={currentLevel}
          completedCount={completedTaskIds.length}
          onOpenQuests={openQuests}
        />

        <StudioTopBar
          currentLevel={currentLevel}
          currentMilestone={currentMilestone}
          xp={xp}
          displayedXp={displayedXp}
          ktBalance={ktBalance}
          nextMilestone={nextMilestone}
          xpRemaining={xpRemaining}
          progressPercent={progressPercent}
          pendingTasksCount={pendingTasksCount}
          completedTaskIds={completedTaskIds}
          floatingBursts={floatingBursts}
          isBouncing={isBouncing}
          xpPopupOpen={xpPopupOpen}
          onToggleXpPopup={() => {
            setSelectedLevel(null);
            setXpPopupOpen((open) => !open);
          }}
          onCloseXpPopup={() => setXpPopupOpen(false)}
          onCompleteTask={handleTaskClaim}
          onReset={handleReset}
        />

        <EditorialHero
          currentLevel={currentLevel}
          currentMilestone={currentMilestone}
          displayedXp={displayedXp}
          targetXp={targetXp}
          progressPercent={progressPercent}
          bunnyExcited={bunnyExcited}
          onBunnyHop={() => triggerHop(850)}
          onOpenQuests={openQuests}
        />

        <div className="page-shell">
          <NextUnlockBanner
            nextMilestone={nextMilestone}
            xpRemaining={xpRemaining}
            ktBalance={ktBalance}
            onOpenQuests={openQuests}
          />

          <div id="winter-trail" className="section-heading-row enter-anim delay-3">
            <h2 id="milestone-track-heading">Mining Roadmap</h2>
            <span className="mobile-swipe-hint">Swipe →</span>
          </div>
        </div>

        <section className="track-section enter-anim delay-3" aria-labelledby="milestone-track-heading">
          <WinterTrail
            xp={xp}
            currentLevel={currentLevel}
            bunnyExcited={bunnyExcited}
            onSelectLevel={handleSelectLevel}
          />

          <MilestoneGrid
            xp={xp}
            currentLevel={currentLevel}
            creditedLevels={creditedLevels}
            onSelectLevel={handleSelectLevel}
          />
        </section>

        <MilestoneDetailModal
          milestone={selectedMilestone}
          xp={xp}
          currentLevel={currentLevel}
          onClose={() => setSelectedLevel(null)}
          onOpenQuests={openQuests}
        />

        <LevelUpModal
          levelUpData={levelUpData}
          onClose={() => setLevelUpData(null)}
        />

        <MobileBottomNav
          pendingTasksCount={pendingTasksCount}
          onOpenQuests={openQuests}
        />
      </div>
    </div>
  );
}

export default App;
