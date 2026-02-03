import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import './ProposalPage.css';

const ProposalPage = () => {
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [yesScale, setYesScale] = useState(1);
  const [hoverCount, setHoverCount] = useState(0);
  const [message, setMessage] = useState('');
  const [celebrate, setCelebrate] = useState(false);

  const messages = useMemo(
    () => [
      'Are you sure? 🥺',
      'Really? Think again! 💭',
      'But… but… 🥹',
      'Pretty please? 🙏',
      'One more chance? 💝',
      'I promise I’m worth it ✨',
      'Don’t break my heart 💔',
      'You’re making this hard 😢',
    ],
    []
  );

  const moveNoButton = () => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const x = (Math.random() - 0.5) * (vw * 0.6);
    const y = (Math.random() - 0.5) * (vh * 0.4);

    setNoPos({ x, y });
    setYesScale(prev => Math.min(prev + 0.12, 2.4));
    setHoverCount(prev => prev + 1);

    setMessage(messages[Math.min(hoverCount, messages.length - 1)]);
  };

  const handleYes = () => {
    setCelebrate(true);
    setTimeout(() => navigate('/yes'), 900);
  };

  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => setMessage(''), 2000);
    return () => clearTimeout(t);
  }, [message]);

  return (
    <div className="proposal-page">
      <div className="floating-elements">
        {['💗','💕','💖','💝','💓','💞'].map((h, i) => (
          <div key={i} className={`heart heart-${i + 1}`}>{h}</div>
        ))}
      </div>

      <motion.div
        className="content-container"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <motion.div
          className="main-heart"
          animate={
            prefersReducedMotion
              ? {}
              : { scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }
          }
          transition={{ duration: 2, repeat: Infinity }}
        >
          ❤️
        </motion.div>

        <h1 className="question">Will You Be My Valentine Kiran?</h1>
        <p className="subtitle">Make my heart complete 💕</p>

        <div className="buttons-container">
          <motion.button
            className="yes-button"
            onClick={handleYes}
            animate={{ scale: yesScale }}
            whileHover={{ scale: yesScale * 1.08 }}
            whileTap={{ scale: yesScale * 0.95 }}
          >
            <span className="button-text">Yes! 💖</span>
            <motion.div
              className="button-shine"
              animate={{ x: ['-120%', '200%'] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
            />
          </motion.button>

          <motion.button
            className="no-button"
            onMouseEnter={moveNoButton}
            onTouchStart={e => {
              e.preventDefault();
              moveNoButton();
            }}
            animate={noPos}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          >
            <span className="button-text">No 😔</span>
          </motion.button>
        </div>

        <AnimatePresence>
          {message && (
            <motion.div
              className="message-popup"
              initial={{ opacity: 0, y: 20, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.85 }}
            >
              {message}
            </motion.div>
          )}
        </AnimatePresence>

        {celebrate && (
          <div className="celebration-hearts">
            {[...Array(18)].map((_, i) => (
              <motion.div
                key={i}
                className="celebration-heart"
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  x: (Math.random() - 0.5) * 400,
                  y: -250 - Math.random() * 200,
                  scale: [0, 1.4, 0.6],
                  rotate: Math.random() * 360,
                }}
                transition={{ duration: 1.4, delay: i * 0.05 }}
              >
                💖
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>

      <div className="sparkles">
        {[...Array(14)].map((_, i) => (
          <motion.div
            key={i}
            className="sparkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
          >
            ✨
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ProposalPage;
