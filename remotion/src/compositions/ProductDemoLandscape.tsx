import React from "react";
import { Sequence } from "remotion";
import { IconPop } from "../components/IconPop";
import { ParallaxLayer } from "../components/ParallaxLayer";
import { SfxSync } from "../components/SfxSync";
import { SmoothReveal } from "../components/SmoothReveal";
import { TextReveal } from "../components/TextReveal";
import { SPRING_BOUNCY, SPRING_SMOOTH } from "../utils/animations";

const SILENT_AUDIO_DATA_URI = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAIlYAAESsAAACABAAZGF0YQAAAAA=";

export const ProductDemoLandscape: React.FC = () => {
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
        <div style={{ position: "absolute", inset: 0, padding: 90 }}>
          <TextReveal
            text="Product Demo"
            delay={5}
            staggerFrames={4}
            style={{ fontSize: 96, fontWeight: 700, color: "#9be7ff" }}
          />
          <div style={{ marginTop: 40, width: 1100 }}>
            <SmoothReveal direction="left" delay={15} duration={25}>
              <div
                style={{
                  height: 420,
                  borderRadius: 24,
                  background: "linear-gradient(135deg, #1b1b1b 0%, #2f2f46 60%, #4c5cff 100%)",
                  border: "2px solid #404040",
                }}
              />
            </SmoothReveal>
          </div>
        </div>
      </Sequence>

      <Sequence from={60} durationInFrames={120}>
        <div style={{ position: "absolute", inset: 0, padding: "140px 120px" }}>
          <ParallaxLayer depth={0.35} direction="up">
            <div
              style={{
                height: 300,
                borderRadius: 24,
                backgroundColor: "#131313",
                border: "1px solid #2d2d2d",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 48,
                color: "#8be9fd",
              }}
            >
              Interactive Product Walkthrough
            </div>
          </ParallaxLayer>
          <div style={{ display: "flex", gap: 28, marginTop: 42 }}>
            {["⚡", "✨", "🔒"].map((icon, idx) => (
              <IconPop key={icon} delay={8 + idx * 10} rotation={idx % 2 === 0 ? -8 : 8} springConfig={SPRING_BOUNCY}>
                <div
                  style={{
                    width: 120,
                    height: 120,
                    borderRadius: 18,
                    backgroundColor: "#23233a",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 56,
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
        <div style={{ position: "absolute", inset: 0, padding: "120px 120px" }}>
          <TextReveal
            text="Fast setup • Clean UI • Real-time previews"
            mode="word"
            staggerFrames={3}
            style={{ fontSize: 54, fontWeight: 600, maxWidth: 1400 }}
          />
          <div style={{ display: "flex", gap: 24, marginTop: 54 }}>
            {["No-code templates", "Brand controls", "One-click render"].map((label, i) => (
              <SmoothReveal key={label} delay={10 + i * 10} duration={22} direction={i % 2 === 0 ? "bottom" : "top"}>
                <div
                  style={{
                    width: 520,
                    height: 240,
                    borderRadius: 20,
                    backgroundColor: "#191926",
                    border: "1px solid #34345a",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 40,
                    color: "#c9d4ff",
                    textAlign: "center",
                    padding: 20,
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
            justifyContent: "center",
            gap: 30,
            textAlign: "center",
          }}
        >
          <TextReveal
            text="Launch stunning product videos today"
            mode="word"
            staggerFrames={2}
            style={{ fontSize: 72, fontWeight: 700, maxWidth: 1400, justifyContent: "center" }}
          />
          <IconPop delay={20} springConfig={SPRING_SMOOTH}>
            <div
              style={{
                padding: "18px 42px",
                borderRadius: 999,
                backgroundColor: "#4c5cff",
                color: "#ffffff",
                fontSize: 38,
                fontWeight: 700,
              }}
            >
              Get Started
            </div>
          </IconPop>
          <SfxSync src={SILENT_AUDIO_DATA_URI} startFrom={30} volume={0.2} />
        </div>
      </Sequence>
    </div>
  );
};
