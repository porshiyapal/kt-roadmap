import { useState } from 'react';
import { MILESTONES, TASKS } from '../utils/roadmapLogic';
import { CheckMark, GiftIcon, StarIcon } from './Icons';
import ProgressRing from './ProgressRing';

function FloatingRingDock({
  progressPercent,
  trailPercent,
  questsPercent,
  nextMilestone,
  xpRemaining,
  currentLevel,
  completedCount,
  onOpenQuests,
}) {
  const [activeDockTip, setActiveDockTip] = useState(null);

  const dockItems = [
    {
      id: 'level',
      label: `${progressPercent}%`,
      color: '#df4c41',
      title: 'Next Level Progress',
      sub: nextMilestone
        ? `${xpRemaining.toLocaleString()} XP left for Level ${nextMilestone.level}`
        : 'All levels unlocked!',
      percent: progressPercent,
      icon: <StarIcon />,
    },
    {
      id: 'trail',
      label: `${trailPercent}%`,
      color: '#46c28f',
      title: 'Trail Completed',
      sub: `${currentLevel} of ${MILESTONES.length} levels unlocked`,
      percent: trailPercent,
      icon: <CheckMark />,
    },
    {
      id: 'quests',
      label: `${questsPercent}%`,
      color: '#e6c56c',
      title: 'Mining Tasks',
      sub: `${completedCount} of ${TASKS.length} tasks done`,
      percent: questsPercent,
      icon: <GiftIcon />,
    },
  ];

  return (
    <aside className="floating-ring-dock" aria-label="Quick progress rings">
      {dockItems.map((item) => (
        <div
          key={item.id}
          className="dock-ring-item"
          onMouseEnter={() => setActiveDockTip(item.id)}
          onMouseLeave={() => setActiveDockTip(null)}
        >
          {activeDockTip === item.id && (
            <div className="dock-tooltip">
              <strong>{item.title}</strong>
              <span>{item.sub}</span>
              <div className="dock-tip-bar">
                <div
                  className="dock-tip-fill"
                  style={{ width: `${item.percent}%`, background: item.color }}
                />
              </div>
            </div>
          )}
          <button
            type="button"
            className="dock-ring-btn"
            onClick={onOpenQuests}
            aria-label={`${item.title}: ${item.label}`}
          >
            <ProgressRing percent={item.percent} color={item.color} size={42} stroke={3.5}>
              <span className="dock-ring-icon">{item.icon}</span>
            </ProgressRing>
            <span className="dock-ring-pct">{item.label}</span>
          </button>
        </div>
      ))}
    </aside>
  );
}

export default FloatingRingDock;
