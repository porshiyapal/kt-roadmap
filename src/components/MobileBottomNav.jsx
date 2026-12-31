import { GiftIcon, GridIcon, HomeIcon, TrailIcon } from './Icons';

function MobileBottomNav({ pendingTasksCount, onOpenQuests }) {
  return (
    <nav className="mobile-bottom-nav glass-surface" aria-label="Mobile navigation">
      <a href="#top" className="mobile-nav-item is-active">
        <HomeIcon />
        <span>Home</span>
      </a>
      <a href="#winter-trail" className="mobile-nav-item">
        <TrailIcon />
        <span>Trail</span>
      </a>
      <a href="#milestones" className="mobile-nav-item">
        <GridIcon />
        <span>Levels</span>
      </a>
      <button type="button" className="mobile-nav-item" onClick={onOpenQuests}>
        <span className="mobile-nav-icon-wrap">
          <GiftIcon />
          {pendingTasksCount > 0 && <span className="mobile-nav-badge">{pendingTasksCount}</span>}
        </span>
        <span>Tasks</span>
      </button>
    </nav>
  );
}

export default MobileBottomNav;
