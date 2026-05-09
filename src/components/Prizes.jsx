import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, Medal } from 'lucide-react';

const prizes = [
  { rank: 'Grand Prize', amount: '$25,000', icon: Trophy, color: '#ffd700', delay: 0.1 },
  { rank: 'Runner Up', amount: '$15,000', icon: Award, color: '#c0c0c0', delay: 0.2 },
  { rank: 'Third Place', amount: '$10,000', icon: Medal, color: '#cd7f32', delay: 0.3 },
];

const Prizes = () => {
  return (
    <section id="prizes">
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h2 style={{ fontSize: '3.5rem', fontWeight: 800 }}><span className="gradient-text">PRIZE</span> POOL</h2>
        <p style={{ color: 'var(--text-dim)' }}>Rewarding the best orbital hackers.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
        {prizes.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -10, rotateX: 5, rotateY: 5 }}
            transition={{ duration: 0.5, delay: p.delay }}
            className="glass-card"
            style={{
              padding: '40px',
              textAlign: 'center',
              cursor: 'pointer',
              perspective: '1000px',
              border: `1px solid ${p.color}33`,
              overflow: 'hidden',
              position: 'relative'
            }}
          >
            <div style={{
              position: 'absolute',
              top: '-20px',
              right: '-20px',
              width: '100px',
              height: '100px',
              background: p.color,
              filter: 'blur(60px)',
              opacity: 0.2
            }} />
            
            <p.icon size={80} color={p.color} style={{ marginBottom: '20px' }} />
            <h3 style={{ fontSize: '1.2rem', textTransform: 'uppercase', color: 'var(--text-dim)', marginBottom: '10px' }}>{p.rank}</h3>
            <div style={{ fontSize: '3rem', fontWeight: 900, color: p.color }} className="mono">{p.amount}</div>
            
            <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '10px', borderRadius: '8px', fontSize: '0.8rem' }}>
                + Orbital Internship
              </div>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '10px', borderRadius: '8px', fontSize: '0.8rem' }}>
                + Tech Goodies Pack
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Prizes;
