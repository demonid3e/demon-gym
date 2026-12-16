# Gym App

Strong-style gym logging PWA: templates, live workout, history, exercises,
charts/records, measurements, plate calculator for assigned bars/dumbbells,
and the Abs Timer overlay for timed exercises. Data is stored on the device
(localStorage/IndexedDB) and can be exported/imported in Strong CSV format
for merging, plus full JSON backup.

## Deploy
Static site, no build step. Deploy this folder to Netlify (or any static
host), open it on the phone and install as a PWA. Works offline after the
first load.

## Releases
Bump all three together: `APP_VERSION` in index.html, the CACHE name in
sw.js, and this note. Version is shown in Settings inside the app.
Current: v0.5.0
