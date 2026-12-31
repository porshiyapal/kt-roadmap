import { GiftIcon } from './Icons';

function NextUnlockBanner({ nextMilestone, xpRemaining, ktBalance, onOpenQuests }) {
  return (
    <section className="next-unlock-banner enter-anim delay-2" aria-label="Next milestone unlock">
      <div className="next-unlock-copy">
        <div className="next-unlock-eyebrow">
          <GiftIcon />
          <span>{nextMilestone ? 'NEXT UNLOCK' : 'MAX RANK REACHED'}</span>
        </div>
        <p>
          {nextMilestone
            ? `Earn ${xpRemaining.toLocaleString()} more XP for Level ${nextMilestone.level} — ${nextMilestone.rank}`
            : 'All 8 KT Miner ranks unlocked.'}
        </p>
      </div>

      <button type="button" className="next-unlock-reward" onClick={onOpenQuests}>
        {nextMilestone ? nextMilestone.reward : `${ktBalance.toLocaleString()} KT`}
      </button>
    </section>
  );
}

export default NextUnlockBanner;
