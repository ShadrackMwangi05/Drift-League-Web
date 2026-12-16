# Stick It Smoke It setup

- **Hero artwork:** The homepage uses a Silvia image with a gentle, pausable zoom. The zoom stays off when reduced motion is enabled. To enable optional video, add a licensed loop at `public/media/silvia-loop.mp4` and set `heroVideo` in `src/league.ts` to `/media/silvia-loop.mp4`.
- **Contact and social links:** Fill in the `contacts` values in `src/league.ts`. Use a plain email address, an international telephone number, and full HTTPS URLs for social profiles. Empty fields remain non-clickable “To be announced” placeholders on every page.
- **Registration:** The current form validates in the browser and shows demo confirmation. It sends and stores nothing.
- **Car references:** Add the gallery entry to `src/league.ts` and its matching chassis key to `src/specs.ts`. Keep the chosen factory trim explicit and use `null` for any undocumented build figures.
- **Engine audio:** Original synthesized demos live in `src/audio/`. They illustrate engine character; they are not recordings of the listed cars. Replace a WAV with your own licensed clip, or add an MP3/WAV and update the chassis `audio` filename in `src/specs.ts`. Missing clips are detected automatically.
- **Deployment:** Configure the host to serve `index.html` for unknown non-asset paths so direct links to the React Router pages work.
