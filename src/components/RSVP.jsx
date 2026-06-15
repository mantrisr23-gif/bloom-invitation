import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function RSVP() {
  const [formData, setFormData] = useState({
    name: '',
    attending: 'yes', // 'yes' or 'no'
    meal: 'Vegetarian'
  });

  // Handle the WhatsApp redirect
  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    
    // Fallback number if .env is missing
    const waNumber = import.meta.env.VITE_WA_NUMBER || '1234567890'; 
    
    const status = formData.attending === 'yes' ? 'Joyfully Accepts' : 'Regretfully Declines';
    const message = `Hello! RSVP Update for Smruti & Clara's Wedding:%0A%0A*Name:* ${formData.name}%0A*Status:* ${status}%0A*Meal Preference:* ${formData.meal}`;
    
    window.open(`https://wa.me/${waNumber}?text=${message}`, '_blank');
  };

  return (
    <section style={{ 
      padding: '72px 24px', 
      backgroundColor: 'var(--cream)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      overflow: 'hidden' // Prevents horizontal scroll during slide animation
    }}>
      
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <p className="font-romantic-italic" style={{ fontSize: '14px', letterSpacing: '0.12em', color: 'var(--muted)', margin: '0 0 8px' }}>
          Join the Celebration
        </p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 8vw, 48px)', color: 'var(--forest)', margin: 0, lineHeight: 1 }}>
          RSVP
        </h2>
      </div>

      {/* Blueprint Anim: initial x: 60, opacity 0 -> x: 0, opacity 1 */}
      <motion.div 
        initial={{ x: 60, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        style={{
          width: '100%',
          maxWidth: '400px',
          backgroundColor: '#FFFFFF',
          border: '0.5px solid var(--rose-light)',
          borderRadius: 'var(--border-radius-lg)',
          boxShadow: '0 8px 24px rgba(201, 121, 122, 0.05)',
          overflow: 'hidden'
        }}
      >
        {/* Card Header */}
        <div style={{ 
          padding: '16px 20px', 
          borderBottom: '0.5px solid var(--rose-light)',
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          backgroundColor: '#FAFAF8'
        }}>
          <span style={{ fontSize: '11px', fontWeight: 500, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            Kindly reply by
          </span>
          <span style={{ fontSize: '10px', padding: '4px 8px', borderRadius: '4px', backgroundColor: 'rgba(107, 158, 138, 0.15)', color: 'var(--forest)', fontWeight: 600 }}>
            15 Nov 2026
          </span>
        </div>

        {/* Card Body & Form */}
        <form onSubmit={handleWhatsAppSubmit} style={{ padding: '24px 20px' }}>
          
          {/* Name Input */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '10px', color: 'var(--muted)', marginBottom: '8px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Your Name
            </label>
            <input 
              type="text" 
              required
              placeholder="Full name" 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              style={{ 
                width: '100%', 
                height: '40px', 
                border: '0.5px solid var(--rose-light)', 
                borderRadius: 'var(--border-radius-md)', 
                backgroundColor: '#FAFAF8', 
                fontSize: '14px',
                padding: '0 12px',
                color: 'var(--ink)',
                boxSizing: 'border-box'
              }} 
            />
          </div>

          {/* Attending Toggle */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '10px', color: 'var(--muted)', marginBottom: '8px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Attending?
            </label>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button 
                type="button"
                onClick={() => setFormData({...formData, attending: 'yes'})}
                style={{ 
                  flex: 1, 
                  height: '40px', 
                  border: formData.attending === 'yes' ? 'none' : '0.5px solid var(--rose-light)', 
                  borderRadius: 'var(--border-radius-md)', 
                  backgroundColor: formData.attending === 'yes' ? 'var(--forest)' : 'transparent', 
                  color: formData.attending === 'yes' ? 'var(--cream)' : 'var(--muted)', 
                  fontSize: '12px', 
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}>
                Joyfully Accepts
              </button>
              <button 
                type="button"
                onClick={() => setFormData({...formData, attending: 'no'})}
                style={{ 
                  flex: 1, 
                  height: '40px', 
                  border: formData.attending === 'no' ? 'none' : '0.5px solid var(--rose-light)', 
                  borderRadius: 'var(--border-radius-md)', 
                  backgroundColor: formData.attending === 'no' ? 'var(--forest)' : 'transparent', 
                  color: formData.attending === 'no' ? 'var(--cream)' : 'var(--muted)', 
                  fontSize: '12px', 
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}>
                Regretfully Declines
              </button>
            </div>
          </div>

          {/* Meal Preference */}
          <div style={{ marginBottom: '24px', opacity: formData.attending === 'no' ? 0.4 : 1, pointerEvents: formData.attending === 'no' ? 'none' : 'auto' }}>
            <label style={{ display: 'block', fontSize: '10px', color: 'var(--muted)', marginBottom: '8px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Meal Preference
            </label>
            <select 
              value={formData.meal}
              onChange={(e) => setFormData({...formData, meal: e.target.value})}
              style={{ 
                width: '100%', 
                height: '40px', 
                border: '0.5px solid var(--rose-light)', 
                borderRadius: 'var(--border-radius-md)', 
                backgroundColor: '#FAFAF8', 
                fontSize: '14px',
                padding: '0 12px',
                color: 'var(--ink)',
                boxSizing: 'border-box',
                cursor: 'pointer'
              }}
            >
              <option value="Vegetarian">Vegetarian</option>
              <option value="Non-Vegetarian">Non-Vegetarian</option>
              <option value="Vegan">Vegan</option>
            </select>
          </div>

          {/* Submit Action */}
          <motion.button 
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            style={{
              width: '100%', 
              height: '44px',
              backgroundColor: 'var(--rose)', 
              color: 'var(--cream)',
              border: 'none', 
              borderRadius: 'var(--border-radius-md)',
              fontSize: '12px', 
              fontWeight: 500, 
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              cursor: 'pointer', 
              boxShadow: '0 4px 12px rgba(201, 121, 122, 0.2)'
            }}>
            Send RSVP via WhatsApp
          </motion.button>
          
        </form>
      </motion.div>
    </section>
  );
}
