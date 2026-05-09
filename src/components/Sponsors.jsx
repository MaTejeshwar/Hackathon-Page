import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Zap, Globe, Shield, Satellite, Radio } from 'lucide-react';

const sponsors = [
  { name: 'Starlink', icon: Satellite },
  { name: 'Neuralink', icon: Cpu },
  { name: 'SpaceX', icon: Zap },
  { name: 'NASA', icon: Globe },
  { name: 'CyberSec', icon: Shield },
  { name: 'Orbital.io', icon: Radio },
];

const Sponsors = () => {
  return (
    <section id="sponsors">
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h2 style={{ fontSize: '3rem', fontWeight: 800 }}>ORBITAL <span className="gradient-text">PARTNERS</span></h2>
        <p style={{ color: 'var(--text-dim)' }}>Powered by the industry's finest.</p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '40px',
        alignItems: 'center'
      }}>
        {sponsors.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            whileHover={{ scale: 1.1, filter: 'brightness(1.5)' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '15px',
              cursor: 'pointer',
              filter: 'grayscale(100%)',
              opacity: 0.7
            }}
          >
            <s.icon size={48} color="var(--secondary)" />
            <span style={{ fontSize: '1.2rem', fontWeight: 700, letterSpacing: '2px', color: 'var(--text-main)' }} className="mono">
              {s.name}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Sponsors;
