import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Shirt } from 'lucide-react';
import { staggerContainer, cardReveal, microInteractions } from '../variants/motionVariants';

// Reusable Card Component
const DetailCard = ({ icon: Icon, title, time, location, extra }) => (
  <motion.div 
    variants={cardReveal}
    whileHover={microInteractions.cardHover}
    style={{
      backgroundColor: '#FFFFFF', // Pure white to pop off the cream background
      border: '0.5px solid var(--rose-light)',
      borderRadius: 'var(--border-radius-lg)',
      padding: '24px 20px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      boxShadow: '0 8px 24px rgba(201, 121, 122, 0.04)'
    }}
  >
    <div style={{ color: 'var(--rose)', marginBottom: '16px' }}>
      <Icon strokeWidth={1.5} size={28} />
    </div>
    
    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', color: 'var(--forest)', margin: '0 0 12px', fontWeight: 600 }}>
      {title}
    </h3>
    
    {time && (
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--muted)', fontSize: '13px', marginBottom: '8px' }}>
        <Clock size={14} />
        <span>{time}</span>
      </div>
    )}
    
    {location && (
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--muted)', fontSize: '13px', marginBottom: '8px' }}>
        <MapPin size={14} />
        <span>{location}</span>
      </div>
    )}

    {extra && (
      <p style={{ margin: '8px 0 0', fontSize: '13px', color: 'var(--forest-light)', fontStyle: 'italic', fontFamily: 'var(--font-romantic)' }}>
        {extra}
      </p>
    )}
  </motion.div>
);

export default function EventDetails() {
  return (
    <section style={{ 
      padding: '72px 24px', 
      backgroundColor: 'var(--cream)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <p className="font-romantic-italic" style={{ fontSize: '14px', letterSpacing: '0.12em', color: 'var(--muted)', margin: '0 0 8px' }}>
          When & Where
        </p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 8vw, 48px)', color: 'var(--forest)', margin: 0, lineHeight: 1 }}>
          The Details
        </h2>
      </div>

      {/* The Staggered Grid */}
      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        style={{
          display: 'flex',
          flexDirection: 'column', // Stacks vertically for phone-first priority
          gap: '16px',
          width: '100%',
          maxWidth: '400px'
        }}
      >
        <DetailCard 
          icon={MapPin}
          title="Ceremony"
          time="3:00 PM - 4:00 PM"
          location="The Botanical Gardens"
        />
        
        <DetailCard 
          icon={Clock}
          title="Reception"
          time="5:00 PM - Late"
          location="The Glasshouse Atrium"
          extra="Dinner, drinks, and dancing to follow."
        />

        <DetailCard 
          icon={Shirt}
          title="Dress Code"
          extra="Semi-formal. We kindly ask guests to wear soft, floral, or earthy tones."
        />
      </motion.div>

    </section>
  );
}
