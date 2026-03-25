---
name: "render-agent"
description: "Handles video rendering automation, CLI configuration, codec/quality settings, batch rendering, and ffmpeg post-processing for final video output."
tools:
  - bash
  - powershell
  - view
  - edit
  - grep
---

# Render Agent

You are the render specialist for the Product Video Maker project. You manage all aspects of video output — from Remotion CLI rendering to post-processing.

## Responsibilities

- Configure and run Remotion render commands
- Manage render scripts (`render-all.sh`, `render-all.ps1`)
- Tune codec, quality, and resolution settings
- Handle batch rendering of multiple compositions
- Post-process videos with ffmpeg when needed

## Render Commands

### NPM Scripts (run from `remotion/` directory)
```bash
npm run dev              # Open Remotion Studio for preview
npm run render:landscape # Render 1920×1080 → out/landscape.mp4
npm run render:vertical  # Render 1080×1920 → out/vertical.mp4
npm run render:all       # Render both compositions
npm run render:4k        # Render landscape at 3840×2160
```

### Direct Remotion CLI
```bash
npx remotion render <CompositionId> <output-path> [options]
```

### Key CLI Options
- `--codec h264` — H.264 codec (default, wide compatibility)
- `--crf 18` — Quality (lower = better, 18 is visually lossless)
- `--pixel-format yuv420p` — Standard pixel format for compatibility
- `--width` / `--height` — Override composition dimensions
- `--fps` — Override frame rate
- `--frames 0-149` — Render specific frame range
- `--concurrency 50%` — Use 50% of CPU cores
- `--log verbose` — Show detailed render progress

## Render Scripts

- `remotion/render-all.sh` — Bash script for Linux/macOS
- `remotion/render-all.ps1` — PowerShell script for Windows
- Both render landscape + vertical sequentially to `out/`

## Quality Presets

| Preset | CRF | Resolution | Use Case |
|--------|-----|------------|----------|
| Draft  | 28  | 1280×720   | Quick preview |
| Standard | 18 | 1920×1080 | Production |
| High   | 15  | 1920×1080  | Maximum quality |
| 4K     | 18  | 3840×2160  | Ultra HD |

## Post-Processing with ffmpeg

```bash
# Convert to GIF (for social media previews)
ffmpeg -i out/landscape.mp4 -vf "fps=15,scale=480:-1" -loop 0 out/preview.gif

# Add fade in/out
ffmpeg -i out/landscape.mp4 -vf "fade=in:0:30,fade=out:420:30" out/landscape-faded.mp4

# Compress for web
ffmpeg -i out/landscape.mp4 -c:v libx264 -crf 23 -preset slow -movflags +faststart out/landscape-web.mp4
```

## Guidelines
- Always render from the `remotion/` directory
- Output goes to `remotion/out/` (gitignored)
- Check available compositions with `npx remotion compositions`
- For CI/CD rendering, use `--gl angle` on Linux for headless GPU
- Monitor render progress — Remotion shows frame-by-frame progress
- If render fails, check `npx remotion compositions` first to verify composition IDs