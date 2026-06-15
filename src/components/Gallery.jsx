import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParallax } from '../hooks/useParallax';

// We map out the exact grid span for each image (out of 10 total columns)
// Top row: 5 and 5 (equal half). Bottom row: 6 and 4 (staggered 3fr/2fr).
const galleryData = [
  { id: 'img1', src: '/gallery-1.png', quote: "Lost in the moment", colSpan: 5, aspect: '1 / 1.2' },
  { id: 'img2', src: '/gallery-2.png', quote: "Just the beginning", colSpan: 5, aspect: '1 / 1.2' },
  { id: 'img3', src: '/gallery-3.png', quote: "Always you", colSpan: 6, aspect: '3 / 2' },
  { id: 'img4', src: '/gallery-4.png', quote: "Forever", colSpan: 4, aspect: '2 / 2' }
];

export default function Gallery() {
  const [selectedId, setSelectedId] = useState(null);
  const headingY = useParallax();

  return (
    <section style={{ 
      padding: '72px 24px', 
      backgroundColor: 'var(--cream)',
      display: 'flex', flexDirection: 'column', alignItems: 'center'
    }}>
      
      <motion.div style={{ textAlign: 'center', marginBottom: '32px', y: headingY }}>
        <p className="font-romantic-italic" style={{ fontSize: '14px', letterSpacing: '0.12em', color: 'var(--muted)', margin: '0 0 8px' }}>
          Captured Moments
        </p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 8vw, 48px)', color: 'var(--forest)', margin: 0, lineHeight: 1 }}>
          Our Gallery
        </h2>
      </motion.div>

      {/* Unbreakable 10-Column Grid */}
      <div style={{ 
        width: '100%', 
        maxWidth: '600px', 
        display: 'grid', 
        gridTemplateColumns: 'repeat(10, 1fr)', 
        gap: '8px' 
      }}>
        {galleryData.map((item, i) => (
          <motion.div
            key={item.id}
            layoutId={`card-container-${item.id}`}
            onClick={() => setSelectedId(item)}
            // Replaced buggy clipPath with reliable fade/slide
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "50px" }} 
            transition={{ duration: 0.6, delay: i * 0.15, ease: [0.25, 0.1, 0.25, 1] }}
            whileHover="hover"
            style={{
              gridColumn: `span ${item.colSpan}`,
              aspectRatio: item.aspect,
              position: 'relative',
              borderRadius: 'var(--border-radius-md)',
              overflow: 'hidden',
              cursor: 'pointer',
              backgroundColor: 'var(--rose-light)'
            }}
          >
            <motion.img 
              src={item.src} 
              alt="Gallery memory"
              variants={{ hover: { scale: 1.06 } }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'sepia(0.1) contrast(0.95)' }}
            />
            
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 40%)',
              display: 'flex', alignItems: 'flex-end', padding: '12px'
            }}>
              <motion.p
                variants={{ hidden: { y: '100%', opacity: 0 }, hover: { y: 0, opacity: 1 } }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="font-romantic-italic"
                style={{ color: 'white', fontSize: '13px', margin: 0 }}
              >
                {item.quote}
              </motion.p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* The Lightbox Overlay */}
      <AnimatePresence>
        {selectedId && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSelectedId(null)}
            style={{
              position: 'fixed', inset: 0, zIndex: 10000,
              backgroundColor: 'rgba(26, 26, 26, 0.9)', backdropFilter: 'blur(10px)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px'
            }}
          >
            <motion.div
              layoutId={`card-container-${selectedId.id}`}
              style={{ width: '100%', maxWidth: '500px', borderRadius: 'var(--border-radius-md)', overflow: 'hidden', position: 'relative' }}
            >
              <img src={selectedId.src} alt="Enlarged memory" style={{ width: '100%', height: 'auto', display: 'block' }} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}