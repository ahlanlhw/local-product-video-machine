import React from "react";
import { Sequence } from "remotion";
import { IconPop } from "../components/IconPop";
import { ParallaxLayer } from "../components/ParallaxLayer";
import { SfxSync } from "../components/SfxSync";
import { SmoothReveal } from "../components/SmoothReveal";
import { TextReveal } from "../components/TextReveal";
import { SPRING_BOUNCY, SPRING_SMOOTH } from "../utils/animations";

const SILENT_AUDIO_DATA_URI = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAIlYAAESsAAACABAAZGF0YQAAAAA=";

export const ProductDemoVertical: React.FC = () => {
  return (
    <div
      style={{
        flex: 1,
        width: "100%",
        height: "100%",
        backgroundColor: "#0a0a0a",
        color: "#f5f5f5",
        fontFamily: "Inter, Arial, sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Sequence from={0} durationInFrames={90}>
        <div style={{ position: "absolute", inset: 0, padding: "130px 70px" }}>
          <TextReveal
            text="Product Demo"
            delay={4}
            staggerFrames={4}
            style={{ fontSize: 104, fontWeight: 800, color: "#9be7ff", lineHeight: 1 }}
          />
          <div style={{ marginTop: 40 }}>
            <SmoothReveal direction="top" delay={14} duration={26}>
              <div
                style={{
                  height: 520,
                  borderRadius: 26,
                  background: "linear-gradient(160deg, #1b1b1b 0%, #2d2d4f 60%, #4c5cff 100%)",
                  border: "2px solid #404040",
                }}
              />
            </SmoothReveal>
          </div>
        </div>
      </Sequence>

      <Sequence from={60} durationInFrames={120}>
        <div style={{ position: "absolute", inset: 0, padding: "320px 70px 0" }}>
          <ParallaxLayer depth={0.4} direction="down">
            <div
              style={{
                borderRadius: 24,
                backgroundColor: "#151525",
                border: "1px solid #353564",
                padding: "36px 30px",
                textAlign: "center",
                fontSize: 52,
                color: "#8be9fd",
              }}
            >
              Vertical-first product storytelling
            </div>
          </ParallaxLayer>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 36 }}>
            {["📱", "🎯", "🚀"].map((icon, idx) => (
              <IconPop key={icon} delay={10 + idx * 8} rotation={idx === 1 ? 0 : idx % 2 === 0 ? -7 : 7} springConfig={SPRING_BOUNCY}>
                <div
                  style={{
                    width: 170,
                    height: 170,
                    borderRadius: 24,
                    backgroundColor: "#23233a",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 82,
                  }}
                >
                  {icon}
                </div>
              </IconPop>
            ))}
          </div>
        </div>
      </Sequence>

      <Sequence from={150} durationInFrames={150}>
        <div style={{ position: "absolute", inset: 0, padding: "690px 70px 0" }}>
          <TextReveal
            text="Templates • Motion • Branded"
            mode="word"
            staggerFrames={2}
            style={{ fontSize: 62, fontWeight: 700, lineHeight: 1.1 }}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: 22, marginTop: 26 }}>
            {["Fast onboarding", "Flexible scenes", "Ready to publish"].map((label, i) => (
              <SmoothReveal key={label} delay={8 + i * 8} duration={18} direction={i % 2 === 0 ? "left" : "right"}>
                <div
                  style={{
                    height: 150,
                    borderRadius: 18,
                    backgroundColor: "#1a1a2b",
                    border: "1px solid #34345a",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 44,
                    color: "#c9d4ff",
                  }}
                >
                  {label}
                </div>
              </SmoothReveal>
            ))}
          </div>
        </div>
      </Sequence>

      <Sequence from={270} durationInFrames={180}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-end",
            paddingBottom: 180,
            gap: 30,
            textAlign: "center",
          }}
        >
          <TextReveal
            text="Create. Render. Share."
            mode="word"
            staggerFrames={2}
            style={{ fontSize: 80, fontWeight: 800, justifyContent: "center" }}
          />
          <IconPop delay={18} springConfig={SPRING_SMOOTH}>
            <div
              style={{
                padding: "20px 46px",
                borderRadius: 999,
                backgroundColor: "#4c5cff",
                color: "#ffffff",
                fontSize: 48,
                fontWeight: 700,
              }}
            >
              Start Now
            </div>
          </IconPop>
          <SfxSync src={SILENT_AUDIO_DATA_URI} startFrom={24} volume={0.2} />
        </div>
      </Sequence>
    </div>
  );
};
