import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Shield, CheckCircle, ChevronRight, ChevronLeft } from 'lucide-react';

const Register = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    alias: '',
    experience: 'Beginner'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 2000);
  };

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h3 style={{ marginBottom: '20px' }}>IDENTIFICATION</h3>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-dim)', marginBottom: '5px' }}>FULL NAME</label>
              <input 
                type="text" 
                placeholder="Enter your legal name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'white' }}
              />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-dim)', marginBottom: '5px' }}>CONTACT UPLINK (EMAIL)</label>
              <input 
                type="email" 
                placeholder="email@satellite.net"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'white' }}
              />
            </div>
            <button className="btn-primary" style={{ width: '100%' }} onClick={handleNext}>Next Step <ChevronRight size={18} /></button>
          </motion.div>
        );
      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h3 style={{ marginBottom: '20px' }}>HACKER PROFILE</h3>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-dim)', marginBottom: '5px' }}>HACKER ALIAS</label>
              <input 
                type="text" 
                placeholder="e.g. ZeroCool"
                value={formData.alias}
                onChange={(e) => setFormData({...formData, alias: e.target.value})}
                style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'white' }}
              />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-dim)', marginBottom: '5px' }}>EXP LEVEL</label>
              <select 
                value={formData.experience}
                onChange={(e) => setFormData({...formData, experience: e.target.value})}
                style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'white' }}
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Elite</option>
              </select>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button className="btn-outline" style={{ flex: 1 }} onClick={handleBack}><ChevronLeft size={18} /> Back</button>
              <button className="btn-primary" style={{ flex: 2 }} onClick={handleSubmit}>Initialize Uplink</button>
            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  if (isSubmitted) {
    return (
      <section id="register" style={{ textAlign: 'center' }}>
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-card" 
          style={{ padding: '60px', maxWidth: '500px', margin: '0 auto' }}
        >
          <CheckCircle size={80} color="var(--primary)" style={{ marginBottom: '20px' }} />
          <h2 style={{ fontSize: '2rem', marginBottom: '10px' }}>ACCESS GRANTED</h2>
          <p style={{ color: 'var(--text-dim)' }}>Welcome to the network, {formData.alias}. Check your email for mission parameters.</p>
        </motion.div>
      </section>
    );
  }

  return (
    <section id="register">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '20px' }}>READY TO <span className="gradient-text">HACK?</span></h2>
          <p style={{ color: 'var(--text-dim)', marginBottom: '40px' }}>
            Fill out the form to request access to the orbital hacking network. 
            Verification takes less than 5 minutes.
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-glow)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <Shield size={20} color="var(--primary)" />
              </div>
              <div>
                <div style={{ fontWeight: 700 }}>Secure Channel</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>End-to-end encrypted connection</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--secondary-glow)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <Mail size={20} color="var(--secondary)" />
              </div>
              <div>
                <div style={{ fontWeight: 700 }}>Instant Uplink</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>Receive mission details immediately</div>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card" style={{ padding: '40px', position: 'relative' }}>
          {isSubmitting && (
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.8)', borderRadius: '16px', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 10 }}>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                style={{ width: '40px', height: '40px', border: '4px solid var(--primary)', borderTopColor: 'transparent', borderRadius: '50%' }}
              />
            </div>
          )}
          
          <div style={{ marginBottom: '30px', display: 'flex', gap: '10px' }}>
            <div style={{ flex: 1, height: '4px', background: step >= 1 ? 'var(--primary)' : 'var(--glass-border)', borderRadius: '2px' }} />
            <div style={{ flex: 1, height: '4px', background: step >= 2 ? 'var(--primary)' : 'var(--glass-border)', borderRadius: '2px' }} />
          </div>

          <AnimatePresence mode="wait">
            {renderStep()}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Register;
