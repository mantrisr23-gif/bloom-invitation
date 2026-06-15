import React from 'react';
import { motion } from 'framer-motion';
import { useParallax } from '../hooks/useParallax';
import { staggerContainer, textReveal } from '../variants/motionVariants';

const TimelineItem = ({ year, title, desc }) => (
  <motion.div variants={textReveal} style={{ marginBottom: '2rem', display: 'flex', gap: '1rem' }}>
    <div style={{ 
      fontFamily: 'var(--font-romantic)', 
      color: 'var(--rose)', 
      fontSize: '14px', 
      minWidth: '45px',
      fontStyle: 'italic',
      paddingTop: '2px'
    }}>
      {year}
    </div>
    <div style={{ flex: 1, borderLeft: '0.5px solid var(--forest-light)', paddingLeft: '1rem' }}>
      <h3 style={{ margin: '0 0 4px', fontFamily: 'var(--font-display)', fontSize: '20px', color: 'var(--forest)', fontWeight: 600 }}>{title}</h3>
      <p style={{ margin: 0, fontSize: '13px', color: 'var(--muted)', lineHeight: 1.6 }}>{desc}</p>
    </div>
  </motion.div>
);

export default function OurStory() {
  const parallaxY = useParallax();

  return (
    <section style={{ 
      padding: '72px 24px', 
      backgroundColor: 'var(--cream)',
      display: 'flex',
      flexDirection: 'column',
      gap: '4rem'
    }}>
      
      {/* Text & Timeline Column */}
      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        style={{ maxWidth: '400px', margin: '0 auto', width: '100%' }}
      >
        <motion.p variants={textReveal} style={{ 
          fontFamily: 'var(--font-sans)', 
          fontSize: '11px', 
          textTransform: 'uppercase', 
          letterSpacing: '0.2em', 
          color: 'var(--forest-light)',
          margin: '0 0 8px'
        }}>
          How it began
        </motion.p>
        
        <motion.h2 variants={textReveal} style={{ 
          fontFamily: 'var(--font-display)', 
          fontSize: 'clamp(38px, 10vw, 56px)', 
          color: 'var(--forest)', 
          margin: '0 0 32px',
          lineHeight: 1 
        }}>
          Our Story
        </motion.h2>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <TimelineItem 
            year="2021" 
            title="The First Meeting" 
            desc="A chance encounter at a quiet coffee shop in the city. We talked for hours until the baristas had to kindly ask us to leave."
          />
          <TimelineItem 
            year="2023" 
            title="The Yes" 
            desc="Underneath a canopy of string lights on a rainy November evening, we decided on forever."
          />
        </div>
      </motion.div>

      {/* Parallax Image Window */}
      <div style={{ 
        width: '100%', 
        height: '400px', 
        borderRadius: 'var(--border-radius-lg)', 
        overflow: 'hidden', 
        position: 'relative',
        border: '0.5px solid var(--rose-light)'
      }}>
        <motion.img 
          src="/story.png" 
          alt="Our memories"
          style={{
            width: '100%',
            height: '130%', /* Taller than container to allow for scroll movement */
            objectFit: 'cover',
            y: parallaxY, /* Attached to our hook */
            filter: 'sepia(0.2) contrast(0.95)' /* Softens the image slightly */
          }}
        />
      </div>

    </section>
  );
}
