import { TASKS } from '../utils/roadmapLogic';
import { CloseIcon } from './Icons';

function XpPopover({
  currentLevel,
  currentMilestone,
  xp,
  ktBalance,
  nextMilestone,
  xpRemaining,
  progressPercent,
  completedTaskIds,
  onCompleteTask,
  onReset,
  onClose,
}) {
  return (
    <div className="xp-popover glass-surface" role="dialog" aria-label="XP details and quests">
      <div className="popover-header">
        <div>
          <span className="popover-eyebrow">XP &amp; MINING TASKS</span>
          <h3>
            Level {currentLevel} · {currentMilestone.rank}
          </h3>
        </div>
        <button
          type="button"
          className="popover-close"
          aria-label="Close XP popup"
          onClick={onClose}
        >
          <CloseIcon />
        </button>
      </div>

      <div className="popover-stats">
        <div className="popover-stat">
          <span>Total XP</span>
          <strong>{xp.toLocaleString()} XP</strong>
        </div>
        <div className="popover-stat is-gold">
          <span>KT Balance</span>
          <strong>{ktBalance.toLocaleString()} KT</strong>
        </div>
      </div>

      <div className="popover-progress-wrap">
        <div className="popover-progress-meta">
          <span>{nextMilestone ? `Next: Level ${nextMilestone.level}` : 'Max Level'}</span>
          <strong>{progressPercent}%</strong>
        </div>
        <div className="popover-progress-bar">
          <div className="popover-progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>
        {nextMilestone && (
          <p className="popover-hint">
            Earn {xpRemaining.toLocaleString()} more XP for <strong>{nextMilestone.reward}</strong>
          </p>
        )}
      </div>

      <div className="popover-tasks">
        <div className="popover-tasks-title">
          <span>MINING TASKS</span>
          <button type="button" className="popover-reset" onClick={onReset}>
            Reset
          </button>
        </div>

        {TASKS.map((task) => {
          const done = completedTaskIds.includes(task.id);
          return (
            <div key={task.id} className={`popover-task-row ${done ? 'is-done' : ''}`}>
              <div className="popover-task-copy">
                <strong>{task.title}</strong>
                <span>+{task.xpReward} XP</span>
              </div>
              <button
                type="button"
                className="popover-task-btn"
                disabled={done}
                onClick={() => onCompleteTask(task.id)}
              >
                {done ? 'Done ✓' : 'Claim'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default XpPopover;
