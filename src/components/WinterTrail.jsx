import { useEffect, useRef, useState } from 'react';
import {
  PRAYER_FLAGS,
  SNOW_FLAKES,
  STONE_LAYOUT,
  TRAIL_PATH_D,
} from '../data/trailConfig';
import { getMilestoneForLevel, getProgressPercent } from '../utils/roadmapLogic';
import { CheckMark, LockIcon, StarIcon } from './Icons';

function WinterTrail({ xp, currentLevel, bunnyExcited, onSelectLevel }) {
  const [trackCursor, setTrackCursor] = useState({ x: 0.5, y: 0.5, active: false });
  const [hoveredLevel, setHoveredLevel] = useState(null);
  const scrollRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const scroller = scrollRef.current;
    const canvas = canvasRef.current;
    if (!scroller || !canvas) return;
    if (scroller.scrollWidth <= scroller.clientWidth) return;

    const stone = STONE_LAYOUT.find((s) => s.level === currentLevel) ?? STONE_LAYOUT[0];
    const targetX = (stone.x / 100) * canvas.offsetWidth - scroller.clientWidth / 2;
    scroller.scrollTo({ left: Math.max(0, targetX), behavior: 'smooth' });
  }, [currentLevel]);

  function handlePointerMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    setTrackCursor({
      x: Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)),
      y: Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height)),
      active: true,
    });
  }

  const currentStone = STONE_LAYOUT.find((s) => s.level === currentLevel) ?? STONE_LAYOUT[0];
  const hudMilestone = getMilestoneForLevel(hoveredLevel ?? currentLevel);
  const riderDx = trackCursor.active
    ? Math.max(-18, Math.min(18, (trackCursor.x * 100 - currentStone.x) * 0.48))
    : 0;
  const riderDy = trackCursor.active
    ? Math.max(-8, Math.min(4, (trackCursor.y * 100 - currentStone.y) * 0.24))
    : 0;
  const riderTilt = trackCursor.active ? Math.max(-8, Math.min(8, riderDx * 0.35)) : 0;

  return (
    <div className="track-scroll-shell" ref={scrollRef}>
      <div
        className="track-scene"
        ref={canvasRef}
        onMouseMove={handlePointerMove}
        onMouseLeave={() => {
          setTrackCursor({ x: 0.5, y: 0.5, active: false });
          setHoveredLevel(null);
        }}
      >
        <div className="trail-hud glass-surface" aria-live="polite">
          <span className="hud-dot" aria-hidden="true" />
          <div className="hud-copy">
            <strong>
              Level {hudMilestone.level} · {hudMilestone.rank}
            </strong>
            <span>
              {hudMilestone.requiredXp.toLocaleString()} XP · {hudMilestone.rewardShort}
            </span>
          </div>
        </div>

        <div className="prayer-flags-strand" aria-hidden="true">
          <span className="flag-post left" />
          <span className="flag-post right" />
          <div className="flags-row">
            {PRAYER_FLAGS.map((color, i) => (
              <span
                key={i}
                className="prayer-flag"
                style={{ background: color, animationDelay: `${i * 0.14}s` }}
              />
            ))}
          </div>
        </div>

        <svg className="track-path-svg" viewBox="0 0 1440 440" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="alpinePathGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#16332c" stopOpacity="0.58" />
              <stop offset="28%" stopColor="#c49d56" stopOpacity="0.88" />
              <stop offset="72%" stopColor="#fff8ea" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#e2edf2" stopOpacity="0.7" />
            </linearGradient>
          </defs>
          <path d={TRAIL_PATH_D} fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="22" strokeLinecap="round" />
          <path d={TRAIL_PATH_D} fill="none" stroke="url(#alpinePathGrad)" strokeWidth="8" strokeLinecap="round" strokeDasharray="3 13" />
          <path d={TRAIL_PATH_D} fill="none" stroke="rgba(22,51,44,0.28)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>

        <div className="stones-layer">
          {STONE_LAYOUT.map((pos) => {
            const milestone = getMilestoneForLevel(pos.level);
            const isUnlocked = xp >= milestone.requiredXp;
            const isCurrent = milestone.level === currentLevel;
            const isHovered = hoveredLevel === milestone.level;
            const cls = isCurrent ? 'is-current' : isUnlocked ? 'is-unlocked' : 'is-locked';
            const pct = getProgressPercent(xp, milestone.requiredXp);
            const edgeAlign = pos.x < 18 ? 'align-left' : pos.x > 82 ? 'align-right' : '';

            return (
              <div
                key={pos.level}
                className={`waypoint-anchor ${isHovered ? 'is-hovered' : ''}`}
                style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                onMouseEnter={() => setHoveredLevel(milestone.level)}
                onMouseLeave={() => setHoveredLevel((prev) => (prev === milestone.level ? null : prev))}
              >
                {isHovered && (
                  <div className={`waypoint-popup glass-surface ${edgeAlign}`} role="tooltip">
                    <div className="wp-top">
                      <span className="wp-elev">{milestone.tier}</span>
                      <span className={`wp-badge ${cls}`}>
                        {isCurrent ? 'Current' : isUnlocked ? 'Unlocked' : 'Locked'}
                      </span>
                    </div>

                    <div className="wp-title">
                      Level {milestone.level} — {milestone.rank}
                    </div>
                    <p className="wp-desc">{milestone.description}</p>

                    {!isUnlocked && (
                      <div className="wp-progress">
                        <div className="wp-progress-track">
                          <div className="wp-progress-fill" style={{ width: `${pct}%` }} />
                        </div>
                        <span>
                          {pct}% · {(milestone.requiredXp - xp).toLocaleString()} XP left
                        </span>
                      </div>
                    )}

                    <div className="wp-footer">
                      <strong className="wp-reward">{milestone.reward}</strong>
                      <span className="wp-cta">Tap for details →</span>
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  className={`stepping-stone ${cls}`}
                  style={{ transform: `scale(${pos.scale})` }}
                  onFocus={() => setHoveredLevel(milestone.level)}
                  onBlur={() => setHoveredLevel((prev) => (prev === milestone.level ? null : prev))}
                  onClick={() => onSelectLevel(milestone.level)}
                  aria-label={`Level ${milestone.level} ${milestone.rank} — ${milestone.rewardShort}`}
                >
                  {isCurrent && <span className="stone-beacon" aria-hidden="true" />}
                  <span className="stone-top">
                    <span className="stone-number">
                      {isUnlocked && !isCurrent ? <CheckMark /> : isCurrent ? <StarIcon /> : <LockIcon />}
                    </span>
                    <span className="stone-label">{milestone.level}</span>
                  </span>
                </button>
              </div>
            );
          })}

          {/* Summit Goal Badge with Sparkler Cat */}
          <div className="summit-cat-pin" aria-hidden="true">
            <img src="/cat-sparkler.jpg" alt="" />
          </div>

          {/* Active Level Rider Avatar Pin (Santa Cat) */}
          <div
            className={`track-cat-pin ${bunnyExcited ? 'is-excited' : ''}`}
            style={{
              left: `${currentStone.x}%`,
              top: `${currentStone.y}%`,
              '--bunny-dx': `${riderDx.toFixed(1)}px`,
              '--bunny-dy': `${riderDy.toFixed(1)}px`,
              '--bunny-tilt': `${riderTilt.toFixed(1)}deg`,
            }}
            aria-hidden="true"
          >
            <img src="/cat-santa.jpg" alt="" />
          </div>
        </div>

        <div className="snow-overlay" aria-hidden="true">
          {SNOW_FLAKES.map((flake) => (
            <span
              key={flake.id}
              className="snowflake"
              style={{
                left: flake.left,
                width: `${flake.size}px`,
                height: `${flake.size}px`,
                opacity: flake.opacity,
                filter: flake.blur ? `blur(${flake.blur}px)` : undefined,
                animationDuration: `${flake.duration}s`,
                animationDelay: `${flake.delay}s`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default WinterTrail;
