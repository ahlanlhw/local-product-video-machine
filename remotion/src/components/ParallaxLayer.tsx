import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

interface ParallaxLayerProps {
  children: React.ReactNode;
  depth?: number;
  direction?: "up" | "down";
}

export const ParallaxLayer: React.FC<ParallaxLayerProps> = ({
  children,
  depth = 0.5,
  direction = "up",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const maxOffset = 120 * depth;
  const from = direction === "up" ? maxOffset : -maxOffset;
  const to = direction === "up" ? -maxOffset : maxOffset;

  const translateY = interpolate(frame, [0, durationInFrames], [from, to], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return <div style={{ transform: `translateY(${translateY}px)` }}>{children}</div>;
};
