# Flowstate Studio

A lightweight interactive water playground for desktop and mobile. The app uses a canvas-based particle simulation and can be installed as an Android app through Capacitor.

## First run

1. Open the app and choose **Start playing** or **Show me how**.
2. Water begins flowing from the nozzle at the top of the stage.
3. Choose **Draw wall** and drag to make a ramp, barrier or dam. Water should remain visible and flow around/collect against the wall.
4. Use **Container** to make a catcher, **Erase** to break a wall, and **Move stream** to reposition a nozzle.
5. Use **Clear water** to empty the stage while keeping the stream active, or **Reset** to restore the default scene.

## Tools and controls

- Draw wall, Container, Erase, Move stream, Add stream, Push water, Swirl, Splash and Drop ball.
- Presets: Cup, U-bowl, Funnel, Steps, Maze and Dam.
- Adjustable flow, gravity, wall thickness, particle size and water appearance.
- Undo: `Ctrl+Z`; Pause/Resume: `Space`.
- Sound is opt-in and starts only after tapping Sound.

## Run as a website

Open `index.html` in a modern browser. No build step or server is required for the static web version.

## Android APK via GitHub Actions

Every push to `main` runs the workflow **Test and Build Android APK**:

1. Installs Node.js, Java 21 and Android build tools.
2. Runs Playwright tests on desktop Chromium and a mobile Chromium profile.
3. Builds a Capacitor Android debug APK.
4. Uploads `app-debug.apk` as a 30-day Actions artifact and attaches it to a GitHub Release.

To build manually, open the repository's **Actions** tab, select **Test and Build Android APK**, and choose **Run workflow**. Download the APK from the successful run's Artifacts section, or from its GitHub Release. Android may ask you to allow installation from the browser or file manager. This debug APK is for testing; it is not a Play Store-signed production release.

## Local Android build

```bash
npm install
npm run test
npm run android:build
```

The generated APK is at `android/app/build/outputs/apk/debug/app-debug.apk`.

## Technical notes

The water is a particle-based visual simulation, not a physically accurate computational fluid dynamics solver. The optional ambient sound is generated filtered noise, not a recorded water sound.
