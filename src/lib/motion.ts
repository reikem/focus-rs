import type {Transition} from 'framer-motion';

/**
 * Curvas físicas sobrias inspiradas en el enfoque de micro-interacciones de Emil Kowalski:
 * respuesta inmediata, desaceleración natural y cero rebote artificial.
 */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
export const EASE_OUT_QUART = [0.22, 1, 0.36, 1] as const;

export const SPRING_TACTILE: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 36,
  mass: 0.85,
};

export const SPRING_SOFT: Transition = {
  type: 'spring',
  stiffness: 260,
  damping: 30,
  mass: 1,
};

export const TRANSITION_FAST: Transition = {
  duration: 0.18,
  ease: EASE_OUT_EXPO,
};

export const TRANSITION_EDITORIAL: Transition = {
  duration: 0.55,
  ease: EASE_OUT_EXPO,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.25,
} as const;
