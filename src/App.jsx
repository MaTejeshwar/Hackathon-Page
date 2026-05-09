import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Background from './components/Background';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import Prizes from './components/Prizes';
import Sponsors from './components/Sponsors';
import FAQ from './components/FAQ';
import Register from './components/Register';
import Footer from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate terminal boot sequence
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="app-container">
      <AnimatePresence>
        {loading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: '#020408',
              zIndex: 9999,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              fontFamily: 'var(--font-mono)',
              color: 'var(--primary)'
            }}
          >
            <div style={{ maxWidth: '400px', width: '100%', padding: '20px' }}>
              <div style={{ marginBottom: '10px' }}>{">> INITIALIZING_UPLINK..."}</div>
              <div style={{ marginBottom: '10px' }}>{">> BYPASSING_SECURITY_LAYER_01..."}</div>
              <div style={{ marginBottom: '10px' }}>{">> ACCESSING_SATELLITE_ORBIT_24..."}</div>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 2 }}
                style={{ height: '2px', background: 'var(--primary)', boxShadow: '0 0 10px var(--primary)' }}
              />
              <div style={{ marginTop: '10px', textAlign: 'right' }}>LOADING_OS_v2.0</div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Background />
            <Navbar />
            <main>
              <Hero />
              <Timeline />
              <Prizes />
              <Sponsors />
              <FAQ />
              <Register />
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
