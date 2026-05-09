import React from 'react';
import { Satellite, Terminal, MessageSquare, Briefcase, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ 
      padding: '80px 20px 40px', 
      borderTop: '1px solid var(--glass-border)',
      background: 'linear-gradient(to top, rgba(0, 255, 136, 0.05), transparent)'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <Satellite color="var(--primary)" size={24} />
            <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }} className="gradient-text">HACK-SAT v2.0</h2>
          </div>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', marginBottom: '20px' }}>
            The world's first orbital hacking competition. Intercept signals, decrypt data, and build the future of space tech.
          </p>
          <div style={{ display: 'flex', gap: '15px' }}>
            <Terminal size={20} className="text-dim" style={{ cursor: 'pointer' }} />
            <MessageSquare size={20} className="text-dim" style={{ cursor: 'pointer' }} />
            <Briefcase size={20} className="text-dim" style={{ cursor: 'pointer' }} />
          </div>
        </div>

        <div>
          <h3 style={{ fontSize: '1rem', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '1px' }}>Quick Links</h3>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem', color: 'var(--text-dim)' }}>
            <li style={{ cursor: 'pointer' }}>Mission Overview</li>
            <li style={{ cursor: 'pointer' }}>Timeline</li>
            <li style={{ cursor: 'pointer' }}>Prize Pool</li>
            <li style={{ cursor: 'pointer' }}>Sponsor Kit</li>
          </ul>
        </div>

        <div>
          <h3 style={{ fontSize: '1rem', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '1px' }}>Contact Intelligence</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem', color: 'var(--text-dim)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Mail size={16} />
              <span>work.tejeshwar96@gmail.com</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontWeight: 700 }}>Lead Mission Control:</span>
              <span>M.A. Tejeshwar</span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ 
        maxWidth: '1200px', 
        margin: '60px auto 0', 
        paddingTop: '20px', 
        borderTop: '1px solid var(--glass-border)',
        textAlign: 'center',
        fontSize: '0.8rem',
        color: 'var(--text-dim)'
      }}>
        © 2026 HACK-SAT MISSION CONTROL. ALL SYSTEMS OPERATIONAL.
      </div>
    </footer>
  );
};

export default Footer;
