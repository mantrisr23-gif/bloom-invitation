import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Closing() {
  const canvasRef = useRef(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    
    // Set actual canvas size (higher resolution for crisp edges)
    canvas.width = 320;
    canvas.height = 160;

    // Fill the top layer with Forest Deep
    ctx.fillStyle = '#2D4A3E';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add a subtle instruction text to the canvas layer itself
    ctx.font = '14px "DM Sans"';
    ctx.fillStyle = 'rgba(247, 242, 234, 0.5)'; // Cream, semi-transparent
    ctx.textAlign = 'center';
    ctx.fillText('Scratch to reveal', canvas.width / 2, canvas.height / 2 + 5);

    // The brush that erases the green layer
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.lineWidth = 40; // Size of the scratch brush
    // This is the magic property that makes drawing *erase* instead of paint:
    ctx.globalCompositeOperation = 'destination-out';

    const scratch = (x, y) => {
      if (!isDrawing) return;
      
      const rect = canvas.getBoundingClientRect();
      // Calculate exact touch/mouse position relative to the canvas scale
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      const currentX = (x - rect.left) * scaleX;
      const currentY = (y - rect.top) * scaleY;

      ctx.lineTo(currentX, currentY);
      ctx.stroke();
      
      ctx.beginPath();
      ctx.moveTo(currentX, currentY);

      checkRevealPercentage();
    };

    // Check if user has scratched enough to auto-reveal
    const checkRevealPercentage = () => {
      if (isRevealed) return;
      
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const pixels = imageData.data;
      let transparentPixels = 0;

      // Check alpha channel of every pixel
      for (let i = 3; i < pixels.length; i += 4) {
        if (pixels[i] === 0) transparentPixels++;
      }

      const totalPixels = pixels.length / 4;
      const percentage = (transparentPixels / totalPixels) * 100;

      // If more than 60% is scratched, fade the rest
      if (percentage > 60) {
        setIsRevealed(true);
      }
    };

    // --- Mouse Events ---
    const handleMouseDown = (e) => { setIsDrawing(true); scratch(e.clientX, e.clientY); };
    const handleMouseMove = (e) => scratch(e.clientX, e.clientY);
    const handleMouseUp = () => { setIsDrawing(false); ctx.beginPath(); };

    // --- Touch Events (Mobile) ---
    const handleTouchStart = (e) => {
      e.preventDefault(); // Prevents scrolling while scratching
      setIsDrawing(true);
      const touch = e.touches[0];
      scratch(touch.clientX, touch.clientY);
    };
    const handleTouchMove = (e) => {
      e.preventDefault();
      const touch = e.touches[0];
      scratch(touch.clientX, touch.clientY);
    };
    const handleTouchEnd = () => { setIsDrawing(false); ctx.beginPath(); };

    canvas.addEventListener('mousedown', handleMouseDown);
    canvas.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    
    canvas.addEventListener('touchstart', handleTouchStart, { passive: false });
    canvas.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchend', handleTouchEnd);

    return () => {
      canvas.removeEventListener('mousedown', handleMouseDown);
      canvas.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      canvas.removeEventListener('touchstart', handleTouchStart);
      canvas.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [isDrawing, isRevealed]);

  return (
    <section style={{ 
      padding: '72px 24px 100px', 
      backgroundColor: 'var(--cream)',
      display: 'flex', flexDirection: 'column', alignItems: 'center'
    }}>
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        style={{ textAlign: 'center', marginBottom: '32px' }}
      >
        <p className="font-romantic-italic" style={{ fontSize: '14px', letterSpacing: '0.12em', color: 'var(--muted)', margin: '0 0 8px' }}>
          Something for you...
        </p>
      </motion.div>

      {/* The interactive card container */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        style={{ 
          position: 'relative', 
          width: '320px', 
          height: '160px', 
          borderRadius: 'var(--border-radius-md)', 
          overflow: 'hidden',
          boxShadow: '0 12px 32px rgba(201, 121, 122, 0.15)'
        }}
      >
        {/* The Hidden Message Layer (Bottom) */}
        <div style={{ 
          position: 'absolute', inset: 0, 
          backgroundColor: 'var(--rose-light)', 
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          padding: '20px', textAlign: 'center'
        }}>
          <p className="font-romantic-italic" style={{ color: 'var(--forest)', fontSize: '18px', margin: '0 0 8px', lineHeight: 1.4 }}>
            "As our story unfolds into forever, we would be honoured to share this moment with you."
          </p>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--forest-mid)', margin: 0, fontWeight: 500 }}>
            — Mathew & Clara
          </p>
        </div>

        {/* The Scratch Canvas Layer (Top) */}
        <canvas
          ref={canvasRef}
          style={{ 
            position: 'absolute', inset: 0, 
            width: '100%', height: '100%', 
            cursor: 'crosshair',
            // This CSS transition creates the magic auto-fade out when 60% scratched
            opacity: isRevealed ? 0 : 1, 
            transition: 'opacity 0.8s ease-out',
            pointerEvents: isRevealed ? 'none' : 'auto'
          }}
        />
      </motion.div>

    </section>
  );
}