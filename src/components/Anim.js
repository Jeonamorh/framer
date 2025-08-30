export const Dropdown = {
  hidden: { y: `-100vh`, opacity: 0 },
  show: {
    y: `0`,
    opacity: 1,
    transition: { type: "spring", stiffness: 80 },
  },
};
export const LeftSide = {
  hidden: { x: `-100vw` },
  show: {
    x: `0vw`,
  },
  hover: {
    scale: 1.1,
    boxShadow: `0px 0px 8px rgb(255, 255, 255)`,
    textShadow: `0px 0px 8px rgb(255, 255, 255)`,
    transition: { yoyo: Infinity, duration: 0.4 },
  },
};
export const RightSide = {
  hidden: { x: `100vw` },
  show: {
    x: `0vw`,
    transition: {
      type: "spring",

      damping: 8,
      mass: 0.4,
      staggerChildren: 0.4,
      when: "beforeChildren",
    },
  },
  exit: {
    x: `-100vw`,
  },
  hover: {
    scale: 1.1,
    boxShadow: `0px 0px 8px rgb(255, 255, 255)`,
    textShadow: `0px 0px 8px rgb(255, 255, 255)`,
  },
};
export const buttonRightSide = {
  hidden: { x: `100vw` },
  show: {
    x: `0vw`,
  },
  hover: {
    scale: 1.1,
    boxShadow: `0px 0px 8px rgb(255, 255, 255)`,
    textShadow: `0px 0px 8px rgb(255, 255, 255)`,
    transition: { yoyo: Infinity, duration: 0.4 },
  },
};
export const FadeIn = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 2 },
  },
  exit: {
    x: `-100vw`,
  },
};

export const Glow = {
  hover: {
    scale: 1.1,
    boxShadow: `0px 0px 8px rgb(255, 255, 255)`,
    textShadow: `0px 0px 8px rgb(255, 255, 255)`,
    transition: { yoyo: Infinity, duration: 0.4 },
  },
};

export const HoverText = {
  hover: {
    scale: 1.3,
    originX: 0,
    color: "grey",
    transition: { type: "spring", stiffness: 500 },
  },
};
export const ShadowAnim = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { when: "beforeChildren" } },
};
export const ModalAnim = {
  hidden: { y: "-100vh" },
  show: { y: "0vh" },
};

export const LoaderAnim = {
  show1: {
    x: [-20, 20],
    y: [0, -30],
    transition: {
      x: { yoyo: Infinity, duration: 0.5 },
      y: { yoyo: Infinity, duration: 0.25, ease: "easeOut" },
    },
  },
  show2: {
    y: [0, -40],
    transition: { yoyo: Infinity, duration: 0.25, ease: "easeOut" },
  },
};
