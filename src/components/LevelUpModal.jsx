import { CONFETTI_PIECES } from '../data/trailConfig';

function LevelUpModal({ levelUpData, onClose }) {
  if (!levelUpData) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="levelup-modal glass-surface" onClick={(e) => e.stopPropagation()}>
        <div className="confetti-layer" aria-hidden="true">
          {CONFETTI_PIECES.map((piece) => (
            <span
              key={piece.id}
              className="confetti-piece"
              style={{
                left: piece.left,
                background: piece.color,
                animationDelay: `${piece.delay}s`,
                animationDuration: `${piece.duration}s`,
                '--spin': `${piece.rotate}deg`,
              }}
            />
          ))}
        </div>

        <div className="levelup-avatar">
          <img src="/cat-sparkler.jpg" alt="" />
        </div>

        <span className="modal-badge is-unlocked">LEVEL UP!</span>
        <h3>
          Level {levelUpData.level} — {levelUpData.rank}
        </h3>
        <p className="modal-desc">New KT Miner rank unlocked. Reward auto-credited.</p>
        <div className="levelup-reward-chip">+{levelUpData.rewardKt.toLocaleString()} KT Credited</div>

        <button type="button" className="modal-cta-btn" onClick={onClose}>
          Continue Mining
        </button>
      </div>
    </div>
  );
}

export default LevelUpModal;
