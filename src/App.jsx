import { useState, useCallback, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import Navbar from './components/Navbar.jsx';
import Petals from './components/Petals.jsx';
import HeartButton from './components/HeartButton.jsx';
import Letter from './components/Letter.jsx';
import InkHeartDivider from './components/InkHeartDivider.jsx';
import Gallery from './components/Gallery.jsx';
import ReactionButton from './components/ReactionButton.jsx';
import Guestbook from './components/Guestbook.jsx';
import MusicPlayer from './components/MusicPlayer.jsx';
import { recipientName } from './data/letterContent.js';
import { playChime } from './utils/sound.js';

export default function App() {
  const [opened, setOpened] = useState(false);
  const [letterFinished, setLetterFinished] = useState(false);
  const glowRef = useRef(null);
  const audioRef = useRef(null);

  useEffect(() => {
    const handleMove = (e) => {
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${e.clientX - 150}px, ${e.clientY - 150}px)`;
      }
    };
    window.addEventListener('pointermove', handleMove);
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  const handleOpen = useCallback(() => {
    if (opened) return;
    setOpened(true);
    playChime();
    if (navigator.vibrate) navigator.vibrate([20, 40, 20]);

    if (audioRef.current) {
      audioRef.current.volume = 0.55;
      audioRef.current.play().catch(() => {
        /* autoplay may still be blocked on some browsers — the music toggle button lets them start it manually */
      });
    }

    const heartShape =
      typeof confetti.shapeFromText === 'function'
        ? confetti.shapeFromText({ text: '🤍', scalar: 2 })
        : undefined;

    confetti({
      particleCount: 40,
      spread: 70,
      startVelocity: 28,
      gravity: 0.6,
      scalar: 1.1,
      colors: ['#ff5c87', '#cfa46b', '#ffc2d6'],
      shapes: heartShape ? [heartShape] : undefined,
      origin: { y: 0.45 },
    });

    setTimeout(() => {
      document.getElementById('letter-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 500);
  }, [opened]);

  const handleLetterFinish = useCallback(() => {
    setLetterFinished(true);
    confetti({
      particleCount: 60,
      spread: 90,
      startVelocity: 32,
      gravity: 0.7,
      scalar: 1,
      colors: ['#ff5c87', '#cfa46b', '#ffc2d6'],
      origin: { y: 0.5 },
    });
  }, []);

  return (
    <div className="page">
      <Navbar />
      <div className="cursor-glow" ref={glowRef} aria-hidden="true" />
      <Petals />
      <MusicPlayer ref={audioRef} />

      <section className="hero" id="hero">
        <p className="eyebrow">Hari Girlfriend Sedunia</p>
        <h1 className="hero-title">
          Untuk <span className="script">{recipientName}</span>
        </h1>
        <p className="hero-sub">Ketuk hatinya untuk buka suratnya.</p>
        <HeartButton opened={opened} onOpen={handleOpen} />
        {!opened && <p className="hint">tekan hatinya ↑</p>}
      </section>

      <AnimatePresence>
        {opened && (
          <motion.section
            id="letter-section"
            className="letter"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <Letter onFinish={handleLetterFinish} />

            <AnimatePresence>
              {letterFinished && (
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <InkHeartDivider />
                  <Gallery />
                  <ReactionButton />
                  <div id="guestbook">
                    <Guestbook />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>
        )}
      </AnimatePresence>

      <footer className="footer">dibuat dengan ♥ — untuk {recipientName}</footer>
    </div>
  );
}
