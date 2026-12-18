# The Gym

A free, offline-first gym logging PWA — a workout tracker reworked
from the ground up, with extra tools built in. No account, no ads, no server: your data lives on your
phone, with optional daily backup to your own private GitHub repo.

**Live app:** https://demonid3e.github.io/demon-gym/
Open it on your phone and choose "Add to Home screen" / "Install app".
It works fully offline after the first load and updates itself when opened
with internet.

![Profile: body load, muscle groups, streaks](assets/screenshots/profile.svg)

![Live workout](assets/screenshots/workout.svg)

![Settings, profiles and GitHub backup](assets/screenshots/settings.svg)


## Installation

### Android (Chrome)

1. Open https://demonid3e.github.io/demon-gym/ in **Chrome**.
2. Tap the **⋮ menu** (top right) → **Install app** (or "Add to Home screen").
3. Confirm **Install**. The Gym appears on your home screen like a normal app.
4. Open it once with internet so it caches everything; after that it works
   fully offline and updates itself when opened online.

### iPhone / iPad (Safari)

1. Open https://demonid3e.github.io/demon-gym/ in **Safari** (must be Safari,
   not Chrome).
2. Tap **Share** (square with arrow) → **Add to Home Screen**.
3. Name it **The Gym** → **Add**.
4. Open it from the home screen once with internet; after that it works
   offline. Notifications need iOS 16.4+ and the installed home-screen app.

> Your data is stored on your phone. Before removing the app, back up in
> Profile → Settings → Backup (Cloud or Local), and Restore after reinstalling.

## Установка

### Android (Chrome)

1. Откройте https://demonid3e.github.io/demon-gym/ в **Chrome**.
2. Нажмите **меню ⋮** (справа сверху) → **Установить приложение**
   (или «Добавить на главный экран»).
3. Подтвердите **Установить**. The Gym появится на главном экране как обычное
   приложение.
4. Откройте его один раз с интернетом, чтобы всё сохранилось; дальше оно
   работает полностью офлайн и обновляется само при открытии с интернетом.

### iPhone / iPad (Safari)

1. Откройте https://demonid3e.github.io/demon-gym/ в **Safari** (именно
   Safari, не Chrome).
2. Нажмите **Поделиться** (квадрат со стрелкой) → **На экран «Домой»**.
3. Назовите **The Gym** → **Добавить**.
4. Откройте с главного экрана один раз с интернетом; дальше работает
   офлайн. Уведомления требуют iOS 16.4+ и установленное приложение.

> Данные хранятся на телефоне. Перед удалением сделайте копию в
> Профиль → Настройки → Резервная копия (облако или локально) и восстановите
> после переустановки.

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

## Backup: local or cloud

In **Settings → Backup** choose:

- **Local only** — no account, no cloud. Data stays on your phone.
  Export a backup file and keep it somewhere safe; import it to restore.
  If the phone is lost without an exported file, the data is gone.
- **Cloud (GitHub)** — daily automatic backup to your own private
  repository, restore on any phone. Setup below.

## Backup & restore with a private GitHub repository

Your data never leaves your phone unless you set this up. Backups go to a
private repository that only you control — never to this public repo.

### One-time setup

1. On GitHub, create a **private** repository, e.g. `gym-app-backups`
   (empty is fine).
2. Create a fine-grained token:
   [github.com/settings/tokens?type=beta](https://github.com/settings/tokens?type=beta)
   → **Generate new token**
   - Token name: `gym-backup`
   - Repository access: **Only select repositories** → your private
     backups repo only
   - Permissions → Repository → **Contents: Read and write**
   - Copy the token (shown once). Never share it or paste it anywhere
     except into the app.
3. In the app: **Settings → GitHub backup**
   - Paste the token, set owner = your GitHub username,
     repo = your private backups repo
   - Turn **Auto-backup** on
   - Tap **Save + Backup now**

### How it works

- Backup uploads `backups/<profile>.json` — one file per profile, so
  family members sharing the app never overwrite each other.
- Auto-backup runs **once a day** (first change of the day), and
  immediately when a PIN is created or changed.
- Every backup is a git commit, so **every version is kept** — restore
  any date from the file's History on GitHub.
- The token field is locked: read-only, cannot be copied, and editing it
  requires your profile PIN.

### Restore (new phone / reinstall)

1. Install the app from the live link above.
2. Settings → GitHub backup → paste the same token, owner and repo.
3. Either tap **Restore**, or **+ Add profile** with your existing
   profile name — the app finds your backup, asks for your PIN, and
   restores everything.

### Security notes

- Use a separate token per person/phone; revoke one without affecting
  others if a phone is lost.
- Set a profile PIN — it locks profile switching and backup settings,
  and creating a profile whose backup already exists requires its PIN.

Body map muscle paths: react-native-body-highlighter by ELABBASSI Hicham, MIT License.
