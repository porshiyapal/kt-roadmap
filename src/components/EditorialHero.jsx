import { useState } from 'react';
import { ArrowCircleIcon } from './Icons';

function EditorialHero({
  currentLevel,
  currentMilestone,
  displayedXp,
  targetXp,
  progressPercent,
  bunnyExcited,
  onBunnyHop,
  onOpenQuests,
}) {
  const [heroCursor, setHeroCursor] = useState({ x: 0, y: 0 });

  function handlePointerMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    setHeroCursor({
      x: ((event.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((event.clientY - rect.top) / rect.height - 0.5) * 2,
    });
  }

  return (
    <section
      id="top"
      className="editorial-hero"
      onMouseMove={handlePointerMove}
      onMouseLeave={() => setHeroCursor({ x: 0, y: 0 })}
    >
      <div className="hero-inner">
        <div className="hero-copy enter-anim">
          <span className="hero-kicker">
            KT MINER &nbsp;·&nbsp; LEVEL {currentLevel} &nbsp;/&nbsp; {currentMilestone.rank.toUpperCase()}
          </span>
          <h1 className="hero-headline">
            mine more,
            <br />
            earn more<span className="headline-dot">.</span>
          </h1>

          <div className="hero-progress-inline">
            <div
              className="inline-bar-track"
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="inline-bar-fill"
                style={{
                  width: `${progressPercent}%`,
                  minWidth: progressPercent > 0 ? '10px' : '0px',
                }}
              />
            </div>
            <span className="inline-bar-meta">
              Level {currentLevel} · {displayedXp.toLocaleString()} / {targetXp.toLocaleString()} XP ·{' '}
              <strong>{progressPercent}%</strong>
            </span>
          </div>

          <button type="button" className="hero-cta-link" onClick={onOpenQuests}>
            <span>MINING TASKS</span>
            <ArrowCircleIcon />
          </button>
        </div>

        {/* Interactive Glossy Sticker Cards for User's Two Cats */}
        <div className="hero-squad-stage">
          <button
            type="button"
            className={`hero-cat-duo ${bunnyExcited ? 'is-excited' : ''}`}
            onClick={onBunnyHop}
            aria-label="Tap cats"
          >
            <div
              className="cat-sticker is-back"
              style={{
                '--mx': `${(heroCursor.x * 10).toFixed(1)}px`,
                '--my': `${(heroCursor.y * 5).toFixed(1)}px`,
                '--mrot': `${(-7 + heroCursor.x * -3.5).toFixed(1)}deg`,
              }}
            >
              <img src="/cat-sparkler.jpg" alt="Cat holding sparkler in red scarf" />
            </div>

            <div
              className="cat-sticker is-front"
              style={{
                '--mx': `${(heroCursor.x * 15).toFixed(1)}px`,
                '--my': `${(heroCursor.y * 7).toFixed(1)}px`,
                '--mrot': `${(3 + heroCursor.x * 4).toFixed(1)}deg`,
              }}
            >
              <img src="/cat-santa.jpg" alt="Cat wearing Santa hat" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}

export default EditorialHero;
