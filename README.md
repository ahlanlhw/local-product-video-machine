# Local Product Video Machine

Fully self-hosted, zero-cost product video pipeline using **Penpot** for design and **Remotion v4** for animation/rendering.
No AI services, no cloud dependency, and no paid tools required.

## Prerequisites

- Docker Desktop on Windows, or Docker Engine + Docker Compose on Linux/macOS
- Node.js 18+
- npm
- Git

## Clone

```bash
git clone https://github.com/ahlanlhw/local-product-video-machine.git
cd local-product-video-machine
```

## Quick Start

### Windows PowerShell

Make sure Docker Desktop is open and shows `Engine running` before you start Penpot.

```powershell
# 1. Configure Penpot
Copy-Item penpot/.env.example penpot/.env
$secret = [guid]::NewGuid().ToString('N') + [guid]::NewGuid().ToString('N')
(Get-Content penpot/.env) -replace 'CHANGE_ME_PENPOT_SECRET_KEY', $secret | Set-Content penpot/.env

# 2. Start Penpot
Set-Location penpot
docker compose up -d
# Penpot will be available at http://localhost:9001

# 3. Install Remotion
Set-Location ..\remotion
npm install

# 4. Preview in Remotion Studio
npm run dev

# 5. Render videos
npm run render:all
```

### Bash

```bash
# 1. Configure Penpot
cp penpot/.env.example penpot/.env
# Edit penpot/.env and replace CHANGE_ME_PENPOT_SECRET_KEY with a long random string.

# 2. Start Penpot
cd penpot
docker compose up -d
# Penpot will be available at http://localhost:9001

# 3. Install Remotion
cd ../remotion
npm install

# 4. Preview in Remotion Studio
npm run dev

# 5. Render videos
npm run render:all
```

## First Video In Under 30 Minutes

1. Start Penpot and create a new design file.
2. Build 3 to 5 screens for your SaaS flow: hero, dashboard, feature detail, CTA.
3. Export screens and icons as SVG files.
4. Drop them into `remotion/public/assets/screens/` and `remotion/public/assets/icons/`.
5. Open Remotion Studio with `npm run dev` and swap the placeholder asset names in the compositions.
6. Render with `npm run render:all`.

## Workflow

1. **Design (Penpot)**  
   Build product UI frames and components in your local Penpot instance.
2. **Export (SVG/PNG)**  
   Export screens/icons from Penpot and place them in `remotion/public/assets/`.
3. **Animate (Remotion)**  
   Compose scenes in React/TypeScript and apply reusable animation components.
4. **Render (MP4)**  
   Render compositions through Remotion CLI or batch scripts into final MP4 outputs.

## Project Structure

```text
local-product-video-machine/
├─ .github/
│  ├─ agents/
│  │  ├─ asset-pipeline-agent.md
│  │  ├─ docs-agent.md
│  │  ├─ infra-agent.md
│  │  ├─ remotion-agent.md
│  │  └─ render-agent.md
├─ penpot/
│  ├─ .env.example
│  └─ docker-compose.yaml
└─ remotion/
   ├─ package.json
   ├─ remotion.config.ts
   ├─ render-all.ps1
   ├─ render-all.sh
   ├─ tsconfig.json
   ├─ public/
   │  └─ assets/
   │     ├─ icons/
   │     │  └─ .gitkeep
   │     ├─ screens/
   │     │  └─ .gitkeep
   │     └─ sfx/
   │        └─ .gitkeep
   └─ src/
      ├─ index.ts
      ├─ Root.tsx
      ├─ components/
      │  ├─ IconPop.tsx
      │  ├─ ParallaxLayer.tsx
      │  ├─ SfxSync.tsx
      │  ├─ SmoothReveal.tsx
      │  └─ TextReveal.tsx
      ├─ compositions/
      │  ├─ ProductDemoLandscape.tsx
      │  └─ ProductDemoVertical.tsx
      └─ utils/
         └─ animations.ts
```

