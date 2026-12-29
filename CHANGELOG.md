# The Gym — Changelog

## v0.26.6
- Muscle colour thresholds reworked: green low (<0.7× typical week), lime normal (0.7–1.1×), yellow +10% (1.1–1.3×), orange +30% (1.3–1.6×), purple +60% (1.6–2.0×), red +100% spike (≥2.0×); applied to bars, body-map glow, legend dots/text and balance spike warnings; Russian labels

## v0.26.5
- Muscle groups legend: small round colour dot before each level (green low, lime normal, yellow +10%, orange +30%, red +60% spike) in the exact bar colours; Russian labels kept

## v0.26.4
- Muscle group detail shows weighted-set maths per exercise and per session: raw sets × muscle weight = weighted sets (primary "4 × 1 = 4 sets", secondary "4 × 0.5 = 2 sets"; mixed weights list each part); % and kg unchanged; Russian decimal commas

## v0.26.3
- Muscle group detail sheet lists every contributing session in the last 7 days under each exercise (date, weighted sets, kg; newest first), exercise total remains in the header; Russian date/set labels; totals unchanged

## v0.26.2
- Rest finished notification vibrates when sound is off; silent only when sound and vibration both off.

## v0.26.1
- Muscle group detail: tap a muscle bar row (Back, Core, etc.) or a body-map zone to open a sheet listing exercises contributing in the last 7 days — weighted sets with primary/secondary label, kg volume, % of group total, last date, sorted descending; running equivalent sets shown as a separate line for Legs/Glutes/Calves; empty group shows "No exercises this week"; Russian strings, button rows with aria-labels, keyboard-accessible body-map zones; aggregation mirrors muscleSummary so rows sum to bar totals

## v0.26.0
- Fix-everything from v0.25.9 code review (no behaviour change beyond the fixes)
- Security: bodyPart/category/settings allowlists in sanitize, escaped select options, CSP meta (object/base none, images self/data/blob only — external images blocked), picture/avatar/icon data URLs preserved up to ~3MB with safe-src check, literal-quote img src fixed, owner/repo regex validation (no path traversal), PIN guards token reveal/copy, export, restore, import and backup-mode change, PIN lockout after 5 failures, stronger PIN hash (60k rounds, legacy verify), Help PIN claim corrected (lock, not encryption)
- Backup: fresh phone/profile with no recorded base can no longer overwrite an existing cloud backup — manual backup offers Restore or explicit overwrite confirm showing remote date, auto-backup blocks; PIN removal confirms; pre-restore local snapshot for cloud/local/JSON restore; older JSON import warns and pauses auto-backup; import 30MB/array caps; muscles sync versioned (stale phone cannot overwrite newer, local edits on non-Demon profile toast they will revert); backup staleness/pending indicator
- Data: Ab Wheel cm kept through tick/finish/update-template/plateau; plate ? and Abs clock use the shown placeholder (prev > template > grey); progression scope=all suggests per set, back-offs advance only when all hit top of range else +1 rep weakest; exercise type change confirms and keeps history (typeSnap), rename migrates dashboard/muscles keys; CSV preserves repeated exercise blocks/order/superset/rest/note, exports distance-only sets, timezone from data, merge dedupe includes distance/RPE; IndexedDB authoritative, save failures surfaced, orphan profiles recovered from IDB, recovery-raw keeps latest (timestamped, capped)
- UI/PWA: drag reorder NaN/null guard, abort on re-render, auto-scroll, pointer capture, Move up/down menu, template 10-set cap toast; overlay re-render preserves Abs Timer iframe and all modal fields; SW only deletes old cache after new index precache verified (failed index precache keeps old SW); expired rest beeps once on reload, done notification respects sound/vibrate, knock de-duplicated, paused rest releases audio, rest=0 stops/honoured; update check no reload loop + live draft preserved; Russian synchronous before paint, version history/What's New protected; a11y icon labels, focus restore, light-theme contrast, rest-bar safe-area, modal keyboard inset, 16px inputs, avatar badge 44px, heatmap tap detail
- Calculations: radar selects by ratio, strict variant matching (band/dumbbell/incline excluded), typeSnap respected, missing overlay = gap not centre spike, month-end cutoff fixed; muscle balance primary split (one set counts once), running equivalent capped 24/week with formula in card; plateau only if last session within 45 days, drop/failure not best, memoised; body load first day neutral + chronic floor; previous placeholder drop set does not occupy normal slot; PR one per kind per workout, bodyweight-gain volume guard, warmup 0kg tickable, plate calc counts capped

