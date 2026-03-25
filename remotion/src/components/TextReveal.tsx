import React, { CSSProperties } from "react";
import { interpolate, useCurrentFrame } from "remotion";

interface TextRevealProps {
  text: string;
  delay?: number;
  staggerFrames?: number;
  mode?: "word" | "char";
  style?: CSSProperties;
}

export const TextReveal: React.FC<TextRevealProps> = ({
  text,
  delay = 0,
  staggerFrames = 3,
  mode = "word",
  style,
}) => {
  const frame = useCurrentFrame();
  const segments = mode === "word" ? text.split(" ") : text.split("");

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: mode === "word" ? 8 : 2, ...style }}>
      {segments.map((segment, index) => {
        const start = delay + index * staggerFrames;
        const opacity = interpolate(frame, [start, start + 12], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const translateY = interpolate(frame, [start, start + 12], [20, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <span
            key={`${segment}-${index}`}
            style={{
              display: "inline-block",
              opacity,
              transform: `translateY(${translateY}px)`,
              whiteSpace: "pre",
            }}
          >
            {segment === " " ? "\u00A0" : mode === "word" ? `${segment} ` : segment}
          </span>
        );
      })}
    </div>
  );
};
