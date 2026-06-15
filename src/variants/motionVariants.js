// A shared premium easing curve for all entrances
const premiumEase = [0.25, 0.1, 0.25, 1];

export const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export const textReveal = {
  hidden: { opacity: 0, y: 40 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.8,
      ease: premiumEase,
    }
  }
};

export const cardReveal = {
  hidden: { opacity: 0, y: 60, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: premiumEase,
    }
  }
};

export const floralDraw = {
  hidden: { pathLength: 0, opacity: 0 },
  show: {
    pathLength: 1,
    opacity: 1,
    transition: {
      duration: 2.5, // Slowed down for elegance
      ease: "easeInOut",
      delay: 0.5 // Waits half a second so you can actually see it draw!
    }
  }
};

export const microInteractions = {
  cardHover: { scale: 1.015, transition: { duration: 0.3 } },
  buttonHover: { y: -2, transition: { duration: 0.2 } },
};