## v0.25.9
- Strength radar 12-month overlay: cyan shape repeats the true top-set calculation using sessions up to 12 months ago, alongside lime now and grey 3 months ago; rings scale to the strongest axis across all three shapes x 1.15 headroom (minimum 0.6); legend Now / 3 months ago / 12 months ago (with no-data wording) and collapsed Details rows show the 12-month value per axis; Russian strings

## v0.25.8
- Strength radar rings rescaled to the data: outer ring = max axis value (now or 3 months ago) x 1.15 headroom, minimum scale 0.6; rings at 1/3, 2/3 and full scale labelled to 2dp (e.g. max 1.00 -> 0.38 / 0.77 / 1.15), legend updated (EN/RU); replaces fixed 0.5/1.0/1.5 rings
- Strength radar detail rows collapsed by default: spider chart, legend and short subtitle only; "Details" button (aria-expanded, EN/RU) expands/collapses the per-exercise rows, state not persisted

## v0.25.7
- Strength radar on Profile with true numbers only (no estimated 1RM): Bench / Squat / Row / OHP / Pull-up / Romanian Deadlift (Deadlift fallback) axes, auto-matched by exercise name; value = actual heaviest working top set kg / bodyweight on that date (bwAt; pull-up = bodyweight + added kg), label shows the real set (e.g. Bench 67x6 · 0.83xBW), missing axis = 0 with grey "no data" label; SVG rings 0.5/1.0/1.5xBW, lime = now, grey overlay = same calculation using sessions up to 3 months ago; profile card before Running in the default order (existing saved orders insert it before Running), reorderable, toggle in Settings → Dashboard on by default; Russian strings

## v0.25.6
- Plateau detection: per exercise, last 3 sessions spanning at least 14 days with at least 4 sessions total and no improvement over 1% in the tracked set score (est. 1RM for weighted reps <=12, volume for higher reps/bodyweight incl. added kg, time for timed, distance x reps when recorded); has-top exercises track the top set, no-top exercises the best set, warmups excluded. Amber "Plateau · 3 sessions" badge in the workout exercise header and a Profile plateau card (max 5, reorderable with other profile cards) open an explanation with the last 3 tracked sets and suggestions (add a set, drop 10% rebuild, widen rep range, check sleep/food); toggle in Settings → Dashboard, on by default; Russian strings

## v0.25.5
- Rest timer outside app: stronger silent loop kept through alert, timestamp/media/return finish checks, done notification vibrates full pattern, knock retry on return.

## v0.25.4
- Fix template detailed sets: starting a template shows empty cells with last session per set as grey placeholders (67x6, 62x11, 62x11, 62x11), tick fills the placeholder; template detailed values are only grey fallback when there is no last session and never solid-prefill or override last-session placeholders; Edit sets save fills grey from that set's previous-session value before cascade; progression suggestion tap-fill still overrides back-off placeholders

## v0.25.3
- Edit exercise → Progression gains a "Has top set" tick (stored as progression.hasTop, default on to preserve current behaviour; preserved through duplicate, backup/restore sanitising). Unticked (isolation exercises with no top set): the Apply-to selector is disabled with an explanatory note, the suggestion is based on the first working set instead of the first back-off set, is labelled "All sets", and tap-fill fills every empty working set; stored scope is kept so re-ticking restores top/back-off behaviour. Russian strings

