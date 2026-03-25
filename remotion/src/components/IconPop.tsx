import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SPRING_SNAPPY } from "../utils/animations";

interface IconPopProps {
  children: React.ReactNode;
  delay?: number;
  rotation?: number;
  springConfig?: {
    fps: number;
    damping: number;
    mass: number;
    stiffness: number;
  };
}

export const IconPop: React.FC<IconPopProps> = ({
  children,
  delay = 0,
  rotation = 0,
  springConfig = SPRING_SNAPPY,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame: frame - delay,
    fps,
    config: {
      damping: springConfig.damping,
      mass: springConfig.mass,
      stiffness: springConfig.stiffness,
    },
  });

  return (
    <div style={{ transform: `scale(${scale}) rotate(${rotation}deg)`, transformOrigin: "center" }}>
      {children}
    </div>
  );
};
