import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Background = () => {
  const [dimensions, setDimensions] = useState({ width: 1200, height: 800 });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
      const handleResize = () => {
        setDimensions({ width: window.innerWidth, height: window.innerHeight });
      };
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  return (
    <>
      <div className="stars-container">
        {/* Animated Stars */}
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              opacity: Math.random(), 
              x: Math.random() * dimensions.width, 
              y: Math.random() * dimensions.height 
            }}
            animate={{ 
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{ 
              duration: 2 + Math.random() * 3, 
              repeat: Infinity,
              delay: Math.random() * 5
            }}
            style={{
              position: 'absolute',
              width: Math.random() * 3 + 'px',
              height: Math.random() * 3 + 'px',
              backgroundColor: 'white',
              borderRadius: '50%',
              boxShadow: '0 0 5px white',
            }}
          />
        ))}

        {/* Satellite Data Packets */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={`data-${i}`}
            initial={{ x: -100, y: Math.random() * dimensions.height, opacity: 0 }}
            animate={{ 
              x: dimensions.width + 100,
              opacity: [0, 1, 1, 0]
            }}
            transition={{ 
              duration: 10 + Math.random() * 20, 
              repeat: Infinity,
              delay: i * 5,
              ease: "linear"
            }}
            style={{
              position: 'absolute',
              width: '100px',
              height: '1px',
              background: 'linear-gradient(90deg, transparent, var(--primary), transparent)',
              zIndex: -1
            }}
          />
        ))}
      </div>
      <div className="grid-overlay"></div>
      <div className="scanline"></div>
    </>
  );
};

export default Background;
