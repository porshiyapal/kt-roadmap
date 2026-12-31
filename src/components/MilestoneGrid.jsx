import { MILESTONES } from '../utils/roadmapLogic';
import MilestoneCard from './MilestoneCard';

function MilestoneGrid({ xp, currentLevel, creditedLevels, onSelectLevel }) {
  return (
    <div id="milestones" className="page-shell cards-shell">
      <ol className="milestone-cards-grid">
        {MILESTONES.map((milestone, idx) => {
          const isUnlocked = xp >= milestone.requiredXp;
          const isCredited = isUnlocked && creditedLevels.includes(milestone.level);
          const isCurrent = milestone.level === currentLevel;

          return (
            <MilestoneCard
              key={milestone.level}
              milestone={milestone}
              isUnlocked={isUnlocked}
              isCredited={isCredited}
              isCurrent={isCurrent}
              delay={0.12 + idx * 0.04}
              onSelect={onSelectLevel}
            />
          );
        })}
      </ol>
    </div>
  );
}

export default MilestoneGrid;
