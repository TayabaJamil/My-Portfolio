# Tayaba Jamil — Portfolio & Interactive 3D Avatar Guide

A minimalist luxury portfolio built with React, Vite, Framer Motion, and React Three Fiber (`@react-three/fiber@9`, `@react-three/drei@10`, `three`, `lil-gui`).

## 3D Avatar Guide Architecture

- **Models (`public/models/`)**:
  - `idle.glb` — Skinned Mixamo character (`Armature.001`, `Mesh_0.002`) with `"Breathing"` idle (`9.97s`).
  - `wave.glb` — `"waving"` clip (`0.7s`), played `waveRepeatCount` times (default `3`) on load before crossfading to `Breathing`.
  - `talking.glb` — `"Talk1"` clip (`3.8s`), looped while speaking.
  - Secondary un-animated `RiggedMesh` node is hidden automatically (`visible = false`), and root motion on `mixamorig:Hips` is locked in place.
- **Narration & Lipsync (`src/data/sections.js`, `src/hooks/useAvatarController.js`)**:
  - Edit section narration text in `src/data/sections.js`.
  - Optional high-quality MP3 narration: place `/public/audio/<section>.mp3` (`home.mp3`, `about.mp3`, `experience.mp3`, `projects.mp3`, `skills.mp3`, `certifications.mp3`, `contact.mp3`) and the widget automatically uses Web Audio `AnalyserNode` volume to drive the mouth; otherwise it uses browser `speechSynthesis` word `boundary` events.

## Replacing the 3D Model

1. Export a GLB with Mixamo bone names (`mixamorig:Hips`, `mixamorig:Neck`, `mixamorig:Head`, etc.) and replace `/public/models/idle.glb`, `/public/models/wave.glb`, and `/public/models/talking.glb` (or embed all 3 clips in `idle.glb`).
2. Keep clip names matching keywords `wave`/`waving`, `breathing`/`idle`, and `talk`/`talking`.

## Aligning Eye & Mouth Overlays (`?debug=1`)

1. Open the site with `?debug=1` appended to the URL (e.g., `http://localhost:5173/?debug=1`).
2. Use the `lil-gui` sliders for **Lighting & Tone Mapping**, **Animation** (`waveRepeatCount`), **Skin Patch Color**, **Left Eye Overlay**, **Right Eye Overlay**, and **Mouth Overlay**.
3. Click **Copy values** in the debug panel. It copies the JSON snapshot to your clipboard and logs it to the browser console.
4. Paste the copied `lighting`, `animation`, `skinColor`, and `overlays` values into `DEFAULT_AVATAR_CONFIG` inside `src/data/sections.js`.

## Local Development

```bash
npm install
npm run dev -- --port 5173
```
