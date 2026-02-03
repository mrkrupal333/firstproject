import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Confetti from 'react-confetti';
import './YesPage.css';
import asset1 from '../assets/asset1.jpeg';


const YesPage = () => {
  const [showConfetti, setShowConfetti] = useState(true);
  const [windowDimensions, setWindowDimensions] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    window.addEventListener('resize', handleResize);

    const timer = setTimeout(() => {
      setShowConfetti(false);
    }, 10000);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="yes-page">
      {showConfetti && (
        <Confetti
          width={windowDimensions.width}
          height={windowDimensions.height}
          numberOfPieces={500}
          recycle={false}
          colors={['#ff6b9d', '#ffc1e3', '#ff8fab', '#ffe5ec', '#c83771']}
        />
      )}

      <div className="yes-background-hearts">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="bg-heart"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.1, 0.3, 0.1],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut"
            }}
          >
            {['💕', '💖', '💗', '💝', '💓', '💞'][Math.floor(Math.random() * 6)]}
          </motion.div>
        ))}
      </div>

      <motion.div
        className="yes-content"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.div
          className="celebration-icon"
          animate={{
            rotate: [0, 10, -10, 10, 0],
            scale: [1, 1.2, 1, 1.1, 1]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          🎉
        </motion.div>

        <motion.h1
          className="yes-title"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Yay! You Said Yes! 💖
        </motion.h1>

        <motion.div
          className="yes-subtitle"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          You just made me the happiest person alive! 🥰
        </motion.div>

        <motion.div
          className="love-letter"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <div className="letter-header">
            <div className="header-hearts">
              <span>💝</span>
              <span>To My Valentine</span>
              <span>💝</span>
            </div>
          </div>

          <div className="letter-content">
            <p className="letter-paragraph">
              From the moment I met you, my world became brighter and more beautiful.
              Every day with you feels like a dream come true, and I'm so grateful for
              every smile, every laugh, and every moment we share together.
            </p>

            <div className="photo-placeholder">
              <motion.img
                src={asset1}
                alt="Our Special Moments"
                className="photo-image"
                initial={{ opacity: 0, scale: 1.2 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
              />

              <div className="photo-overlay">
                <div className="placeholder-text">Our Special Moments</div>
              </div>
            </div>


            <p className="letter-paragraph">
              You make my heart skip a beat with your kindness, your laughter, and the
              way you light up every room you enter. Being with you feels like home,
              and I can't wait to create countless more memories together.
            </p>

            <div className="reasons-section">
              <h3 className="reasons-title">Why I Love You ✨</h3>
              <div className="reasons-grid">
                <motion.div
                  className="reason-card"
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="reason-icon">😊</div>
                  <div className="reason-text">Your beautiful smile</div>
                </motion.div>
                <motion.div
                  className="reason-card"
                  whileHover={{ scale: 1.05, rotate: -2 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="reason-icon">💫</div>
                  <div className="reason-text">Your amazing personality</div>
                </motion.div>
                <motion.div
                  className="reason-card"
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="reason-icon">🌟</div>
                  <div className="reason-text">The way you make me feel</div>
                </motion.div>
                <motion.div
                  className="reason-card"
                  whileHover={{ scale: 1.05, rotate: -2 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="reason-icon">💕</div>
                  <div className="reason-text">Everything about you</div>
                </motion.div>
              </div>
            </div>

            <p className="letter-paragraph closing">
              Thank you for saying yes to being my Valentine. I promise to cherish you,
              make you laugh, and fill your days with love and happiness. Here's to us
              and all the beautiful moments yet to come! 💖
            </p>

            <div className="signature">
              <div className="signature-line">With all my love,</div>
              <div className="signature-name">Your KRUPAL 💕</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="floating-hearts-bottom"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          {[...Array(5)].map((_, i) => (
            <motion.span
              key={i}
              className="bottom-heart"
              animate={{
                y: [0, -20, 0],
                rotate: [0, 360],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.3,
                ease: "easeInOut"
              }}
            >
              {['❤️', '💖', '💕', '💗', '💝'][i]}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default YesPage;