## v0.25.2
- Edit template set editing: ••• menu gains "Edit sets" opening a full sheet like live workout rows — per-set kg (weighted) / +kg (bodyweight, timed), reps, time m:ss (timed) or distance cm (Ab Wheel / cm-unit exercises), tap set number toggles warmup/normal, Add set, ✕ deletes a set (min 1, max 10), rest-seconds field; grey placeholders fill from row above / last session on save, typed invalid (8.5 reps, 1:90 time) rejected with toast; Save writes detailed sets array into the template draft and the row long text lists them (e.g. "60 kg × 8, 60 kg × 6 · rest 2:00"); detailed sets survive Save template, backup/restore sanitising, save-as-template and update-template-from-workout (kept skipped exercises keep theirs); starting a template prefills detailed values (extra blank sets if last session had more working sets, Previous column unchanged); Sets count stepper resizes the detailed array (grow clones last set); Russian strings

## v0.25.1
- Edit template: ••• menu and ☰ drag handle side by side (44px each), no longer overlapping

## v0.25.0
- Edit workout template reworked: compact full-width rows (exercise name one line, long sets/rest/superset/body-part text underneath), +/-/arrow/pencil/X row buttons removed; long-press row or drag ☰ lifts the row (scale/shadow) and other rows make space as it moves, drop settles order in draft, Escape/pointer-cancel restores; ••• menu per row with Edit exercise, Sets count stepper modal and Remove exercise; Remove now confirms "Remove <name> from template? Are you sure?" instead of deleting instantly; Russian strings

## v0.24.9
- Profile card reordering: Settings → Dashboard → Profile card order lists Body load, Muscle groups / body map, Muscle balance, Running, Streaks / heatmap and Dashboard charts with 44px up/down buttons and long-press drag (☰); Reset to default order; order stored per profile in settings.profileOrder (sanitised on restore/import: unknown dropped, missing appended), header fixed at top, hidden-by-toggle cards keep their place

## v0.24.8
- Rest finished pre-vibrations now 1 second each: [1000, 200, 1000, 200, 1000], knock after 3.6s with synced [180, 70, 180]; sound/vibrate settings independent, pending knock cancelled on restart/skip/finish

## v0.24.7
- Rest finished: 3 short pre-vibrations [120, 90, 120, 90, 120], short pause, then clean generated higher knock (900 Hz, two hits) at normal speed (no 1.21× speedup distortion) with vibration synced [180, 70, 180]; sound/vibrate settings independent (sound off = vibrations only, vibrate off = knock immediately); pending knock cancelled if rest restarts/skips or workout finishes during the pause

## v0.24.6
- Muscle balance push/pull bar: lime imbalance-threshold ticks at 40% and 60% (1.5× = 60/40 share) with translucent safe-zone band between them, 1.5× labels under the ticks and a small-print legend (EN/RU); boundary inside the lime zone = balanced, a crossed tick turns red; centre white tick unchanged

## v0.24.5
- Muscle balance: red/blue push-pull visualiser bar (push left red, pull right blue, widths proportional to 28-day primary sets, centre tick = equal, min 12% visual width, grey empty state, aria-label)

## v0.24.4
- Fix ticking a set with grey propagated values: tapping a grey cell then the tick marked it touched-blank on blur, so the tick refused the weight/reps/time shown on screen ("Enter whole reps first"). Empty cell now fills from the grey propagated/previous value in all exercises (weighted, bodyweight, timed, distance); typed invalid values (8.5 reps, abc) are still rejected and never silently replaced

## v0.24.3
- Bodyweight load % per exercise (push-up 64%, dip 90%, pull-up 100%) for volume/load; no est. 1RM for bodyweight or sets over 12 reps

