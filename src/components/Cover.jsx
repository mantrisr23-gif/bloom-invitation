import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ─── Petal SVG ───────────────────────────────────────────────────────────────
const Petal = ({ style }) => (
  <motion.svg
    viewBox="0 0 18 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ position: "absolute", ...style }}
  >
    <path
      d="M9 1 C14 5, 16 10, 14 17 C12 22, 6 22, 4 17 C2 10, 4 5, 9 1Z"
      fill="var(--rose)"
      fillOpacity="0.45"
    />
  </motion.svg>
);

// ─── Floating petals config ───────────────────────────────────────────────────
const PETALS = [
  { top: "12%",  left: "8%",  size: 12, delay: 0,    dur: 5.2, rot: 20  },
  { top: "22%",  left: "78%", size: 9,  delay: 1.1,  dur: 6.8, rot: -30 },
  { top: "58%",  left: "14%", size: 14, delay: 0.6,  dur: 4.9, rot: 45  },
  { top: "70%",  left: "82%", size: 10, delay: 2.0,  dur: 7.1, rot: -15 },
  { top: "40%",  left: "90%", size: 8,  delay: 1.4,  dur: 5.6, rot: 60  },
  { top: "85%",  left: "22%", size: 11, delay: 0.3,  dur: 6.2, rot: -40 },
  { top: "6%",   left: "55%", size: 7,  delay: 1.8,  dur: 4.4, rot: 25  },
  { top: "48%",  left: "4%",  size: 13, delay: 2.4,  dur: 5.9, rot: -55 },
  { top: "91%",  left: "68%", size: 9,  delay: 0.9,  dur: 6.6, rot: 35  },
  { top: "33%",  left: "46%", size: 6,  delay: 3.1,  dur: 5.3, rot: -20 },
];

// ─── Wax seal SVG ────────────────────────────────────────────────────────────
const WaxSeal = ({ broken }) => (
  <svg viewBox="0 0 120 120" width="120" height="120" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <clipPath id="seal-clip">
        <circle cx="60" cy="60" r="52" />
      </clipPath>
    </defs>
    {/* outer ring */}
    <circle cx="60" cy="60" r="52" fill="var(--forest)" />
    <circle cx="60" cy="60" r="48" fill="none" stroke="var(--cream)" strokeWidth="0.8" strokeOpacity="0.5" />
    <circle cx="60" cy="60" r="42" fill="none" stroke="var(--cream)" strokeWidth="0.4" strokeOpacity="0.3" />
    
    {/* decorative outer segments */}
    {[...Array(24)].map((_, i) => {
      const angle = (i * 360) / 24;
      const rad = (angle * Math.PI) / 180;
      const x1 = 60 + 44 * Math.cos(rad);
      const y1 = 60 + 44 * Math.sin(rad);
      const x2 = 60 + 52 * Math.cos(rad);
      const y2 = 60 + 52 * Math.sin(rad);
      return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--cream)" strokeWidth="0.6" strokeOpacity="0.35" />;
    })}
    
    {/* inner fill */}
    <circle cx="60" cy="60" r="40" fill="var(--forest)" />
    
    {/* M & C monogram */}
    <text
      x="60" y="54"
      textAnchor="middle"
      fontFamily="var(--font-display)"
      fontSize="14"
      fontWeight="600"
      fill="var(--cream)"
      letterSpacing="1"
    >
      M &amp; C
    </text>
    <line x1="36" y1="60" x2="84" y2="60" stroke="var(--cream)" strokeWidth="0.5" strokeOpacity="0.5" />
    <text
      x="60" y="72"
      textAnchor="middle"
      fontFamily="var(--font-romantic)"
      fontSize="8"
      fontStyle="italic"
      fill="var(--cream)"
      fillOpacity="0.6"
      letterSpacing="1.5"
    >
      2026
    </text>
    
    {/* crack lines — visible when broken */}
    {broken && (
      <>
        <line x1="60" y1="30" x2="65" y2="55" stroke="var(--cream)" strokeWidth="1" strokeOpacity="0.8" />
        <line x1="65" y1="55" x2="50" y2="72" stroke="var(--cream)" strokeWidth="0.8" strokeOpacity="0.6" />
        <line x1="60" y1="30" x2="45" y2="48" stroke="var(--cream)" strokeWidth="0.7" strokeOpacity="0.5" />
      </>
    )}
  </svg>
);

