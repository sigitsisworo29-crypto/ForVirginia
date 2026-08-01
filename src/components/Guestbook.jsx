import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGuestbook } from '../hooks/useGuestbook.js';

export default function Guestbook() {
  const { replies, loading, addReply } = useGuestbook();
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSubmitting(true);
    setErrorMsg('');

    const { error } = await addReply(name.trim(), message.trim());
    setSubmitting(false);

    if (error) {
      setErrorMsg(error.message || 'Gagal mengirim, coba lagi ya.');
      return;
    }
    setName('');
    setMessage('');
  };

  return (
    <div className="guestbook">
      <h2>Balas suratnya</h2>
      <form className="guestbook-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nama kamu"
          maxLength={40}
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <textarea
          placeholder="Tulis balasanmu di sini..."
          rows={3}
          maxLength={500}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
        <button type="submit" disabled={submitting}>
          {submitting ? 'Mengirim...' : 'Kirim balasan'}
        </button>
        {errorMsg && <p className="form-error">{errorMsg}</p>}
      </form>

      {loading ? (
        <p className="guestbook-loading">Memuat balasan...</p>
      ) : (
        <ul className="reply-list">
          <AnimatePresence initial={false}>
            {replies.map((r) => (
              <motion.li
                key={r.id}
                className="reply-item"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
              >
                <p className="reply-message">{r.message}</p>
                <p className="reply-name">— {r.name}</p>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}