## v0.24.2
- Muscle balance: push/pull counts primary muscles only (weight 1.0; secondary 0.5 excluded) over 28 days and shows the ratio in the summary; warning threshold stays 1.5× (min 12 primary sets), legs summary unchanged incl. running, bars/glow/other warnings still weighted

## v0.24.1
- Muscle balance: push/pull ratio warning and Push/Pull/Legs summary now use the last 28 days (min 12 push+pull sets, legs incl. running equivalent); legs-neglected, spike, neglected-group and core warnings still use 7 days

## v0.24.0
- Full code-review fix release: Abs Timer completion bridge, swipe-delete set fix, cloud backup overwrite guard + deep restore validation/rollback, PR definitions unified + badge revalidation, warmup/blank-set handling, running/muscle baseline fixes, rest persistence/owner, Russian translation performance, modal focus management, Monday prompt chain, SW precache split, notification permission flow

## v0.23.84
- PRs in History/live/share now explain themselves: max weight, max reps, best est. 1RM, max set volume (new PR kind), longest time; old PRs derived from history

## v0.23.83
- Fix running entry dated today not counting in last 7 days

## v0.23.82
- Monday prompts chain in one app open: measurement reminder / weigh-in first, then weekly running check-in (previously only one prompt showed per open, so the running check-in could be missed for the week); update splash OK also leads into the prompts instead of competing with them

## v0.23.81
- Weekly running load: Monday check-in asks total km + average pace (or add/edit/delete manually on the Profile Running card; toggle in Settings → Reminders). Run load is a separate layer added on top of strength — equivalent leg sets per km by pace (easy >6:30/km 0.6, steady 5:45–6:30 0.8, tempo <5:45 1.0, no pace = easy), split Legs 1.0 / Glutes 0.5 / Calves 0.5, shown as a striped segment on the muscle bars with combined % vs 4-week average, body-map glow and muscle-balance legs; body load adds equivSets × 0.15 with a Strength · Running breakdown. Strength calculation and numbers unchanged; deleting the run entry restores strength-only

## v0.23.80
- Per-exercise progression suggestions: choose +kg, +1 rep or double progression per exercise in Edit exercise (step, target reps / rep range, scope — back-off sets only by default so the top set is not suggested); tap the suggestion in a workout to fill empty sets

## v0.23.79
- PR celebration: ticking a set that beats your history (heaviest weight, best est. 1RM, most reps, longest time) shows a banner + chime + vibration and marks the set with a PR badge in live workout and history; toggle in Settings → Dashboard

## v0.23.78
- Muscle balance warnings on Profile: push/pull, legs, spikes, neglected groups, core (toggle in Settings → Dashboard)

## v0.23.77
- Rest finished: notification bar stays (tap to return) until next set/workout end

## v0.23.76
- Template start: set count matches last session if you did more sets

## v0.23.75
- Keyboard stays open when tapping next KG/reps cell (no re-render on cell change); focus restored after renders

## v0.23.74
- Fix quiet noise every 30s during rest (silent loop now near-silent)

## v0.23.73
- Measure graphs: card shown for every toggled measure, hint until 2 entries

## v0.23.72
- Rest finish knocks another 10% faster

## v0.23.71
- Empty workout: option to save as new template on finish

## v0.23.70
- Prevent screen sleep now re-engages after an app update/reload mid-workout and when toggled on in Settings
- Returning to workout from rest timer/mini-bar highlights Workout tab

## v0.23.69
- Tap rest timer countdown to return to workout

## v0.23.68
- Prevent screen sleep on by default (existing installs switched on once)

## v0.23.67
- Rest finish knocks 10% faster, vibration matched

## v0.23.66
- Plate calculator: bar choice auto-saves per exercise and recalculates immediately
- Measurements back up automatically a few seconds after you add or delete one (same cloud/local backup as after a workout)

## v0.23.65
- Fix neon nav icons not showing (missing size CSS)

## v0.23.64
- Neon outline bottom nav icons (Profile, History, Exercises, Measure)

