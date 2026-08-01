import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fallbackPhotos } from '../data/galleryFallback.js';

const STORAGE_KEY = 'vira-love-letter-gallery-v1';

function loadPhotos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    /* ignore corrupted storage */
  }
  return fallbackPhotos;
}

export default function Gallery() {
  const [photos, setPhotos] = useState(loadPhotos);
  const [active, setActive] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(photos));
    } catch {
      /* storage may be unavailable, fail silently */
    }
  }, [photos]);

  const handleAddClick = () => fileInputRef.current?.click();

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    files.forEach((file) => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = () => {
        setPhotos((prev) => [
          ...prev,
          {
            id: `p${Date.now()}${Math.random().toString(36).slice(2, 7)}`,
            url: reader.result,
            caption: 'momen kita 🤍',
          },
        ]);
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const updateCaption = (id, caption) => {
    setPhotos((prev) => prev.map((p) => (p.id === id ? { ...p, caption } : p)));
  };

  const removePhoto = (id) => {
    setPhotos((prev) => prev.filter((p) => p.id !== id));
    setActive((a) => (a?.id === id ? null : a));
  };

  return (
    <div className="gallery-section" id="galeri">
      <h2 className="gallery-title">Galeri Polaroid Kita</h2>
      <p className="gallery-hint">ketuk foto buat lihat gede • ketuk keterangan buat ganti kata-kata ✏️</p>

      <div className="gallery">
        <AnimatePresence initial={false}>
          {photos.map((photo, i) => (
            <motion.figure
              layout
              key={photo.id ?? i}
              className="polaroid"
              style={{ '--rot': `${i % 2 === 0 ? -4 : 3}deg` }}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.3 }}
            >
              <span className="polaroid-tape" aria-hidden="true" />
              <button
                className="polaroid-remove"
                onClick={(e) => {
                  e.stopPropagation();
                  removePhoto(photo.id);
                }}
                aria-label="Hapus foto"
                type="button"
              >
                ×
              </button>
              <div className="polaroid-photo" onClick={() => setActive(photo)}>
                <img src={photo.url} alt={photo.caption || 'Momen kita'} loading="lazy" />
              </div>
              {editingId === photo.id ? (
                <input
                  autoFocus
                  className="polaroid-caption-input"
                  defaultValue={photo.caption}
                  maxLength={60}
                  onBlur={(e) => {
                    updateCaption(photo.id, e.target.value.trim() || 'momen kita 🤍');
                    setEditingId(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') e.currentTarget.blur();
                  }}
                  onClick={(e) => e.stopPropagation()}
                />
              ) : (
                <figcaption
                  className="polaroid-caption"
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditingId(photo.id);
                  }}
                  title="ketuk buat edit kata-kata"
                >
                  {photo.caption || 'momen kita 🤍'}
                </figcaption>
              )}
            </motion.figure>
          ))}
        </AnimatePresence>

        <button className="polaroid polaroid-add" onClick={handleAddClick} type="button">
          <span className="polaroid-add-icon">+</span>
          <span className="polaroid-add-label">tambah foto</span>
        </button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={handleFileChange}
      />

      <AnimatePresence>
        {active && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.img
              src={active.url}
              alt={active.caption || 'Momen kita'}
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            />
            {active.caption && <p className="lightbox-caption">{active.caption}</p>}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
