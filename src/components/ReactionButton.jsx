import { useReactions } from '../hooks/useReactions.js';
import { playChime } from '../utils/sound.js';

export default function ReactionButton() {
  const { count, hasReacted, react } = useReactions();

  const handleClick = () => {
    react();
    playChime();
  };

  return (
    <div className="reaction-block">
      <button
        type="button"
        className={`love-pill${hasReacted ? ' active' : ''}`}
        onClick={handleClick}
        disabled={hasReacted}
      >
        <span>♥</span> {hasReacted ? 'Kamu suka surat ini' : 'Suka surat ini'}
      </button>
      <span className="reaction-count">
        {count === null ? 'memuat...' : `${count} orang tersentuh`}
      </span>
    </div>
  );
}
