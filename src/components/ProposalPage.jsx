import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import './ProposalPage.css';

const ProposalPage = () => {
  const navigate = useNavigate();
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [yesButtonSize, setYesButtonSize] = useState(1);
  const [noHoverCount, setNoHoverCount] = useState(0);
  const [showHearts, setShowHearts] = useState(false);

  const messages = [
    "Are you sure? 🥺",
    "Really? Think again! 💭",
    "But... but... 🥹",
    "Pretty please? 🙏",
    "One more chance? 💝",
    "I promise I'm worth it! ✨",
    "Don't break my heart! 💔",
    "You're making this hard! 😢"
  ];

  const [currentMessage, setCurrentMessage] = useState("");

  const handleNoHover = () => {
    // Calculate random position within viewport bounds
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const buttonWidth = 200;
    const buttonHeight = 70;
    
    // Generate random position that keeps button visible
    const maxX = (viewportWidth - buttonWidth) / 2;
    const maxY = (viewportHeight - buttonHeight) / 2;
    
    const newX = (Math.random() - 0.5) * maxX * 1.5;
    const newY = (Math.random() - 0.5) * maxY * 1.5;
    
    setNoButtonPosition({ x: newX, y: newY });
    setYesButtonSize(prev => Math.min(prev + 0.15, 2.5));
    setNoHoverCount(prev => prev + 1);
    
    const messageIndex = Math.min(noHoverCount, messages.length - 1);
    setCurrentMessage(messages[messageIndex]);
  };

  const handleNoTouch = (e) => {
    e.preventDefault();
    handleNoHover();
  };

  const handleYesClick = () => {
    setShowHearts(true);
    setTimeout(() => {
      navigate('/yes');
    }, 1000);
  };

  useEffect(() => {
    if (currentMessage) {
      const timer = setTimeout(() => {
        setCurrentMessage("");
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [currentMessage]);

  return (
    <div className="proposal-page">
      <div className="floating-elements">
        <div className="heart heart-1">💗</div>
        <div className="heart heart-2">💕</div>
        <div className="heart heart-3">💖</div>
        <div className="heart heart-4">💝</div>
        <div className="heart heart-5">💓</div>
        <div className="heart heart-6">💞</div>
      </div>

      <motion.div 
        className="content-container"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.div 
          className="main-heart"
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          ❤️
        </motion.div>

        <motion.h1 
          className="question"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Will You Be My Valentine?
        </motion.h1>

        <motion.p 
          className="subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          Make my heart complete 💕
        </motion.p>

        <div className="buttons-container">
          <motion.button
            className="yes-button"
            onClick={handleYesClick}
            animate={{ scale: yesButtonSize }}
            whileHover={{ scale: yesButtonSize * 1.08 }}
            whileTap={{ scale: yesButtonSize * 0.95 }}
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ 
              scale: {
                type: "spring",
                stiffness: 300,
                damping: 25
              },
              opacity: { duration: 0.5, delay: 0.9 },
              x: { 
                type: "spring",
                stiffness: 200,
                damping: 20,
                delay: 0.9
              }
            }}
          >
            <span className="button-text">Yes! 💖</span>
            <motion.div 
              className="button-shine"
              animate={{ 
                x: ['-100%', '200%']
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 1,
                ease: "easeInOut"
              }}
            />
          </motion.button>

          <motion.button
            className="no-button"
            onMouseEnter={handleNoHover}
            onTouchStart={handleNoTouch}
            animate={{
              x: noButtonPosition.x,
              y: noButtonPosition.y
            }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ 
              x: {
                type: "spring", 
                stiffness: 200, 
                damping: 20,
                mass: 0.5
              },
              y: {
                type: "spring", 
                stiffness: 200, 
                damping: 20,
                mass: 0.5
              },
              opacity: { duration: 0.5, delay: 0.9 }
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="button-text">No 😔</span>
          </motion.button>
        </div>

        <AnimatePresence>
          {currentMessage && (
            <motion.div 
              className="message-popup"
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.8 }}
              transition={{ duration: 0.3 }}
            >
              {currentMessage}
            </motion.div>
          )}
        </AnimatePresence>

        {showHearts && (
          <div className="celebration-hearts">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="celebration-heart"
                initial={{ 
                  opacity: 0,
                  x: 0,
                  y: 0,
                  scale: 0
                }}
                animate={{ 
                  opacity: [0, 1, 0],
                  x: (Math.random() - 0.5) * 400,
                  y: -200 - Math.random() * 200,
                  scale: [0, 1.5, 0.5],
                  rotate: Math.random() * 360
                }}
                transition={{
                  duration: 1.5,
                  delay: i * 0.05,
                  ease: "easeOut"
                }}
              >
                💖
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>

      <div className="sparkles">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="sparkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut"
            }}
          >
            ✨
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ProposalPage;
