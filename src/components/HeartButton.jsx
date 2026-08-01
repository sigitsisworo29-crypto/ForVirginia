export default function HeartButton({ opened, onOpen }) {
  return (
    <button
      className={`heart-button${opened ? ' opened' : ''}`}
      onClick={onOpen}
      aria-label="Buka surat"
      type="button"
    >
      <svg viewBox="0 0 100 90" className="heart-svg" aria-hidden="true">
        <path d="M50 85 C 20 62, 2 42, 2 24 C 2 8, 15 -2, 30 4 C 40 8, 48 18, 50 24 C 52 18, 60 8, 70 4 C 85 -2, 98 8, 98 24 C 98 42, 80 62, 50 85 Z" />
      </svg>
      <span className="heart-glow" />
    </button>
  );
}