## Animation Components

| Component | Description |
|---|---|
| `ParallaxLayer` | Applies depth-based vertical parallax motion across frames. |
| `IconPop` | Spring-driven icon scale-in with optional rotation. |
| `TextReveal` | Reveals text progressively by word or character with staggered timing. |
| `SmoothReveal` | Reveals content using directional clip-path animation. |
| `SfxSync` | Syncs sound effects to timeline positions using `Sequence` + `Audio`. |

## Asset Naming Conventions

- **Screens:** `screen-<section>-<variant>.svg`
- **Icons:** `icon-<name>.svg`
- **SFX:** `sfx-<action>.mp3`

Use lowercase kebab-case only.

Suggested starter assets:
- `screen-home-main.svg`
- `screen-dashboard-overview.svg`
- `screen-analytics-detail.svg`
- `icon-search.svg`
- `icon-notification.svg`
- `sfx-pop.mp3`
- `sfx-whoosh.mp3`

## Render Options

Run from `remotion/`.

| Script | What it does |
|---|---|
| `npm run dev` | Opens Remotion Studio for interactive preview. |
| `npm run render:landscape` | Renders `ProductDemoLandscape` to `out/landscape.mp4`. |
| `npm run render:vertical` | Renders `ProductDemoVertical` to `out/vertical.mp4`. |
| `npm run render:all` | Runs landscape then vertical renders sequentially. |
| `npm run render:4k` | Renders landscape at 3840x2160 to `out/landscape-4k.mp4`. |
| `npm run build` | Bundles the Remotion project. |

Shell helpers:
- `remotion/render-all.ps1` (Windows PowerShell)
- `remotion/render-all.sh` (Linux/macOS Bash)

Both scripts render landscape + vertical outputs to `remotion/out/`.

## Customization

- **Add new compositions:** Register new composition components in `remotion/src/Root.tsx` and create scene files in `remotion/src/compositions/`.
- **Modify animations:** Update reusable behaviors in `remotion/src/components/` and shared presets/helpers in `remotion/src/utils/animations.ts`.
- **Change render settings:** Edit script commands in `remotion/package.json` (resolution, output paths, composition IDs) or use direct CLI flags in shell scripts.

## Copilot Agents

These agent definitions are intended for **Copilot CLI fleet mode**:

- `asset-pipeline-agent.md` — Manages Penpot export flow, asset naming conventions, optimization, and `public/assets` structure.
- `docs-agent.md` — Maintains project documentation, setup guides, workflow docs, and onboarding material.
- `infra-agent.md` — Manages Penpot Docker services, networking, volumes, and local infrastructure troubleshooting.
- `remotion-agent.md` — Develops and maintains Remotion compositions, animation components, and project config.
- `render-agent.md` — Handles rendering automation, quality settings, batch output, and post-processing workflows.

## Troubleshooting

- **Penpot not starting**
  - Confirm Docker engine is running.
  - Run `docker compose -f penpot/docker-compose.yaml ps` and inspect container health.
  - Check logs with `docker compose -f penpot/docker-compose.yaml logs <service-name>`.
   - On Windows, if you see `open //./pipe/docker_engine`, Docker Desktop is not running yet. Start Docker Desktop and wait for `Engine running`, then retry `docker compose up -d`.

- **Render fails**
  - Ensure `npm install` completed in `remotion/`.
  - Verify composition IDs used in scripts (`ProductDemoLandscape`, `ProductDemoVertical`).
  - Use `npx remotion compositions` to confirm available IDs.

- **Port conflicts**
  - Update host port mappings in `penpot/docker-compose.yaml` (for example `9001:8080`).
  - Restart services with `docker compose up -d`.

- **Assets not showing**
  - Confirm files are placed under `remotion/public/assets/...`.
  - Verify exact relative paths and filenames.
  - Reference assets through `staticFile("assets/...")`.
