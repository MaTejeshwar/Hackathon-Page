import React from 'react';
import { motion } from 'framer-motion';

const phases = [
  {
    title: 'Phase 1: Reconnaissance',
    date: 'Oct 24, 09:00 AM',
    desc: 'Registration & Team Formation. Identify target satellites and analyze signal patterns.',
    icon: '📡'
  },
  {
    title: 'Phase 2: Uplink established',
    date: 'Oct 24, 12:00 PM',
    desc: 'Opening Ceremony & Hacking Commences. First breach into the orbital network.',
    icon: '💻'
  },
  {
    title: 'Phase 3: Deep Space Protocol',
    date: 'Oct 25, 10:00 AM',
    desc: 'Advanced decryption challenges and satellite hijacking simulations.',
    icon: '🔐'
  },
  {
    title: 'Phase 4: Mission Debrief',
    date: 'Oct 26, 04:00 PM',
    desc: 'Final Presentations & Award Ceremony. Return to Earth safely.',
    icon: '🏆'
  }
];

const Timeline = () => {
  return (
    <section id="timeline">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        style={{ textAlign: 'center', marginBottom: '80px' }}
      >
        <h2 style={{ fontSize: '3rem', fontWeight: 800 }}>MISSION <span className="gradient-text">TIMELINE</span></h2>
        <p style={{ color: 'var(--text-dim)' }}>The critical path to orbital supremacy.</p>
      </motion.div>

      <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
        {/* Center Line */}
        <div style={{
          position: 'absolute',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '2px',
          height: '100%',
          background: 'linear-gradient(to bottom, var(--primary), var(--secondary), transparent)',
          opacity: 0.3
        }} />

        {phases.map((phase, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: i % 2 === 0 ? -100 : 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            style={{
              display: 'flex',
              justifyContent: i % 2 === 0 ? 'flex-end' : 'flex-start',
              paddingRight: i % 2 === 0 ? '50%' : '0',
              paddingLeft: i % 2 !== 0 ? '50%' : '0',
              marginBottom: '60px',
              position: 'relative'
            }}
          >
            {/* Center Node */}
            <motion.div
              whileInView={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              style={{
                position: 'absolute',
                left: '50%',
                top: '20px',
                transform: 'translateX(-50%)',
                width: '12px',
                height: '12px',
                background: 'var(--primary)',
                borderRadius: '50%',
                boxShadow: '0 0 10px var(--primary)',
                zIndex: 5
              }}
            />

            <div className="glass-card" style={{ padding: '30px', maxWidth: '350px', position: 'relative' }}>
              <div style={{ fontSize: '2rem', marginBottom: '10px' }}>{phase.icon}</div>
              <div style={{ color: 'var(--primary)', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase' }} className="mono">
                {phase.date}
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>{phase.title}</h3>
              <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>{phase.desc}</p>
              
              {/* Connector line for mobile/desktop layout logic */}
              <div style={{
                position: 'absolute',
                top: '25px',
                [i % 2 === 0 ? 'right' : 'left']: '-20px',
                width: '20px',
                height: '2px',
                background: 'var(--primary-glow)'
              }} />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Timeline;
