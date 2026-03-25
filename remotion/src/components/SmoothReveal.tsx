import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

interface SmoothRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  direction?: "left" | "right" | "top" | "bottom";
}

const getClipPath = (progress: number, direction: "left" | "right" | "top" | "bottom") => {
  const pct = (1 - progress) * 100;

  if (direction === "left") return `inset(0 ${pct}% 0 0)`;
  if (direction === "right") return `inset(0 0 0 ${pct}%)`;
  if (direction === "top") return `inset(0 0 ${pct}% 0)`;
  return `inset(${pct}% 0 0 0)`;
};

export const SmoothReveal: React.FC<SmoothRevealProps> = ({
  children,
  delay = 0,
  duration = 20,
  direction = "left",
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [delay, delay + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = interpolate(frame, [delay, delay + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return <div style={{ clipPath: getClipPath(progress, direction), opacity }}>{children}</div>;
};
