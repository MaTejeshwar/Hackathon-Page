import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Globe, Cpu, ChevronRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="overview" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative' }}>
      <div style={{ flex: 1, zIndex: 10 }}>
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '8px', 
            padding: '4px 12px', 
            background: 'var(--primary-glow)', 
            borderRadius: '20px', 
            color: 'var(--primary)',
            fontSize: '0.8rem',
            fontWeight: 700,
            marginBottom: '20px',
            border: '1px solid var(--primary)'
          }}>
            <Shield size={14} />
            SECURITY BYPASS IN PROGRESS...
          </div>
          
          <h1 style={{ fontSize: '5rem', fontWeight: 900, lineHeight: 1, marginBottom: '20px' }}>
            HACK THE <br />
            <span className="gradient-text">STRATOSPHERE</span>
          </h1>
          
          <p style={{ fontSize: '1.2rem', color: 'var(--text-dim)', maxWidth: '600px', marginBottom: '40px' }}>
            Intercept satellite signals, decrypt classified data, and build the future of orbital technology. 
            Join the most elite hacking challenge in the galaxy.
          </p>

          <div style={{ display: 'flex', gap: '20px' }}>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
              style={{ fontSize: '1rem', padding: '16px 32px' }}
            >
              Start Mission <ChevronRight size={20} />
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-outline"
              style={{ fontSize: '1rem', padding: '16px 32px' }}
            >
              View Intel
            </motion.button>
          </div>

          <div style={{ marginTop: '60px', display: 'flex', gap: '40px' }}>
            {[
              { label: 'Uplink Date', value: 'OCT 24-26' },
              { label: 'Prize Pool', value: '$50,000' },
              { label: 'Coordinates', value: '40.7128° N' },
            ].map((stat, i) => (
              <div key={i}>
                <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--text-dim)', letterSpacing: '2px' }}>{stat.label}</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)' }} className="mono">{stat.value}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div style={{ flex: 1, position: 'relative', height: '600px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        {/* Orbital Satellite Animation */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          style={{
            width: '400px',
            height: '400px',
            border: '1px dashed var(--secondary)',
            borderRadius: '50%',
            position: 'absolute',
            opacity: 0.3
          }}
        />
        
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          style={{
            width: '300px',
            height: '300px',
            border: '2px solid var(--primary-glow)',
            borderRadius: '50%',
            position: 'absolute',
            opacity: 0.5
          }}
        />

        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          style={{ zIndex: 5 }}
        >
          <Globe size={180} color="var(--secondary)" className="text-glow" />
        </motion.div>

        {/* Floating Code Snippets */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              y: [0, -20, 0],
              x: [0, 10, 0],
              opacity: [0.4, 1, 0.4]
            }}
            transition={{ 
              duration: 4 + i, 
              repeat: Infinity, 
              delay: i * 0.5 
            }}
            className="glass-card"
            style={{
              position: 'absolute',
              padding: '10px',
              fontSize: '0.7rem',
              fontFamily: 'var(--font-mono)',
              color: 'var(--primary)',
              top: `${20 + i * 20}%`,
              left: `${10 + i * 15}%`,
              border: '1px solid var(--primary-glow)'
            }}
          >
            {`>> CONNECTING_TO_SAT_${i}...`}
            <br />
            {`>> BYPASSING_FIREWALL...`}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
