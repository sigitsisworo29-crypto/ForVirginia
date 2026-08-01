export default function InkHeartDivider() {
  return (
    <div className="ink-divider" aria-hidden="true">
      <svg className="ink-heart" viewBox="0 0 100 90" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="inkTexture1" x="-60%" y="-60%" width="220%" height="220%">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="4" seed="11" result="grain" />
            <feColorMatrix
              in="grain"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.55 0"
              result="grainAlpha"
            />
            <feComposite in="SourceGraphic" in2="grainAlpha" operator="out" result="carved" />
            <feMerge>
              <feMergeNode in="SourceGraphic" />
              <feMergeNode in="carved" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M50 85 C 20 62, 2 42, 2 24 C 2 8, 15 -2, 30 4 C 40 8, 48 18, 50 24 C 52 18, 60 8, 70 4 C 85 -2, 98 8, 98 24 C 98 42, 80 62, 50 85 Z"
          fill="var(--gold)"
          filter="url(#inkTexture1)"
        />
      </svg>
    </div>
  );
}
