// The global physics rule: Natural, fluid motion (no stiff linear easing)
export const springConfig = {
  type: "spring",
  stiffness: 100,
  damping: 20,
};

// Use this on parent wrappers (like a section) to make children load one by one
export const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15, // Delay between each element
      delayChildren: 0.1,    // Initial delay before starting
    },
  },
};

// Use this on children inside a staggerContainer (text, buttons, images)
export const fadeInUp = {
  hidden: { 
    opacity: 0, 
    y: 30 
  },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: springConfig 
  },
};

// Use this on buttons and cards for tactile hover/click micro-interactions
export const interactiveItem = {
  rest: { 
    scale: 1, 
    boxShadow: "0 10px 30px -10px rgba(42,75,70,0.15)" 
  },
  hover: { 
    scale: 1.05, 
    boxShadow: "0 20px 40px -10px rgba(42,75,70,0.25)", 
    transition: springConfig 
  },
  tap: { 
    scale: 0.97, 
    boxShadow: "0 5px 15px -10px rgba(42,75,70,0.1)", 
    transition: springConfig 
  },
};