import type { Variants, Transition } from "framer-motion";

export const easeOutExpo: Transition["ease"] = [0.16, 1, 0.3, 1];
export const easeOutQuart: Transition["ease"] = [0.25, 1, 0.5, 1];

/** Spring preset for the custom cursor and other pointer-follow elements. */
export const cursorSpring = { damping: 28, stiffness: 320, mass: 0.4 } as const;

/** Gentle, near-critically-damped spring: settles smoothly with only a hint of overshoot. */
export const paperSpring: Transition = {
  type: "spring",
  stiffness: 140,
  damping: 22,
  mass: 0.9,
};

/** Soft tween used for most scroll reveals. Tweens stay smooth even when the main thread is busy. */
export const smoothReveal: Transition = { duration: 0.85, ease: easeOutExpo };


export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28, rotate: -1.2, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    rotate: 0,
    scale: 1,
    transition: smoothReveal,
  },
};

/** Parent wrapper that staggers its children's fadeUp/reveal animations. */
export const staggerContainer = (stagger = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren: stagger,
      delayChildren,
    },
  },
});


export const tokenReveal: Variants = {
  hidden: { opacity: 0, y: "0.5em", rotate: -1 },
  show: {
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: { duration: 0.9, ease: easeOutExpo },
  },
};


export const scrapbookWord = (index = 0): Variants => {
  const dir = index % 2 === 0 ? -1 : 1;
  return {
    hidden: { opacity: 0, y: 24, rotate: dir * 8, scale: 0.88 },
    show: {
      opacity: 1,
      y: 0,
      rotate: dir * -1.4,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 160,
        damping: 18,
        mass: 0.8,
        delay: index * 0.1,
      },
    },
  };
};

/** Soft scale-in for cards and panels entering on scroll. */
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: easeOutQuart },
  },
};

/** Default viewport config so scroll-reveals trigger once, slightly early. */
export const viewportOnce = { once: true, amount: 0, margin: "0px 0px -40px 0px" } as const;