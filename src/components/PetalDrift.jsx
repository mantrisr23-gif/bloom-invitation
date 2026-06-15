import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

export default function PetalDrift() {
  // Generate tiny, slow-moving dust motes instead of heavy petals
  const dustMotes = useMemo(() => {
    return Array.from({ length: 35 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: Math.random() * 1.5 + 0.5, // 0.5px to 2px
      duration: Math.random() * 15 + 15, // Ultra-slow: 15s to 30s
      delay: Math.random() * 5,
      opacity: Math.random() * 0.3 + 0.1
    }));
  }, []);

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 10, overflow: 'hidden' }}>
      
      {/* SVG Film Grain Overlay */}
      <div style={{
        position: 'absolute', 
        inset: 0,
        backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%220.06%22/%3E%3C/svg%3E")',
        opacity: 0.9, 
        mixBlendMode: 'overlay'
      }} />

      {/* Floating Dust Particles */}
      {dustMotes.map((mote) => (
        <motion.div
          key={mote.id}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 20 - 10, 0],
            opacity: [0, mote.opacity, 0]
          }}
          transition={{
            duration: mote.duration,
            delay: mote.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            position: 'absolute',
            left: mote.left,
            top: mote.top,
            width: `${mote.size}px`,
            height: `${mote.size}px`,
            backgroundColor: 'var(--cream)',
            borderRadius: '50%',
            boxShadow: '0 0 4px rgba(247,242,234,0.3)'
          }}
        />
      ))}
    </div>
  );
}