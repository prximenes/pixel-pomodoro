# 🍅 Pixel Pomodoro

🇺🇸 **English** | 🇧🇷 [Português](README.pt-BR.md)

A **pixel-art Pomodoro app** built with **vanilla HTML, CSS, and JavaScript** (zero frameworks, zero build step), featuring a **100% copyright-free** procedural lo-fi & ambient radio synthesized live via the Web Audio API, an animated `<canvas>` study scene, a break-time mini-game (**Cat Runner**) with optional local/global leaderboard, and 4 visual themes (including a seasonal Christmas theme 🎄).

🌐 **Live Demo:** [https://study.pedrorafael.dev](https://study.pedrorafael.dev)

---

## Running Locally

```bash
git clone https://github.com/prximenes/pixel-pomodoro.git
cd pixel-pomodoro
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

---

## Global Leaderboard (Optional)

Out of the box, the mini-game leaderboard runs in **LOCAL** mode (`localStorage`) with no backend required.

If you want to enable a shared **GLOBAL** leaderboard across visitors, set `RANKING_API_URL` in `ranking.js` to any REST endpoint of your choice (some free options: **Cloudflare Workers + KV/D1**, **Supabase**, **Firebase Realtime Database/Firestore**, or your own server) implementing this simple JSON contract:

- `GET` → returns `{ "ok": true, "entries": [{ "name": "Player", "score": 120, "date": "YYYY-MM-DD" }] }`
- `POST` → accepts `{ "name": "Player", "score": 120 }` and returns the updated `{ "ok": true, "entries": [...] }`

---

## 1. File Structure

| File | Responsibility |
| :--- | :--- |
| `index.html` | Semantic UI markup: top bar (themes & settings), pixel-art scene, timer panel, compact Top 3 break leaderboard, 5-channel radio + ambient mixer, focus task list, and modals. |
| `styles.css` | Pixel-art styling with retro fonts (`Press Start 2P` and `VT323`), tactile 8-bit buttons, custom sliders, responsive layout, and 4 CSS-variable themes (`data-theme`). |
| `audio.js` | Procedural audio engine (`PixelRadioEngine`) built on the **Web Audio API**: 5 real-time synthesized stations, 3 independent ambient layers, 8-bit alarm/game SFX, and an `AnalyserNode` for the equalizer. |
| `scene.js` | Pixel-art renderer (`PixelSceneRenderer`) for two `<canvas>` elements: the animated study desk / Cat Runner mini-game (`160×90`) and the FFT spectrum equalizer (`128×28`). |
| `ranking.js` | Leaderboard client (`PixelRankingClient`) supporting local (`localStorage`) and optional remote REST API persistence. |
| `app.js` | Main controller: Pomodoro state machine, drift-free countdown, `localStorage` persistence, task checklist, keyboard shortcuts, and coordination between UI, `audio.js`, `scene.js`, and `ranking.js`. |

---

## 2. Architecture & Data Flow

Scripts load with `defer` in the order `audio.js` → `scene.js` → `ranking.js` → `app.js`, each wrapped in an IIFE (`(() => { ... })()`) to avoid polluting the global scope, exposing only `window.PixelRadioEngine`, `window.PIXEL_STATIONS`, `window.PixelSceneRenderer`, and `window.PixelRankingClient`.

```text
index.html (UI + Events)
        │
        ▼
     app.js  ───────────────────────────────► localStorage (config, stats, tasks, theme)
    ├──► PixelRadioEngine (audio.js) ───────► Web Audio API (audio output + FFT)
    ├──► PixelRankingClient (ranking.js) ───► localStorage / optional REST API
    └──► PixelSceneRenderer (scene.js) ◄────┘ getSpectrum(16) for equalizer
```

---

## 3. Timer Engine & State (`app.js`)

### Drift-free countdown (tab switching)
Instead of decrementing `remainingSec--` on every `setInterval` tick (which browsers throttle in background tabs), the timer stores `endTimestamp = Date.now() + remainingSec * 1000` on start and recalculates `(endTimestamp - Date.now()) / 1000` every 250 ms.

### Modes & Cycles
- **Modes:** `focus` (default 25 min), `short` (5 min), and `long` (15 min).
- **Cycles:** completing `focus` increments `completedInCycle`. Once it reaches `config.cyclesBeforeLong` (default `4`), the cycle resets and transitions to `long`; otherwise it transitions to `short`.
- **Tab title:** while running, `document.title` displays the live countdown (e.g., `24:59 • Foco — Pixel Pomodoro`).

### Persistence (`localStorage`)

| Key | Contents |
| :--- | :--- |
| `pixel_pomodoro_cfg_v1` | Durations (`focusMin`, `shortMin`, `longMin`), `cyclesBeforeLong`, `autoStart`, `alarmSound`. |
| `pixel_pomodoro_stats_v1` | `{ date: "YYYY-MM-DD", completedToday: number }` — resets automatically on a new day. |
| `pixel_pomodoro_tasks_v1` | Task array `{ id, text, done }`. |
| `pixel_pomodoro_theme_v2` | Selected theme (`"lofi-night"`, `"cafe-warm"`, `"gameboy"`, or `"christmas"`). |
| `pixel_pomodoro_hi_v1` | Personal high score for the Cat Runner mini-game. |

### Keyboard Shortcuts
Automatically ignored while typing in `<input>` or `<textarea>`:
- `Space` — Start / Pause timer
- `R` — Reset current phase
- `M` — Toggle radio on / off
- `↑` / `W` — Start / Jump in the break mini-game
- `Escape` — Close open modals

---

## 4. Procedural Audio Engine (`audio.js`)

All audio is synthesized locally via the **Web Audio API**, guaranteeing **0% copyright**, offline support, and zero broken external streams.

### Audio Graph
```text
[Station Oscillators / Noise]
        │
        ▼
    musicGain ──► musicFilter (Low-pass) ──┬──────────────────────────► masterGain ──► analyser ──► destination
                                           └──► delayNode ──► delayFilter ──► delayWet ──▲
                                                    ▲               │
                                                    └─ delayFeedback┘

[Ambient Layers: Rain / Vinyl / Brown Noise] ─────────────────────────► masterGain
[8-bit Alarm & Mini-Game SFX] ────────────────────────────────────────► destination (plays even with radio off)
```

### Music Scheduler
Musical stations (`lofi`, `piano`, `chiptune`) use a lookahead scheduler ticking every `45 ms` and scheduling notes `160 ms` ahead on the high-precision `AudioContext` clock (`ctx.currentTime`).

### Available Stations (`PIXEL_STATIONS`)

| ID | Station | Synthesis Approach |
| :--- | :--- | :--- |
| `lofi` | **CH 01 · Lo-Fi Chuva** | 75 BPM with subtle 16th-note swing; jazz chords (`Fmaj7`, `Em7`, `Dm7`, `Cmaj7`) with a warm Rhodes voice (detuned sine + triangle), sine bass, and soft boom-bap drums. |
| `piano` | **CH 02 · Piano Noite** | 62 BPM drumless; sustained sine pads + filtered felt-piano arpeggios (`Am9 → Fmaj7 → Cmaj7 → G`) with ambient tape delay. |
| `chiptune` | **CH 03 · 8-Bit Calmo** | 88 BPM; warm triangle bass + low-passed square arpeggios + cozy retro melody. |
| `nature` | **CH 04 · Fogueira** | Non-musical; low-passed brown noise embers + randomized bandpass fire crackles (`triggerFirePop`). |
| `library` | **CH 05 · Biblioteca** | Non-musical; soft room tone, subtle 1 Hz wooden wall-clock tick, sporadic page turns (`triggerPageTurn`), and light pencil strokes (`triggerPencilWrite`). |

### Independent Ambient Layers
Run in parallel with any station while the radio is on:
- **Rain (`rain`):** white noise through bandpass (1050 Hz) + lowpass (2200 Hz) filters.
- **Vinyl (`vinyl`):** highpass hiss (2800 Hz) + sporadic dust crackles (`triggerCrackle`).
- **Brown Noise (`brown`):** integrated brown noise buffer through a lowpass filter (340 Hz).

---

## 5. Pixel-Art Scene, Mini-Game & Equalizer (`scene.js`)

- **Scene Canvas (`#pixelScene`, `160×90`):** rendered at low resolution with `ctx.imageSmoothingEnabled = false` and scaled via CSS (`image-rendering: pixelated`) for razor-sharp pixels.
- **State Reactivity (`scene.setState(...)`):**
  - `theme`: switches the full pixel palette (`lofi-night`, `cafe-warm`, `gameboy`, `christmas`).
  - `mode`: in Focus mode displays the cozy study desk; during Breaks (`short`/`long`), transforms into **Cat Runner** — an endless runner on the desk with progressive speed, tall book stacks, double obstacles, and flying paper airplanes (click/tap canvas or press `↑`/`W`).
  - `isRunning`: toggles the blinking cursor on the retro monitor.
  - `radioPlaying`: lights up the desk radio LED and floats musical notes.
  - `rainLevel`: animates falling rain outside the window (or snowflakes in Christmas theme).
- **Equalizer (`#eqCanvas`, `128×28`):** reads 16 FFT frequency bands from `AnalyserNode` via `radio.getSpectrum(16)`.

---

## 6. Themes & Pixel-Art Styling (`styles.css`)

4 themes controlled via `<html data-theme="...">`:
- `lofi-night` — indigo/violet night desk with coral and amber accents.
- `cafe-warm` — warm espresso/parchment tones with terracotta and gold accents.
- `gameboy` — classic 4-tone olive green palette (`#0f380f`, `#306230`, `#8bac0f`, `#9bbc0f`).
- `christmas` — pine green, crimson, and gold with falling snow, twinkling fairy lights, a mini Christmas tree, a Santa hat on the cat, and gift box obstacles (auto-selected from Dec 1 to Jan 6).

---

## AI-Assisted Development

Conceived, directed, reviewed, and tested by **Pedro Rafael Ximenes**, with AI-assisted implementation using the **Gemini 4 Neon** model.

---

## License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for details.