// ─── Silk curtain panels ─────────────────────────────────────────────────────
const CurtainPanel = ({ side, animate, children }) => {
  const isLeft = side === "left";
  return (
    <motion.div
      initial={{ x: 0 }}
      animate={animate}
      transition={{
        duration: 1.4,
        ease: [0.76, 0, 0.24, 1],
        delay: 0.15,
      }}
      style={{
        position: "absolute",
        top: 0,
        bottom: 0,
        [isLeft ? "left" : "right"]: 0,
        width: "50%",
        background: `linear-gradient(
          ${isLeft ? "90deg" : "270deg"},
          #1e3329 0%,
          #2D4A3E 35%,
          #3a5e50 65%,
          #2a4840 80%,
          #233d32 100%
        )`,
        zIndex: 10,
        overflow: "hidden",
      }}
    >
      {/* silk folds — vertical stripe texture */}
      {[...Array(7)].map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${i * 14.5}%`,
            width: "4px",
            background: isLeft
              ? "linear-gradient(90deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.0) 100%)"
              : "linear-gradient(270deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.0) 100%)",
          }}
        />
      ))}
      {/* sheen highlight */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          [isLeft ? "right" : "left"]: 0,
          width: "30px",
          background: isLeft
            ? "linear-gradient(90deg, transparent, rgba(247,242,234,0.04))"
            : "linear-gradient(270deg, transparent, rgba(247,242,234,0.04))",
        }}
      />
      {/* inner edge shadow (the fold at the centre seam) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          [isLeft ? "right" : "left"]: 0,
          width: "18px",
          background: isLeft
            ? "linear-gradient(90deg, transparent, rgba(0,0,0,0.22))"
            : "linear-gradient(270deg, transparent, rgba(0,0,0,0.22))",
        }}
      />
      {children}
    </motion.div>
  );
};

// ─── Main Cover component ─────────────────────────────────────────────────
export default function Cover() {
  const [phase, setPhase] = useState("idle"); // idle | breaking | opening | done
  const [leftAnim, setLeftAnim]  = useState({ x: 0 });
  const [rightAnim, setRightAnim] = useState({ x: 0 });

  // Lock scrolling while the cover is active
  useEffect(() => {
    if (phase !== "done") {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [phase]);

  const handleTap = () => {
    if (phase !== "idle") return;
    
    // Phase 1: seal breaks
    setPhase("breaking");
    setTimeout(() => {
      // Phase 2: curtains part
      setPhase("opening");
      setLeftAnim({ x: "-100%" });
      setRightAnim({ x: "100%" });
      
      // Phase 3: Unmount component and release scroll
      setTimeout(() => {
        setPhase("done");
      }, 1500);
    }, 600);
  };

  if (phase === "done") return null;

  return (
    <AnimatePresence>
      <motion.div
        key="cover"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9999, // Super high z-index to cover everything
          background: "var(--forest)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          cursor: phase === "idle" ? "pointer" : "default",
          fontFamily: "var(--font-display)",
        }}
        onClick={handleTap}
      >

        {/* ── Background ambient glow ── */}
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse 60% 55% at 50% 50%, rgba(45,74,62,0.9) 0%, #1a2e27 100%)",
          pointerEvents: "none",
        }} />

        {/* ── Floating petals (ambient) ── */}
        {PETALS.map((p, i) => (
          <motion.div
            key={i}
            style={{ position: "absolute", top: p.top, left: p.left, zIndex: 2 }}
            animate={{
              y: [0, -10, 0],
              rotate: [p.rot, p.rot + 12, p.rot],
              opacity: [0.3, 0.55, 0.3],
            }}
            transition={{
              duration: p.dur,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Petal style={{ width: p.size, height: p.size * 1.35 }} />
          </motion.div>
        ))}

        {/* ── Fine botanical border frame ── */}
        <svg
          viewBox="0 0 320 560"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
            zIndex: 2,
            opacity: 0.35,
          }}
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Corner brackets */}
          <path d="M 28 28 L 28 68 M 28 28 L 68 28" stroke="var(--cream)" strokeWidth="1" fill="none" />
          <path d="M 292 28 L 292 68 M 292 28 L 252 28" stroke="var(--cream)" strokeWidth="1" fill="none" />
          <path d="M 28 532 L 28 492 M 28 532 L 68 532" stroke="var(--cream)" strokeWidth="1" fill="none" />
          <path d="M 292 532 L 292 492 M 292 532 L 252 532" stroke="var(--cream)" strokeWidth="1" fill="none" />
          {/* thin perimeter line */}
          <rect x="20" y="20" width="280" height="520" rx="2" stroke="var(--cream)" strokeWidth="0.4" fill="none" />
          {/* small diamond at top centre */}
          <polygon points="160,16 164,20 160,24 156,20" fill="var(--cream)" fillOpacity="0.6" />
          {/* small diamond at bottom */}
          <polygon points="160,536 164,540 160,544 156,540" fill="var(--cream)" fillOpacity="0.6" />
        </svg>

        {/* ── Left curtain panel ── */}
        <CurtainPanel side="left" animate={leftAnim} />

        {/* ── Right curtain panel ── */}
        <CurtainPanel side="right" animate={rightAnim} />

        {/* ── Centre content (above curtains when idle, revealed as they part) ── */}
        <div
          style={{
            position: "relative",
            zIndex: 20,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 0,
            userSelect: "none",
          }}
        >
          {/* top ornament */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          >
            <svg viewBox="0 0 80 12" width="80" height="12">
              <line x1="0" y1="6" x2="30" y2="6" stroke="var(--cream)" strokeWidth="0.5" strokeOpacity="0.45" />
              <polygon points="40,2 44,6 40,10 36,6" fill="var(--rose)" fillOpacity="0.7" />
              <line x1="50" y1="6" x2="80" y2="6" stroke="var(--cream)" strokeWidth="0.5" strokeOpacity="0.45" />
            </svg>
          </motion.div>

          {/* "An invitation" eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            style={{
              fontFamily: "var(--font-romantic)",
              fontStyle: "italic",
              fontSize: "13px",
              color: "rgba(247,242,234,0.5)",
              letterSpacing: "0.18em",
              margin: "14px 0 20px",
              textAlign: "center",
            }}
          >
            Step into our celebration
          </motion.p>

          {/* WAX SEAL */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
            whileHover={phase === "idle" ? { scale: 1.06, rotate: 2 } : {}}
            whileTap={phase === "idle" ? { scale: 0.95 } : {}}
            style={{ cursor: "pointer", position: "relative" }}
          >
            {/* glow ring behind seal */}
            <motion.div
              animate={{ opacity: [0.3, 0.65, 0.3], scale: [1, 1.08, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              style={{
                position: "absolute",
                inset: "-14px",
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(201,121,122,0.18) 0%, transparent 70%)",
              }}
            />
            <motion.div
              animate={phase === "breaking" ? {
                rotate: [0, -4, 6, -2, 0],
                scale: [1, 1.08, 0.92, 1.04, 1],
              } : {}}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              <WaxSeal broken={phase === "breaking" || phase === "opening"} />
            </motion.div>
          </motion.div>

          {/* couple name */}
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.0, ease: "easeOut" }}
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 300,
              fontSize: "clamp(28px, 8vw, 38px)",
              color: "var(--cream)",
              letterSpacing: "0.1em",
              margin: "24px 0 4px",
              textAlign: "center",
              lineHeight: 1.1,
            }}
          >
            Mathew & Clara
          </motion.h1>

          {/* date */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 300,
              fontSize: "11px",
              color: "rgba(247,242,234,0.45)",
              letterSpacing: "0.28em",
              margin: "0 0 32px",
              textAlign: "center",
            }}
          >
            15 · DECEMBER · 2026
          </motion.p>

          {/* divider */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.3, ease: "easeOut" }}
            style={{
              width: "40px",
              height: "0.5px",
              background: "rgba(201,121,122,0.5)",
              marginBottom: "28px",
            }}
          />

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5, ease: "easeOut" }}
            style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}
          >
            <motion.p
              animate={{ opacity: [0.5, 0.9, 0.5] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              style={{
                fontFamily: "var(--font-romantic)",
                fontStyle: "italic",
                fontSize: "14px",
                color: "rgba(247,242,234,0.7)",
                letterSpacing: "0.08em",
                margin: 0,
                textAlign: "center",
              }}
            >
              Tap to open your invitation
            </motion.p>
            {/* down arrow */}
            <motion.svg
              viewBox="0 0 16 24"
              width="14"
              height="20"
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <path d="M8 0 L8 16 M2 10 L8 18 L14 10" stroke="rgba(247,242,234,0.4)" strokeWidth="1" fill="none" />
            </motion.svg>
          </motion.div>
        </div>

        {/* ── Curtain parting: centre light burst ── */}
        <AnimatePresence>
          {phase === "opening" && (
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: [0, 0.35, 0], scaleX: [0, 1, 1] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: "50%",
                transform: "translateX(-50%)",
                width: "60px",
                background: "linear-gradient(90deg, transparent, rgba(247,242,234,0.12), transparent)",
                zIndex: 15,
                pointerEvents: "none",
              }}
            />
          )}
        </AnimatePresence>

      </motion.div>
    </AnimatePresence>
  );
}