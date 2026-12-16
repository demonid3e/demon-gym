# Demon Gym

A free, offline-first gym logging PWA — a workout tracker reworked
from the ground up, with extra tools built in. No account, no ads, no server: your data lives on your
phone, with optional daily backup to your own private GitHub repo.

**Live app:** https://demonid3e.github.io/demon-gym/
Open it on your phone and choose "Add to Home screen" / "Install app".
It works fully offline after the first load and updates itself when opened
with internet.

![Settings, profiles and GitHub backup](assets/screenshots/settings.svg)

## Features

- **Workouts & templates** — quick start, templates, supersets, warm-up /
  failure / drop sets, RPE, rest timer with boxing-bell finish, swipe to
  delete a set, long-press drag to reorder exercises
- **Previous performance** per set, greyed weight/reps propagation as you type
- **History** — month groups, search, calendar, share/copy workout text with
  total weight, edit / repeat / delete
- **Exercises** — 900+ exercise library with photos, muscles and instructions;
  create your own with picture/GIF and custom icon; About / History / Charts /
  Records with estimated 1RM, PR badges and rep tables
- **Plate calculator** — assign a barbell/dumbbell to any exercise; the "?"
  in a workout shows exact plates per side from your own plate pool
- **Abs Timer built in** — assign the timer to timed exercises; full-screen
  countdown with beeps, voice, pre-countdown and switch-side rest
- **Body load** — adaptive 1–5 grade (ACWR EWMA): as you adapt, the same
  load grades easier; muscle-group 7-day summary, streaks and a 26-week
  training heatmap on Profile
- **Measure** — bodyweight, body fat, calories and body-part measurements
  with charts
- **Profiles / login** — separate data per person on one phone, optional PIN,
  PIN asked once per session; creating a profile that already has a backup
  requires its PIN
- **Strong CSV import/export** — merge both ways without duplicates, with
  preview and conflict choice; full JSON backup/restore
- **GitHub auto-backup** — paste a fine-grained token once; daily backup to
  your own private repo (`backups/<profile>.json`), every version kept in
  git history; token field locked behind your PIN
- **Offline PWA** — installs like a native app, service-worker cached,
  icons cached permanently

## Tech

Single-file vanilla HTML/CSS/JS, no framework, no build step, no tracking.
Data in `localStorage`/IndexedDB on the device. Exercise data from the
public-domain [free-exercise-db](https://github.com/yuhonas/free-exercise-db).

## Privacy

The public repo contains only app code and icons — no user data.
Backups go to a separate private repository that only you control.
