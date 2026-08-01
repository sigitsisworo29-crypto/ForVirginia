import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { greeting, paragraphs } from '../data/letterContent.js';

const slideVariants = {
  enter: { opacity: 0, x: 40 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -40 },
};

function variantClass(variant) {
  if (variant === 'gold') return ' letter-line-gold';
  if (variant === 'script') return ' letter-line-script';
  return '';
}

export default function Letter({ onFinish }) {
  // step -1 = greeting screen, 0..paragraphs.length-1 = letter slides
  const [step, setStep] = useState(-1);
  const finished = step >= paragraphs.length;

  useEffect(() => {
    if (finished) {
      const t = setTimeout(() => onFinish?.(), 900);
      return () => clearTimeout(t);
    }
  }, [finished, onFinish]);

  const handleNext = () => {
    if (finished) return;
    setStep((s) => s + 1);
  };

  const current = step === -1 ? { text: greeting } : paragraphs[step];

  return (
    <div
      className={`letter-card${finished ? ' letter-card-done' : ''}`}
      onClick={handleNext}
      role="button"
      tabIndex={0}
      aria-label={finished ? 'Surat selesai' : 'Ketuk untuk lanjut membaca surat'}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleNext();
        }
      }}
    >
      <span className="rose-corner rose-corner-tl" aria-hidden="true" />
      <span className="rose-corner rose-corner-br" aria-hidden="true" />

      <div className="letter-slide-stage">
        <AnimatePresence mode="wait">
          {!finished && (
            // eslint-disable-next-line react/no-danger
            <motion.p
              key={step}
              className={`letter-line letter-slide${variantClass(current.variant)}`}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: 'easeOut' }}
              dangerouslySetInnerHTML={{ __html: current.text }}
            />
          )}
        </AnimatePresence>

        {finished && (
          <motion.p
            className="letter-signature"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            — SS
          </motion.p>
        )}
      </div>

      {!finished && (
        <div className="letter-tap-hint">
          <span className="letter-tap-text">{step === -1 ? 'ketuk untuk buka surat' : 'ketuk untuk lanjut baca'}</span>
          <span className="letter-tap-count">
            {step === -1 ? '0' : step + 1}/{paragraphs.length}
          </span>
        </div>
      )}
    </div>
  );
}