## v0.23.63
- Measurement toggles in Settings, graphs on Measure page, measurement reminder by weekday and frequency
- Info button next to each measure explaining how to measure it correctly

## v0.23.62
- Full code-review fix pass: backup/restore, sync, timers, records, translation performance

## v0.23.61
- Muscles 0 / 0.5 / 1 per exercise

## v0.23.60
- Body part list matches the 10 muscle groups; unticking all muscles now syncs

## v0.23.59
- Same 10 muscle groups in bars, picture and edit

## v0.23.58
- Shared muscles: only Demon writes, others read

## v0.23.57
- Muscles ticks sync between phones via shared file

## v0.23.56
- Arms exercises no longer pre-tick biceps+triceps+forearms, fuzzy glow without blur repaint, Russian muscle names

## v0.23.55
- Softer fuzzier muscle glow

## v0.23.54
- Tick muscles per exercise, sets credit each part

## v0.23.53
- Pixel-aligned muscle glow on original pictures

## v0.23.52
- Reverted to photo body map

## v0.23.51
- Anatomical vector body map, male and female

## v0.23.50
- Glow pulse made cheaper (no blur filter repaint), Russian text for body map settings and Front/Back view labels

## v0.23.49
- Animated body map glow, toggle in Settings

## v0.23.48
- Bench press icon actually replaced (old stored icon cleared)

## v0.23.47
- Bench icon renamed to break cache

## v0.23.46
- Cyberpunk exercise icons for 43 exercises

## v0.23.45
- Woman model zones remapped

## v0.23.44
- Body map glow clears at zero sets, recalculated every profile render

## v0.23.43
- Body map image fix

## v0.23.42
- App opens on Profile screen

## v0.23.41
- Female body model, choose in Settings

## v0.23.40
- Cyberpunk body map artwork with live muscle glow zones

## v0.23.39
- Body map redrawn with anatomy detail, Front/Back labels

## v0.23.38
- Body map: muscle colours on front/back figure

## v0.23.37
- Muscle groups with no sets this week now show as 0 (-100% vs avg) instead of disappearing
- Monday weigh-in prompt is per profile and only snoozes on Skip
- Russian translations for muscle-bar legend and weigh-in prompt

## v0.23.36
- Weigh-in prompt toggle in Settings, on by default

## v0.23.35
- Monday weigh-in prompt, optional in Settings

## v0.23.34
- Bitwarden no longer detects token field

## v0.23.33
- Settings: profiles/backup/help moved to bottom

## v0.23.32
- Muscle bars coloured by weekly sets

## v0.23.31
- App icon corners fixed: truly full bleed, no white corners

## v0.23.30
- New app icon: dumbbell red slash, full bleed

## v0.23.29
- Russian translation covers all screens (history, exercises, measure, menus, backup)
- Exercise names stay English; dates in Russian

## v0.23.28
- Russian Help/setup instructions translated

## v0.23.27
- Russian context translations, profile/dashboard covered

## v0.23.26
- Russian translation covers Settings

## v0.23.25
- Language choice English/Russian, English default

## v0.23.24
- Local snapshot is per profile and restorable in Settings
- Backup wording updated: cloud backup after every workout

## v0.23.23
- Local snapshot backup after workout when Cloud not selected

## v0.23.22
- Cloud backup after every completed workout, offline retry queue

## v0.23.21
- App name is The Gym

## v0.23.20
- Wider time input column

## v0.23.19
- Rest notification shows current exercise and set

## v0.23.18
- Update Template suggestion toggle off by default

## v0.23.17
- Media notification: longer inaudible loop Chrome accepts

## v0.23.16
- Check for updates compares live version, reloads when newer

## v0.23.15
- Rest timer background media notification with current exercise

## v0.23.14
- Tick sound generator in main scope

## v0.23.13
- Warm confirmation sound when a set is ticked

## v0.23.12
- Knock sound preloaded, less lag

## v0.23.11
- Responsive scaling for narrower phones

