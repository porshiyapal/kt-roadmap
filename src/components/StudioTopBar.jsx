import { useEffect, useRef } from 'react';
import { MILESTONES } from '../utils/roadmapLogic';
import ProgressRing from './ProgressRing';
import XpPopover from './XpPopover';

function StudioTopBar({
  currentLevel,
  currentMilestone,
  xp,
  displayedXp,
  ktBalance,
  nextMilestone,
  xpRemaining,
  progressPercent,
  pendingTasksCount,
  completedTaskIds,
  floatingBursts,
  isBouncing,
  xpPopupOpen,
  onToggleXpPopup,
  onCloseXpPopup,
  onCompleteTask,
  onReset,
}) {
  const xpWrapperRef = useRef(null);

  useEffect(() => {
    if (!xpPopupOpen) return undefined;

    function handleClickOutside(event) {
      if (xpWrapperRef.current && !xpWrapperRef.current.contains(event.target)) {
        onCloseXpPopup();
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [xpPopupOpen, onCloseXpPopup]);

  return (
    <header className="studio-topbar">
      <div className="topbar-meta left">
        <button
          type="button"
          className="topbar-back"
          aria-label="Go back"
          onClick={() => window.history.back()}
        >
          ←
        </button>
        <div className="meta-stack">
          <span>KT MINER</span>
          <strong>
            LVL 0{currentLevel} · 0{MILESTONES.length}
          </strong>
        </div>
      </div>

      <nav className="floating-pill-nav glass-surface" aria-label="Roadmap navigation">
        <a href="#top" className="nav-item is-active">
          <span className="nav-dot" aria-hidden="true" />
          Home
        </a>
        <a href="#winter-trail" className="nav-item">Trail</a>
        <a href="#milestones" className="nav-item">Levels</a>
        <button type="button" className="nav-item" onClick={onToggleXpPopup}>
          Tasks
        </button>
      </nav>

      <div className="topbar-meta right" ref={xpWrapperRef}>
        <div className="live-telemetry">
          <span className="live-dot" aria-hidden="true" />
          <span>{ktBalance.toLocaleString()} KT</span>
        </div>

        <button
          type="button"
          className={`xp-capsule glass-surface ${isBouncing ? 'is-bouncing' : ''} ${xpPopupOpen ? 'is-open' : ''}`}
          aria-expanded={xpPopupOpen}
          aria-haspopup="dialog"
          onClick={onToggleXpPopup}
        >
          {pendingTasksCount > 0 && <span className="xp-pulse-dot" aria-hidden="true" />}
          <ProgressRing percent={progressPercent} color="#c9a455" size={32} stroke={3}>
            <span className="pill-ring-text">{progressPercent}%</span>
          </ProgressRing>
          <strong className="pill-value">{displayedXp.toLocaleString()} XP</strong>
        </button>

        <div className="floating-bursts" aria-hidden="true">
          {floatingBursts.map((burst) => (
            <span key={burst.id} className="xp-burst" style={{ '--burst-x': `${burst.offsetX}px` }}>
              {burst.label}
            </span>
          ))}
        </div>

        {xpPopupOpen && (
          <XpPopover
            currentLevel={currentLevel}
            currentMilestone={currentMilestone}
            xp={xp}
            ktBalance={ktBalance}
            nextMilestone={nextMilestone}
            xpRemaining={xpRemaining}
            progressPercent={progressPercent}
            completedTaskIds={completedTaskIds}
            onCompleteTask={onCompleteTask}
            onReset={onReset}
            onClose={onCloseXpPopup}
          />
        )}
      </div>
    </header>
  );
}

export default StudioTopBar;
