import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Shield, Satellite } from 'lucide-react';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 50, damping: 20 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        padding: '20px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 1000,
        background: 'linear-gradient(to bottom, rgba(2, 4, 8, 0.8), transparent)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid var(--glass-border)'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Satellite className="text-glow" size={32} color="var(--primary)" />
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '2px', margin: 0 }} className="gradient-text">
            HACK-SAT <span style={{ color: 'var(--text-main)', fontSize: '0.8rem' }}>v2.0</span>
          </h1>
          <div style={{ fontSize: '0.6rem', color: 'var(--primary)', letterSpacing: '1px', textTransform: 'uppercase' }}>
            Satellite Uplink: Established
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
        {['Overview', 'Timeline', 'Prizes', 'Sponsors', 'FAQ'].map((item) => (
          <motion.a
            key={item}
            href={`#${item.toLowerCase()}`}
            whileHover={{ scale: 1.1, color: 'var(--primary)' }}
            style={{ 
              color: 'var(--text-main)', 
              textDecoration: 'none', 
              fontSize: '0.9rem', 
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}
          >
            {item}
          </motion.a>
        ))}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="btn-primary"
          onClick={() => document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Initialize Access
        </motion.button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
