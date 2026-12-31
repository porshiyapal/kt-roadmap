import { CheckMark, LockIcon, StarIcon } from './Icons';

function MilestoneCard({ milestone, isUnlocked, isCredited, isCurrent, delay, onSelect }) {
  const cls = isCurrent ? 'is-current' : isUnlocked ? 'is-unlocked' : 'is-locked';
  const ktNumber = milestone.rewardKt.toLocaleString();

  return (
    <li style={{ '--card-delay': `${delay}s` }} className="milestone-grid-item">
      <button type="button" className={`folder-card ${cls}`} onClick={() => onSelect(milestone.level)}>
        <div className="folder-peek">
          <span className="folder-peek-label">
            {isCurrent ? 'Current' : isUnlocked ? 'Unlocked' : 'Locked'}
          </span>
          <span className="folder-lvl-tag">LVL {String(milestone.level).padStart(2, '0')}</span>
        </div>

        <div className="folder-body">
          <svg className="folder-curve-svg" viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true">
            <path
              d="M-2,18 C-2,8 8,2 18,2 L106,2 C124,2 132,12 142,20 C152,28 160,30 176,30 L282,30 C292,30 302,34 302,42 L-2,42 Z"
              className="folder-curve-fill"
            />
            <path
              d="M-2,18 C-2,8 8,2 18,2 L106,2 C124,2 132,12 142,20 C152,28 160,30 176,30 L282,30 C292,30 302,34 302,42"
              className="folder-curve-stroke"
            />
          </svg>

          <div className="folder-content">
            <div className="folder-title-row">
              <h4>{milestone.rank}</h4>
              <span className="folder-status-dot">
                {isCurrent ? <StarIcon /> : isUnlocked ? <CheckMark /> : <LockIcon />}
              </span>
            </div>
            <p className="folder-desc">{milestone.description}</p>

            <div className="folder-footer">
              <div className="folder-kt-big" title={isCredited ? 'KT Credited' : 'KT Reward'}>
                <strong>{ktNumber}</strong>
                <span>KT</span>
              </div>
              <span className="folder-xp">{milestone.requiredXp.toLocaleString()} XP</span>
            </div>
          </div>
        </div>
      </button>
    </li>
  );
}

export default MilestoneCard;
