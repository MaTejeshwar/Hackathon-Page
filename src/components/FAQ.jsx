import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    q: "Who can participate?",
    a: "Any human (or AI) with a passion for hacking, satellite technology, and orbital mechanics. Teams of 2-4 are recommended."
  },
  {
    q: "Is there a registration fee?",
    a: "Negative. The mission is fully funded by our orbital partners. You just need to bring your hardware."
  },
  {
    q: "Do I need to be in a specific location?",
    a: "The hackathon is remote-first, but we have uplink stations in major cities. Check the 'Intel' section for local coordinates."
  },
  {
    q: "What hardware is required?",
    a: "A high-performance laptop with Linux/MacOS/Windows. We will provide virtual satellite simulators and decryptors."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq">
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h2 style={{ fontSize: '3rem', fontWeight: 800 }}>FREQUENT <span className="gradient-text">QUERIES</span></h2>
        <p style={{ color: 'var(--text-dim)' }}>Everything you need to know before liftoff.</p>
      </div>

      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {faqs.map((faq, i) => (
          <div key={i} style={{ marginBottom: '20px' }}>
            <motion.div
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="glass-card"
              style={{
                padding: '20px 30px',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                border: openIndex === i ? '1px solid var(--primary)' : '1px solid var(--glass-border)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <HelpCircle size={20} color={openIndex === i ? 'var(--primary)' : 'var(--text-dim)'} />
                <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{faq.q}</h3>
              </div>
              <motion.div
                animate={{ rotate: openIndex === i ? 180 : 0 }}
              >
                <ChevronDown size={20} />
              </motion.div>
            </motion.div>
            
            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  style={{ overflow: 'hidden' }}
                >
                  <div style={{ padding: '20px 30px', color: 'var(--text-dim)', background: 'rgba(255,255,255,0.02)', borderRadius: '0 0 16px 16px' }}>
                    {faq.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
