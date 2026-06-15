import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useCountdown } from '../hooks/useCountdown';

// Helper component for individual flip boxes
const FlipUnit = ({ label, value }) => {
  const [prevValue, setPrevValue] = useState(value);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (value !== prevValue) {
      setAnimate(false); // Reset
      setTimeout(() => setAnimate(true), 10); // Re-trigger reflow
      setPrevValue(value);
    }
  }, [value, prevValue]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
      <div 
        className="perspective-container"
        style={{
          width: '60px',
          height: '64px',
          backgroundColor: 'var(--cream)',
          border: '0.5px solid var(--rose-light)',
          borderRadius: 'var(--border-radius-md)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          boxShadow: '0 4px 12px rgba(201, 121, 122, 0.05)'
        }}
      >
        <span 
          key={value} // Forces React to recreate the element for the animation
          className={animate ? 'animate-flip' : ''}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '28px',
            color: 'var(--forest)',
            fontWeight: 400
          }}
        >
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span style={{
        fontFamily: 'var(--font-sans)',
        fontSize: '10px',
        textTransform: 'uppercase',
        letterSpacing: '0.14em',
        color: 'var(--muted)',
        fontWeight: 500
      }}>
        {label}
      </span>
    </div>
  );
};

export default function Countdown() {
  // Set to blueprint date: December 15, 2026
  const targetDate = '2026-12-15T00:00:00';
  const { days, hours, minutes, seconds } = useCountdown(targetDate);

  return (
    <section 
      style={{
        padding: '72px 24px',
        backgroundColor: 'var(--cream)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center'
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
      >
        <p className="font-romantic-italic" style={{ fontSize: '14px', letterSpacing: '0.12em', color: 'var(--muted)', margin: '0 0 8px' }}>
          Save the Date
        </p>
        
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(32px, 8vw, 48px)',
          color: 'var(--forest)',
          margin: '0 0 32px',
          fontWeight: 400
        }}>
          December 15, 2026
        </h2>

        {/* Countdown Grid */}
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <FlipUnit label="Days" value={days} />
          <FlipUnit label="Hrs" value={hours} />
          <FlipUnit label="Min" value={minutes} />
          <FlipUnit label="Sec" value={seconds} />
        </div>
      </motion.div>
    </section>
  );
}
