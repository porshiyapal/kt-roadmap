import { getProgressPercent } from '../utils/roadmapLogic';
import { CloseIcon } from './Icons';

function MilestoneDetailModal({ milestone, xp, currentLevel, onClose, onOpenQuests }) {
  if (!milestone) return null;

  const isUnlocked = xp >= milestone.requiredXp;
  const isCurrent = milestone.level === currentLevel;
  const pct = getProgressPercent(xp, milestone.requiredXp);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="detail-modal glass-surface" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="popover-close modal-close" aria-label="Close" onClick={onClose}>
          <CloseIcon />
        </button>

        <span className={`modal-badge ${isUnlocked ? 'is-unlocked' : 'is-locked'}`}>
          {isUnlocked ? (isCurrent ? 'Current Level ★' : 'Unlocked ✓') : 'Locked'}
        </span>

        <h3>
          Level {milestone.level} — {milestone.rank}
        </h3>
        <p className="modal-landmark">
          {milestone.tier} &nbsp;·&nbsp; KT MINER
        </p>
        <p className="modal-desc">{milestone.description}</p>

        <div className="popover-stats">
          <div className="popover-stat">
            <span>Required XP</span>
            <strong>{milestone.requiredXp.toLocaleString()} XP</strong>
          </div>
          <div className="popover-stat is-gold">
            <span>KT Reward</span>
            <strong>{milestone.reward}</strong>
          </div>
        </div>

        {isUnlocked ? (
          <div className="modal-status-box">✓ Reward auto-credited to your KT balance</div>
        ) : (
          <div className="modal-locked-progress">
            <div className="popover-progress-meta">
              <span>Progress toward Level {milestone.level}</span>
              <strong>{pct}%</strong>
            </div>
            <div className="popover-progress-bar">
              <div className="popover-progress-fill" style={{ width: `${pct}%` }} />
            </div>
            <p className="popover-hint">
              Earn {(milestone.requiredXp - xp).toLocaleString()} more XP to unlock.
            </p>
            <button type="button" className="modal-cta-btn" onClick={onOpenQuests}>
              Open Mining Tasks
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default MilestoneDetailModal;
