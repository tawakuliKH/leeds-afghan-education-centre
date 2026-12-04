# Leeds Afghan Education Centre
React + Vite static website. British English. No backend or paid API needed.

## Local installation (Windows)
Install Node.js 22 LTS from https://nodejs.org/. Extract this ZIP, open the folder in VS Code, then run `npm install` and `npm run dev`. Open http://localhost:5173. `npm run build` produces dist; `npm run preview` serves the build. The npm override attempts to use the official Rollup WASM implementation rather than native Rollup. It has not been tested on Windows; do not disable security controls. Vite also uses an esbuild executable which may be subject to local policies.

## Update details
- src/data/centre.js: logo path, contact details, donation text, prayer calculation settings.
- src/data/jamaahTimes.js: confirmed congregation and Friday times only.
- src/data/announcements.js: title, description, optional ISO date, expires, details, category, image, published, link.
- public/images: replace the temporary logo and illustrative SVG artwork with approved assets. Also replace favicon.svg and update social metadata as appropriate.
- Prayer data: AlAdhan calendarByCity, Leeds, UK; Muslim World League method 3, Hanafi school 1, angle-based high-latitude adjustment 3, zero offsets. These are provisional, not an official centre timetable. Confirm local summer Fajr/Isha and all settings before publishing; update the disclosure in src/main.jsx if settings change. No other mosque's congregation times are used. Cache is the last successfully fetched monthly data; without it, errors are shown rather than invented times.

## Deploy to GitHub and Render
Run npm install successfully first and commit the generated package-lock.json. Create a GitHub repository, then run `git init`, `git add .`, `git commit -m "Initial website"`, `git branch -M main`, `git remote add origin YOUR_REPOSITORY_URL`, `git push -u origin main`. Create a Render Static Site from that repository (or use render.yaml). Build command: `npm ci && npm run build` once lockfile exists; supplied blueprint uses npm install because the build environment could not obtain a lockfile. Publish directory: dist. Branch: main. Add a rewrite from /* to /index.html. Add custom domain leedsafghaneducationcentre.co.uk in Render, plus www if requested. In Porkbun DNS, enter the exact apex and www records supplied by Render, removing conflicting records only after checking existing services; preserve email-related records. Verify domains in Render and allow its managed HTTPS certificate to provision. Future pushes to main can trigger automatic deployment.

## Verification status / release checklist
Original logo and reference screenshots were not provided. Original programmatically authored SVG illustrations are included instead of AI-generated WebP images. npm registry DNS was unavailable in the authoring environment; install, build, browser responsiveness, live API requests, Lighthouse, Windows compatibility and deployment were not verified. No package-lock.json was fabricated. Before publication, run npm install/build, check navigation at 320/375/768/1024/1440 widths, test date selection and monthly print, compare prayer calculations against a reliable Leeds timetable including summer, verify the next-day Fajr transition and API error handling, approve content/privacy notice and confirm logo and centre details. Reference sources: https://aladhan.com/prayer-times-api, https://leedsgrandmosque.com/, https://bilalmasjid.org.uk/.
