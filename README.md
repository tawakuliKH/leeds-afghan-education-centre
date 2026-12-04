# Leeds Afghan Education Centre
React + Vite static website. Install Node.js 22, extract the ZIP, open a terminal in the extracted folder, run `npm install`, then `npm run dev`. Open the local URL printed by Vite. `npm run build` produces `dist` for static hosting; `npm run preview` previews the build. Render configuration is included.

## Official prayer times and branding
The supplied December 2026 timetable is transcribed in `src/data/officialTimetable.js` (Leeds local time, 24-hour notation). All prayer displays and the countdown use this single local source. Jama’ah times follow the supplied dates, including weekend Isha and the Fajr change on December 16. The countdown tracks beginning times, not congregation times. Other months show unavailable until their official tables are added; no calculated fallback or annual repetition. Add future monthly rows to the `timetables` object with the same structure. The original timetable is in `public/images/december-2026-timetable.webp`.
The original supplied logo is cropped only to remove surrounding blank space and used in header, footer, social metadata and organization metadata; the favicon uses its emblem. Other illustrative artwork is unchanged.

## Deployment
Use `npm install` then `npm run build`, publish `dist`, and set SPA rewrite `/*` to `/index.html`. Commit the generated lockfile after installing successfully. See render.yaml. Existing contact/donation details and other content were not changed. Verify the browser layout and print output before publication.
