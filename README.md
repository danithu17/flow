# Flowstate Studio

A lightweight, offline-first interactive water playground. Built as a single HTML canvas app with no package install or external runtime dependency.

## Run locally

Open `index.html` in a modern browser (Chrome, Edge, Firefox, Safari). The first-run welcome screen explains the interaction model. Click **Show me how** for a four-step walkthrough, or use **Guide** in the top bar to replay it.

## Interaction guide

- **Draw wall** — click and drag to draw a solid barrier, ramp, cup or dam.
- **Container** — click and drag to create a rectangular catcher.
- **Erase** — drag over walls or water. Erase a wall to release collected water.
- **Move stream** — choose the tool, then drag a visible nozzle.
- **Add stream** — choose the tool, then click near the upper portion of the canvas.
- **Push water / Swirl** — drag through the particles to disturb the flow.
- **Splash / Drop ball** — click on the scene to add an impulse or bouncing object.
- Use quick builds to drop a Cup, U-bowl, Funnel, Steps, Maze or Dam into the scene.

## Controls

- Water flow, gravity, wall thickness, particle size and water colour style are adjustable.
- Undo: `Ctrl+Z`; Pause/Resume: `Space`.
- Sound is off by default and only starts after the user clicks **Sound** (browser audio policy).

## Deployment

This is a static site. Import the repository into Vercel with the project root set to this folder; no build command is required and the output directory is `.`. If deploying from a Git repository, make sure `index.html` is at the configured root.

## Technical note

The water is a particle-based visual simulation, not a physically accurate CFD solver. The ambient sound toggle currently generates a soft filtered noise bed; it is not a sampled water recording or collision-synchronised sound engine.
"# flow" 
