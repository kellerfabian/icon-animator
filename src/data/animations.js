// Whimsical animation presets for react-icons
export const animationPresets = {
  // Basic animations
  bounce: {
    name: 'Bounce',
    category: 'Basic',
    description: 'Playful bouncing motion',
    animate: {
      y: [0, -20, 0],
    },
    transition: {
      duration: 0.6,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
  pulse: {
    name: 'Pulse',
    category: 'Basic',
    description: 'Gentle pulsing effect',
    animate: {
      scale: [1, 1.2, 1],
    },
    transition: {
      duration: 1,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
  spin: {
    name: 'Spin',
    category: 'Basic',
    description: 'Continuous rotation',
    animate: {
      rotate: 360,
    },
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'linear',
    },
  },
  shake: {
    name: 'Shake',
    category: 'Basic',
    description: 'Quick shaking motion',
    animate: {
      x: [0, -10, 10, -10, 10, 0],
    },
    transition: {
      duration: 0.5,
      repeat: Infinity,
      repeatDelay: 1,
    },
  },

  // Whimsical animations
  wobble: {
    name: 'Wobble',
    category: 'Whimsical',
    description: 'Wobbly, jelly-like movement',
    animate: {
      rotate: [0, -15, 15, -10, 10, -5, 5, 0],
    },
    transition: {
      duration: 1,
      repeat: Infinity,
      repeatDelay: 0.5,
    },
  },
  float: {
    name: 'Float',
    category: 'Whimsical',
    description: 'Gentle floating motion',
    animate: {
      y: [0, -10, 0],
      rotate: [0, 3, -3, 0],
    },
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
  heartbeat: {
    name: 'Heartbeat',
    category: 'Whimsical',
    description: 'Double-beat pulse like a heart',
    animate: {
      scale: [1, 1.3, 1, 1.3, 1],
    },
    transition: {
      duration: 1,
      repeat: Infinity,
      repeatDelay: 0.5,
      times: [0, 0.2, 0.4, 0.6, 1],
    },
  },
  swing: {
    name: 'Swing',
    category: 'Whimsical',
    description: 'Pendulum-like swinging',
    animate: {
      rotate: [0, 20, -20, 10, -10, 0],
    },
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },

  // Dramatic animations
  rubberBand: {
    name: 'Rubber Band',
    category: 'Dramatic',
    description: 'Stretchy rubber band effect',
    animate: {
      scaleX: [1, 1.25, 0.75, 1.15, 0.95, 1],
      scaleY: [1, 0.75, 1.25, 0.85, 1.05, 1],
    },
    transition: {
      duration: 1,
      repeat: Infinity,
      repeatDelay: 1,
    },
  },
  jello: {
    name: 'Jello',
    category: 'Dramatic',
    description: 'Wobbly jello effect',
    animate: {
      skewX: [0, -12.5, 6.25, -3.125, 1.5625, 0],
      skewY: [0, -12.5, 6.25, -3.125, 1.5625, 0],
    },
    transition: {
      duration: 1,
      repeat: Infinity,
      repeatDelay: 1,
    },
  },
  flip: {
    name: 'Flip',
    category: 'Dramatic',
    description: '3D flip animation',
    animate: {
      rotateY: [0, 180, 360],
    },
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
  tada: {
    name: 'Tada',
    category: 'Dramatic',
    description: 'Attention-grabbing tada',
    animate: {
      scale: [1, 0.9, 1.1, 1.1, 1.1, 1.1, 1.1, 1.1, 1.1, 1],
      rotate: [0, -3, -3, 3, -3, 3, -3, 3, -3, 0],
    },
    transition: {
      duration: 1,
      repeat: Infinity,
      repeatDelay: 1.5,
    },
  },

  // Nature animations
  twinkle: {
    name: 'Twinkle',
    category: 'Nature',
    description: 'Sparkling star twinkle',
    animate: {
      opacity: [1, 0.3, 1, 0.5, 1],
      scale: [1, 0.9, 1, 0.95, 1],
    },
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
  flutter: {
    name: 'Flutter',
    category: 'Nature',
    description: 'Butterfly-like fluttering',
    animate: {
      y: [0, -8, 0, -5, 0],
      rotate: [0, 5, -5, 3, 0],
      scale: [1, 1.05, 1, 1.02, 1],
    },
    transition: {
      duration: 0.8,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
  sway: {
    name: 'Sway',
    category: 'Nature',
    description: 'Gentle wind-blown sway',
    animate: {
      rotate: [-5, 5, -5],
      x: [-2, 2, -2],
    },
    transition: {
      duration: 2.5,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
  ripple: {
    name: 'Ripple',
    category: 'Nature',
    description: 'Water ripple effect',
    animate: {
      scale: [1, 1.1, 1],
      opacity: [1, 0.7, 1],
    },
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: 'easeOut',
    },
  },

  // Playful animations
  boing: {
    name: 'Boing',
    category: 'Playful',
    description: 'Spring-like bouncing',
    animate: {
      scaleY: [1, 0.6, 1.2, 0.9, 1],
      y: [0, 10, -15, 5, 0],
    },
    transition: {
      duration: 0.8,
      repeat: Infinity,
      repeatDelay: 0.5,
      ease: 'easeOut',
    },
  },
  wiggle: {
    name: 'Wiggle',
    category: 'Playful',
    description: 'Quick playful wiggle',
    animate: {
      rotate: [0, -5, 5, -5, 5, 0],
    },
    transition: {
      duration: 0.3,
      repeat: Infinity,
      repeatDelay: 1,
    },
  },
  pop: {
    name: 'Pop',
    category: 'Playful',
    description: 'Popping in and out',
    animate: {
      scale: [1, 0, 1],
    },
    transition: {
      duration: 0.6,
      repeat: Infinity,
      repeatDelay: 2,
      ease: 'backOut',
    },
  },
  squish: {
    name: 'Squish',
    category: 'Playful',
    description: 'Squishing effect',
    animate: {
      scaleX: [1, 1.3, 0.8, 1],
      scaleY: [1, 0.7, 1.2, 1],
    },
    transition: {
      duration: 0.5,
      repeat: Infinity,
      repeatDelay: 1,
    },
  },

  // Magical animations
  glow: {
    name: 'Glow',
    category: 'Magical',
    description: 'Magical glowing pulse',
    animate: {
      filter: [
        'drop-shadow(0 0 5px currentColor)',
        'drop-shadow(0 0 20px currentColor)',
        'drop-shadow(0 0 5px currentColor)',
      ],
    },
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
  levitate: {
    name: 'Levitate',
    category: 'Magical',
    description: 'Magical levitation',
    animate: {
      y: [0, -15, 0],
      scale: [1, 1.05, 1],
    },
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
  morph: {
    name: 'Morph',
    category: 'Magical',
    description: 'Shape-shifting morph',
    animate: {
      borderRadius: ['0%', '50%', '0%'],
      rotate: [0, 180, 360],
    },
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
  sparkle: {
    name: 'Sparkle',
    category: 'Magical',
    description: 'Sparkling shimmer',
    animate: {
      opacity: [1, 0.5, 1, 0.7, 1],
      rotate: [0, 5, -5, 3, 0],
      scale: [1, 1.1, 0.95, 1.05, 1],
    },
    transition: {
      duration: 1.5,
      repeat: Infinity,
    },
  },
};

export const getAnimationsByCategory = () => {
  const categories = {};
  Object.entries(animationPresets).forEach(([key, animation]) => {
    const category = animation.category;
    if (!categories[category]) {
      categories[category] = [];
    }
    categories[category].push({ key, ...animation });
  });
  return categories;
};

export const easeOptions = [
  { value: 'linear', label: 'Linear' },
  { value: 'easeIn', label: 'Ease In' },
  { value: 'easeOut', label: 'Ease Out' },
  { value: 'easeInOut', label: 'Ease In Out' },
  { value: 'circIn', label: 'Circ In' },
  { value: 'circOut', label: 'Circ Out' },
  { value: 'circInOut', label: 'Circ In Out' },
  { value: 'backIn', label: 'Back In' },
  { value: 'backOut', label: 'Back Out' },
  { value: 'backInOut', label: 'Back In Out' },
  { value: 'anticipate', label: 'Anticipate' },
];