## v0.23.10
- Backup sha via directory listing (files over 1 MB), GitHub error detail shown

## v0.23.9
- Fix backup: currentProfileId is a variable, not a function

## v0.23.8
- Backup button immediate feedback and error reporting

## v0.23.7
- Backup always shows status — no more silent blank

## v0.23.6
- Version history collapsed, earlier versions backfilled

## v0.23.5
- Check for updates registers service worker if missing

## v0.23.4
- Version history in Settings and CHANGELOG.md in repo

## v0.23.3
- Rate-limit countdown uses largest estimate 15:00

## v0.23.2
- Red rate-limit countdown banner

## v0.23.1
- Check for updates button in Settings

## v0.23.0
- Cache-first loading, update check max once per hour

## v0.22.8
- Offline fallback on server error / rate limit

## v0.22.7
- Bench press icon precedence fixed

## v0.22.6
- Bench press icon precedence fixed

## v0.22.5
- Exercise repo icon takes precedence over stored picture

## v0.22.4
- Knocks as WAV, no MP3 stutter

## v0.22.3
- Vibration synced to knocks: brr brr

## v0.22.2
- Two knocks louder, clean second knock

## v0.22.1
- Rest timer ends with two knocks

## v0.22.0
- Historical bodyweight: past workouts keep weight from their date

## v0.21.11
- PIN lock label fixed after hashing

## v0.21.10
- Workouts this week counts Monday morning, excludes future

## v0.21.9
- Duplicate exercise names blocked, CSV duplicate rows deduped

## v0.21.8
- Auto-backup toggle saved immediately

## v0.21.7
- Exercise search infinite scroll fixed

## v0.21.6
- PINs stored hashed, old PIN required to change, no prefill

## v0.21.5
- Records exclude warmup sets

## v0.21.4
- Records/charts exclude warmups, duplicate exercise blocks merged

## v0.21.3
- Editing old workout keeps original duration, no template prompt

## v0.21.2
- Light theme readable

## v0.21.1
- Android Back goes back a screen / closes dialog

## v0.21.0
- Code review fixes: backup/data safety, service worker, recovery, body load, manifest

## v0.20.2
- Fixed splash/recovery dialog error
- UI errors can no longer be mistaken for corrupt data

## v0.20.1
- Help section in Settings: profile, token, import, backup steps

## v0.20.0
- Data safety fix: updates can never overwrite saved data
- Recovery screen if saved data cannot be read
- Newest copy wins between device stores

## v0.19.4
- Update splash now shows on app loading

## v0.19.3
- Centre + opens Workout menu instead of starting a workout

## v0.19.2
- Fixed remaining bugged arrows (collapse, calendar, reorder)

## v0.19.1
- Update splash screen showing version and changes

## v0.19.0
- Update splash screen showing version and changes

## v0.18.3
- Bold SVG back arrows on every screen

## v0.18.2
- Bolder back arrows

## v0.18.1
- New profile header card
- Tap ✎ on avatar to set profile picture or GIF

## v0.18.0
- Backup choice: Local only or Cloud (GitHub)

## v0.17.2
- Token field locked, unlock with PIN

## v0.17.1
- PIN create/change forces immediate backup

## v0.17.0
- Profile guard: existing backup needs its PIN

## v0.16.0
- Moved to GitHub Pages, history stripped from public build

## v0.15.0
- GitHub cloud backup, daily auto-backup, Restore

## v0.14.0
- Local profiles / login

## v0.13.0
- Repo-hosted exercise icons, permanent icon cache

## v0.10.0
- Body load, muscle-group summary, streaks and heatmap

## v0.8.0
- Fit Club style, offline PWA

## v0.6.0
- 887-exercise library merged, plate calculator, Abs Timer overlay

## v0.4.0
- Live workout, rest timer, greyed propagation, finish/share

## v0.1.0
- First build: templates, history, exercises, measure, Strong CSV import/export

