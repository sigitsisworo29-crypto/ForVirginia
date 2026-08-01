import { forwardRef, useState } from 'react';

// Put your own song at public/music/song.mp3 (see public/music/README.txt)
const MUSIC_SRC = '/music/song.mp3';

const MusicPlayer = forwardRef(function MusicPlayer(_, audioRef) {
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(true);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={MUSIC_SRC}
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setReady(false)}
      />
      {ready && (
        <button
          type="button"
          className={`music-toggle${playing ? ' playing' : ''}`}
          onClick={toggle}
          aria-label={playing ? 'Matikan musik' : 'Putar musik'}
          title={playing ? 'Matikan musik' : 'Putar musik'}
        >
          <span className="music-toggle-bars" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      )}
    </>
  );
});

export default MusicPlayer;
