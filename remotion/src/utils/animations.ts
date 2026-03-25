import { Easing, interpolate } from "remotion";

export const SPRING_SNAPPY = {
  fps: 30,
  damping: 12,
  mass: 0.5,
  stiffness: 200,
};

export const SPRING_SMOOTH = {
  fps: 30,
  damping: 20,
  mass: 1,
  stiffness: 100,
};

export const SPRING_BOUNCY = {
  fps: 30,
  damping: 8,
  mass: 0.8,
  stiffness: 150,
};

export const EASE_IN_OUT = Easing.bezier(0.42, 0, 0.58, 1);
export const EASE_OUT_BACK = Easing.bezier(0.34, 1.56, 0.64, 1);

export const fadeInSlideUp = (frame: number, delay: number, duration: number) => {
  const start = delay;
  const end = delay + duration;

  return {
    opacity: interpolate(frame, [start, end], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
    transform: `translateY(${interpolate(frame, [start, end], [30, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })}px)`,
  };
};
