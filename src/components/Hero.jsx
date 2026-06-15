import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { staggerContainer, textReveal } from '../variants/motionVariants';

export default function Hero() {
  const { scrollY } = useScroll();
  
  // Layered Parallax Depths
  const bgY = useTransform(scrollY, [0, 1000], ['0%', '20%']);
  const textY = useTransform(scrollY, [0, 1000], ['0%', '45%']);

  return (
    <section 
      style={{ 
        height: '100dvh',
        position: 'relative', 
        overflow: 'hidden', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        backgroundColor: 'var(--forest)'
      }}
    >
      {/* Layer 1 & 2: The Cinematic Bloom Background */}
      <motion.div style={{ position: 'absolute', inset: -30, zIndex: 0, y: bgY }}>
        <motion.img 
          src="/hero.png" 
          alt="Botanical bloom" 
          // The "Bloom" sequence: scales down slowly while brightening
          initial={{ scale: 1.15, filter: 'saturate(0.3) brightness(0.2)' }}
          animate={{ scale: 1, filter: 'saturate(0.8) brightness(0.75)' }}
          transition={{ duration: 3.8, ease: "easeOut" }}
          style={{ 
            width: '100%', 
            height: '100%', 
            objectFit: 'cover', 
            // Pushes the focal point of the image upward, clearing space for the names
            objectPosition: 'center 20%' 
          }} 
        />
        {/* Deep forest vignette to frame the edges naturally */}
        <div style={{ 
          position: 'absolute', 
          inset: 0, 
          background: 'radial-gradient(circle at center, transparent 30%, var(--forest) 130%)',
          opacity: 0.85 
        }} />
      </motion.div>

      {/* Layer 3: Soft Organic Brackets */}
      <svg 
        style={{ 
          position: 'absolute', 
          inset: '28px',
          width: 'calc(100% - 56px)', 
          height: 'calc(100% - 56px)', 
          pointerEvents: 'none', 
          zIndex: 10 
        }} 
        viewBox="0 0 100 100" 
        preserveAspectRatio="none"
      >
        <motion.g
          stroke="rgba(247,242,234,0.35)" 
          strokeWidth="0.25" 
          fill="none" 
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2.5, delay: 1, ease: "easeOut" }}
        >
          {/* Soft, sweeping curves resembling delicate botanical edges */}
          <path d="M 12,0 C 5,0 0,5 0,12" />
          <path d="M 88,0 C 95,0 100,5 100,12" />
          <path d="M 0,88 C 0,95 5,100 12,100" />
          <path d="M 100,88 C 100,95 95,100 88,100" />
        </motion.g>
      </svg>

      {/* Layer 4: Typography Stack */}
      <motion.div 
        style={{ 
          zIndex: 20, 
          textAlign: 'center', 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          gap: '1rem', 
          padding: '0 20px',
          y: textY // Applies the slower text parallax
        }}
        variants={staggerContainer}
        initial="hidden"
        animate="show"
      >
        <motion.p 
          variants={textReveal} 
          className="font-romantic-italic" 
          style={{ 
            fontSize: '15px', 
            letterSpacing: '0.12em', 
            color: 'rgba(247,242,234,0.65)',
            margin: 0
          }}
        >
          Join us as we begin our forever
        </motion.p>
        
        <motion.h1 
          variants={textReveal} 
          style={{ 
            fontFamily: 'var(--font-display)', 
            fontSize: 'clamp(42px, 12vw, 84px)', 
            color: 'var(--cream)',
            margin: '8px 0', 
            lineHeight: 1.05, 
            letterSpacing: '0.03em',
            fontWeight: 400
          }}
        >
          Mathew & Clara
        </motion.h1>
        
        <motion.p 
          variants={textReveal} 
          style={{ 
            fontFamily: 'var(--font-sans)', 
            fontSize: '11px', 
            textTransform: 'uppercase', 
            letterSpacing: '0.28em', 
            color: 'rgba(247,242,234,0.55)',
            marginTop: '0.5rem',
            margin: 0,
            fontWeight: 500
          }}
        >
          15 · December · 2026
        </motion.p>
      </motion.div>

      {/* Soft Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8, duration: 1.5 }}
        style={{
          position: 'absolute',
          bottom: '32px',
          zIndex: 20,
        }}
      >
        <motion.svg
          viewBox="0 0 16 24"
          width="12"
          height="18"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M8 0 L8 16 M2 10 L8 18 L14 10" stroke="rgba(247,242,234,0.3)" strokeWidth="1" fill="none" />
        </motion.svg>
      </motion.div>

    </section>
  );
}