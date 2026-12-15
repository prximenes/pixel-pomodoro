(() => {
  "use strict";

  const HI_STORAGE_KEY = "pixel_pomodoro_hi_v1";

  // Crisp 3x5 pixel bitmap font for mini-game HUD
  const PIXEL_FONT = {
    "0": ["111", "101", "101", "101", "111"],
    "1": ["010", "110", "010", "010", "111"],
    "2": ["111", "001", "111", "100", "111"],
    "3": ["111", "001", "111", "001", "111"],
    "4": ["101", "101", "111", "001", "001"],
    "5": ["111", "100", "111", "001", "111"],
    "6": ["111", "100", "111", "101", "111"],
    "7": ["111", "001", "010", "010", "010"],
    "8": ["111", "101", "111", "101", "111"],
    "9": ["111", "101", "111", "001", "111"],
    A: ["010", "101", "111", "101", "101"],
    B: ["110", "101", "110", "101", "110"],
    C: ["111", "100", "100", "100", "111"],
    D: ["110", "101", "101", "101", "110"],
    E: ["111", "100", "110", "100", "111"],
    F: ["111", "100", "110", "100", "100"],
    G: ["111", "100", "101", "101", "111"],
    H: ["101", "101", "111", "101", "101"],
    I: ["111", "010", "010", "010", "111"],
    J: ["001", "001", "001", "101", "111"],
    K: ["101", "101", "110", "101", "101"],
    L: ["100", "100", "100", "100", "111"],
    M: ["101", "111", "111", "101", "101"],
    N: ["111", "101", "101", "101", "101"],
    O: ["111", "101", "101", "101", "111"],
    P: ["111", "101", "111", "100", "100"],
    Q: ["111", "101", "101", "111", "001"],
    R: ["110", "101", "110", "101", "101"],
    S: ["111", "100", "111", "001", "111"],
    T: ["111", "010", "010", "010", "010"],
    U: ["101", "101", "101", "101", "111"],
    V: ["101", "101", "101", "101", "010"],
    W: ["101", "101", "111", "111", "101"],
    X: ["101", "101", "010", "101", "101"],
    Y: ["101", "101", "010", "010", "010"],
    Z: ["111", "001", "010", "100", "111"],
    "!": ["010", "010", "010", "000", "010"],
    ":": ["000", "010", "000", "010", "000"],
    "/": ["001", "001", "010", "100", "100"],
    "^": ["010", "101", "010", "010", "010"],
    " ": ["000", "000", "000", "000", "000"],
  };

  const PALETTES = {
    "lofi-night": {
      wall: "#252040",
      wallShade: "#1c1833",
      desk: "#4e332e",
      deskTop: "#6b473e",
      deskEdge: "#35211e",
      skyFocus: "#111029",
      skyBreak: "#2a1e47",
      moon: "#fef08a",
      star: "#e9d5ff",
      city: "#1b1838",
      cityLit: "#facc15",
      windowFrame: "#3b3461",
      rain: "#7dd3fc",
      lamp: "#f59e0b",
      lampGlow: "rgba(250, 204, 21, 0.14)",
      monitor: "#312c52",
      screen: "#152538",
      screenText: "#4ade80",
      mug: "#f87171",
      steam: "#e2e8f0",
      cat: "#f4a261",
      catDark: "#d97736",
      catEye: "#111029",
      radio: "#6366f1",
      note: "#facc15",
      eqBar: "#4ade80",
      eqPeak: "#facc15",
      eqBg: "#121022",
      hudBg: "rgba(18, 16, 34, 0.78)",
      hudText: "#f3efff",
      hudAccent: "#facc15",
    },
    "cafe-warm": {
      wall: "#473228",
      wallShade: "#38261e",
      desk: "#5c3a28",
      deskTop: "#7d5039",
      deskEdge: "#3b2418",
      skyFocus: "#241926",
      skyBreak: "#542e32",
      moon: "#fde68a",
      star: "#fef3c7",
      city: "#2b1d24",
      cityLit: "#fbbf24",
      windowFrame: "#6b4737",
      rain: "#bae6fd",
      lamp: "#e9c46a",
      lampGlow: "rgba(233, 196, 106, 0.16)",
      monitor: "#3b2c26",
      screen: "#1f2421",
      screenText: "#e9c46a",
      mug: "#e76f51",
      steam: "#fdf3e7",
      cat: "#f4d5b1",
      catDark: "#cfa072",
      catEye: "#1b100c",
      radio: "#2a9d8f",
      note: "#e9c46a",
      eqBar: "#e9c46a",
      eqPeak: "#e76f51",
      eqBg: "#231611",
      hudBg: "rgba(35, 22, 17, 0.8)",
      hudText: "#fdf3e7",
      hudAccent: "#e9c46a",
    },
    gameboy: {
      wall: "#8bac0f",
      wallShade: "#306230",
      desk: "#306230",
      deskTop: "#8bac0f",
      deskEdge: "#0f380f",
      skyFocus: "#0f380f",
      skyBreak: "#306230",
      moon: "#9bbc0f",
      star: "#9bbc0f",
      city: "#306230",
      cityLit: "#9bbc0f",
      windowFrame: "#0f380f",
      rain: "#9bbc0f",
      lamp: "#9bbc0f",
      lampGlow: "rgba(155, 188, 15, 0.15)",
      monitor: "#0f380f",
      screen: "#306230",
      screenText: "#9bbc0f",
      mug: "#9bbc0f",
      steam: "#9bbc0f",
      cat: "#9bbc0f",
      catDark: "#306230",
      catEye: "#0f380f",
      radio: "#0f380f",
      note: "#9bbc0f",
      eqBar: "#8bac0f",
      eqPeak: "#9bbc0f",
      eqBg: "#0f380f",
      hudBg: "rgba(15, 56, 15, 0.85)",
      hudText: "#9bbc0f",
      hudAccent: "#9bbc0f",
    },
    christmas: {
      wall: "#183628",
      wallShade: "#10261c",
      desk: "#542d22",
      deskTop: "#733e2f",
      deskEdge: "#381c14",
      skyFocus: "#0b1a2e",
      skyBreak: "#1b2847",
      moon: "#fef08a",
      star: "#ffffff",
      city: "#10233a",
      cityLit: "#fbbf24",
      windowFrame: "#6b2222",
      rain: "#ffffff",
      lamp: "#fbbf24",
      lampGlow: "rgba(251, 191, 36, 0.16)",
      monitor: "#2b1d1c",
      screen: "#0f2419",
      screenText: "#4ade80",
      mug: "#dc2626",
      steam: "#f8fafc",
      cat: "#f4a261",
      catDark: "#d97736",
      catEye: "#0b1a2e",
      radio: "#b91c1c",
      note: "#fbbf24",
      eqBar: "#22c55e",
      eqPeak: "#ef4444",
      eqBg: "#0a1812",
      hudBg: "rgba(10, 24, 18, 0.82)",
      hudText: "#f8fafc",
      hudAccent: "#fbbf24",
    },
  };

  class PixelSceneRenderer {
    constructor(sceneCanvas, eqCanvas, sfxCallbacks = {}) {
      this.canvas = sceneCanvas;
      this.ctx = sceneCanvas.getContext("2d");
      this.ctx.imageSmoothingEnabled = false;

      this.eqCanvas = eqCanvas;
      this.eqCtx = eqCanvas.getContext("2d");
      this.eqCtx.imageSmoothingEnabled = false;

      this.sfx = sfxCallbacks;

      this.state = {
        theme: "christmas",
        mode: "focus",
        lang: "pt",
        station: "lofi",
        isRunning: false,
        radioPlaying: false,
        rainLevel: 0,
      };

      this.frame = 0;
      this.lastTick = 0;
      this.lastRaf = 0;

      this.rainDrops = Array.from({ length: 18 }, () => ({
        x: 14 + Math.floor(Math.random() * 68),
        y: 8 + Math.floor(Math.random() * 44),
        speed: 1 + (Math.random() > 0.5 ? 1 : 0),
      }));

      this.snowFlakes = Array.from({ length: 22 }, () => ({
        x: 14 + Math.random() * 68,
        y: 9 + Math.random() * 42,
        speed: 0.16 + Math.random() * 0.18,
        drift: Math.random() * Math.PI * 2,
      }));

      this.stars = [
        [18, 12], [27, 17], [36, 11], [48, 15], [58, 10],
        [72, 14], [24, 24], [43, 22], [65, 21], [77, 18],
      ];

      this.notes = [
        { x: 22, y: 54, life: 0 },
        { x: 28, y: 48, life: 12 },
      ];

      // Break mini-game (Cat Runner on the desk)
      let savedHi = 0;
      try {
        savedHi = Number(localStorage.getItem(HI_STORAGE_KEY)) || 0;
      } catch (_) {}

      this.game = {
        status: "idle", // idle | playing | gameover
        groundY: 64,
        catX: 24,
        catY: 64,
        catVy: 0,
        onGround: true,
        speed: 64,
        elapsed: 0,
        distance: 0,
        score: 0,
        hiScore: savedHi,
        scrollX: 0,
        spawnTimer: 1.2,
        obstacles: [],
      };

      // Full-cycle celebration confetti particles
      this.celebrationTimer = 0;
      this.confetti = [];
    }

    triggerCelebration() {
      this.celebrationTimer = 4.6;
      const colors = ["#ef4444", "#facc15", "#4ade80", "#38bdf8", "#f472b6", "#f8fafc"];
      this.confetti = Array.from({ length: 48 }, () => {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
        const speed = 42 + Math.random() * 88;
        return {
          x: 70 + Math.random() * 20,
          y: 52 + Math.random() * 10,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 20,
          size: Math.random() < 0.5 ? 2 : 1,
          color: colors[Math.floor(Math.random() * colors.length)],
        };
      });
    }

    setState(partial) {
      const prevMode = this.state.mode;
      Object.assign(this.state, partial);
      if (prevMode !== this.state.mode && this.state.mode === "focus") {
        this.resetGame();
      }
    }

    isBreakMode() {
      return this.state.mode !== "focus";
    }

    isGameActive() {
      return this.isBreakMode() && this.game.status === "playing";
    }

    resetGame() {
      this.game.status = "idle";
      this.game.catY = this.game.groundY;
      this.game.catVy = 0;
      this.game.onGround = true;
      this.game.speed = 64;
      this.game.elapsed = 0;
      this.game.distance = 0;
      this.game.score = 0;
      this.game.scrollX = 0;
      this.game.spawnTimer = 1.1;
      this.game.obstacles = [];
    }

    jumpOrStartGame() {
      if (!this.isBreakMode()) return false;

      if (this.game.status === "idle" || this.game.status === "gameover") {
        this.resetGame();
        this.game.status = "playing";
        this.game.catVy = -192;
        this.game.onGround = false;
        if (this.sfx.onJump) this.sfx.onJump();
        return true;
      }

      if (this.game.status === "playing" && this.game.onGround) {
        this.game.catVy = -192;
        this.game.onGround = false;
        if (this.sfx.onJump) this.sfx.onJump();
        return true;
      }

      return false;
    }

    start(getSpectrumFn) {
      this.getSpectrumFn = getSpectrumFn;
      const loop = (ts) => {
        const dt = this.lastRaf ? Math.min(0.05, (ts - this.lastRaf) / 1000) : 0.016;
        this.lastRaf = ts;

        if (ts - this.lastTick >= 110) {
          this.lastTick = ts;
          this.frame++;
        }

        if (this.isBreakMode()) {
          this.updateGame(dt);
          this.drawBreakGame();
        } else {
          this.drawFocusScene();
        }

        if (this.celebrationTimer > 0) {
          this.updateAndDrawCelebration(dt);
        }

        this.drawEqualizer();
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }

    px(x, y, w, h, color) {
      this.ctx.fillStyle = color;
      this.ctx.fillRect(Math.floor(x), Math.floor(y), Math.floor(w), Math.floor(h));
    }

    drawText(text, x, y, color) {
      const str = String(text).toUpperCase();
      let cx = Math.floor(x);
      const cy = Math.floor(y);
      this.ctx.fillStyle = color;
      for (let i = 0; i < str.length; i++) {
        const glyph = PIXEL_FONT[str[i]] || PIXEL_FONT[" "];
        for (let row = 0; row < 5; row++) {
          for (let col = 0; col < 3; col++) {
            if (glyph[row][col] === "1") {
              this.ctx.fillRect(cx + col, cy + row, 1, 1);
            }
          }
        }
        cx += 4;
      }
    }

    measureText(text) {
      return Math.max(0, String(text).length * 4 - 1);
    }

    // Shared Room Backdrop (Wall, Shelf, Window, Stars, Moon, City, Rain)
    drawRoomBackdrop(p, isBreak) {
      const f = this.frame;

      this.px(0, 0, 160, 90, p.wall);
      this.px(0, 56, 160, 10, p.wallShade);

      // Bookshelf on right wall (compact to leave clean space for mini AC)
      this.px(94, 10, 38, 22, p.windowFrame);
      this.px(96, 12, 34, 18, p.wallShade);
      this.px(98, 18, 4, 12, p.mug);
      this.px(103, 20, 4, 10, p.lamp);
      this.px(108, 17, 4, 13, p.radio);
      this.px(113, 21, 4, 9, p.cat);
      this.px(120, 24, 6, 6, p.mug);
      this.px(121, 20, 4, 4, p.screenText);
      this.px(119, 22, 2, 2, p.screenText);
      this.px(126, 21, 2, 3, p.screenText);

      // Mini Pixel Air Conditioner on upper right wall
      this.drawWallAc(p);

      // Window frame
      this.px(10, 6, 78, 50, p.windowFrame);
      this.px(13, 9, 72, 44, isBreak ? p.skyBreak : p.skyFocus);

      // Stars
      this.stars.forEach(([sx, sy], i) => {
        if ((f + i * 3) % 7 !== 0) {
          this.px(sx, sy, 1, 1, p.star);
        }
      });

      // Crescent moon
      this.px(66, 12, 8, 8, p.moon);
      this.px(69, 12, 6, 6, isBreak ? p.skyBreak : p.skyFocus);

      // Distant city silhouette
      const buildings = [
        [13, 38, 10, 15],
        [23, 33, 12, 20],
        [35, 41, 9, 12],
        [44, 35, 13, 18],
        [57, 39, 11, 14],
        [68, 32, 17, 21],
      ];
      buildings.forEach(([bx, by, bw, bh]) => {
        this.px(bx, by, bw, bh, p.city);
      });

      // Lit city windows
      const litWin = [
        [16, 41], [20, 45], [26, 36], [30, 40], [26, 44],
        [47, 38], [52, 42], [60, 43], [71, 36], [76, 39], [80, 44],
      ];
      litWin.forEach(([wx, wy], i) => {
        if ((i + Math.floor(f / 20)) % 4 !== 0) {
          this.px(wx, wy, 2, 2, p.cityLit);
        }
      });

      // Rain (when Lo-Fi Chuva is playing OR Rain slider > 0) or Christmas Snow inside window
      const isLofiRain = this.state.radioPlaying && this.state.station === "lofi";
      const effectiveRain = isLofiRain ? Math.max(0.65, this.state.rainLevel) : this.state.rainLevel;

      if (effectiveRain > 0.04) {
        const count = Math.max(5, Math.floor(this.rainDrops.length * effectiveRain));
        for (let i = 0; i < count; i++) {
          const d = this.rainDrops[i];
          d.y += d.speed * 0.55;
          d.x -= 0.28;
          if (d.y > 51 || d.x < 13) {
            d.y = 9 + Math.floor(Math.random() * 8);
            d.x = 16 + Math.floor(Math.random() * 68);
          }
          this.px(d.x, d.y, 1, 3, this.state.theme === "gameboy" ? p.rain : "#7dd3fc");
        }
      } else if (this.state.theme === "christmas") {
        this.snowFlakes.forEach((s) => {
          s.y += s.speed;
          s.x += Math.sin(f * 0.25 + s.drift) * 0.12;
          if (s.y > 51) {
            s.y = 9;
            s.x = 14 + Math.random() * 68;
          }
          if (s.x < 13) s.x = 83;
          if (s.x > 83) s.x = 14;
          this.px(s.x, s.y, 1, 1, "#ffffff");
        });
      }

      // Window crossbars
      this.px(48, 9, 2, 44, p.windowFrame);
      this.px(13, 30, 72, 2, p.windowFrame);

      // Wall Calendar showing today's real date (month + day)
      this.drawWallCalendar(p);

      // Christmas festive lights & mini tree on shelf
      if (this.state.theme === "christmas") {
        const lightColors = ["#ef4444", "#fbbf24", "#4ade80", "#38bdf8"];
        // String of twinkling fairy lights across the top
        this.px(0, 3, 160, 1, "#0b1a12");
        for (let lx = 4; lx < 158; lx += 8) {
          const idx = (Math.floor(lx / 8) + Math.floor(f / 4)) % lightColors.length;
          const drop = (Math.floor(lx / 8) % 2 === 0) ? 4 : 5;
          this.px(lx, drop, 2, 2, lightColors[idx]);
        }

        // Mini pixel Christmas tree on far left side of desk (clear of desk lamp on the right)
        const tx = 1;
        const ty = 44;
        this.px(tx + 4, ty + 16, 3, 4, "#78350f"); // trunk
        this.px(tx, ty + 12, 11, 4, "#15803d");
        this.px(tx + 1, ty + 8, 9, 4, "#16a34a");
        this.px(tx + 2, ty + 4, 7, 4, "#15803d");
        this.px(tx + 4, ty + 1, 3, 3, "#22c55e");
        // Gold star on top
        this.px(tx + 5, ty - 1, 1, 2, "#fbbf24");
        this.px(tx + 4, ty, 3, 1, "#fbbf24");
        // Twinkling ornaments
        this.px(tx + 3, ty + 6, 1, 1, f % 6 < 3 ? "#ef4444" : "#fbbf24");
        this.px(tx + 7, ty + 9, 1, 1, f % 6 < 3 ? "#fbbf24" : "#38bdf8");
        this.px(tx + 2, ty + 13, 1, 1, f % 6 < 3 ? "#38bdf8" : "#ef4444");
        this.px(tx + 8, ty + 13, 1, 1, f % 6 < 3 ? "#ef4444" : "#fbbf24");
      }
    }

    drawWallAc(p) {
      const f = this.frame;
      const isAcOn = this.state.radioPlaying && this.state.station === "ac";
      const isGb = this.state.theme === "gameboy";
      const x = 136;
      const y = 13;

      // Shadow + window-AC body
      this.px(x + 1, y + 1, 20, 11, p.wallShade);
      this.px(x, y, 20, 11, isGb ? "#9bbc0f" : "#cbd5e1");
      this.px(x, y + 10, 20, 1, isGb ? "#306230" : "#94a3b8");

      // Vent slats (left)
      const slatCol = isGb ? "#0f380f" : "#334155";
      this.px(x + 2, y + 2, 11, 1, slatCol);
      this.px(x + 2, y + 4, 11, 1, slatCol);
      this.px(x + 2, y + 6, 11, 1, slatCol);
      this.px(x + 2, y + 8, 11, 1, slatCol);

      // Control panel & power LED (right)
      this.px(x + 14, y + 2, 4, 7, isGb ? "#8bac0f" : "#94a3b8");
      const ledCol = isAcOn
        ? (isGb ? "#0f380f" : "#22c55e")
        : (isGb ? "#306230" : "#475569");
      this.px(x + 15, y + 3, 2, 1, ledCol);
      this.px(x + 15, y + 6, 2, 2, slatCol);

      // Animated cool breeze puffs when AC channel is playing
      if (isAcOn) {
        const breezeCol = isGb ? "#9bbc0f" : "#7dd3fc";
        const shift = f % 6;
        this.px(x + 3, y + 12 + (shift % 3), 3, 1, breezeCol);
        this.px(x + 7, y + 14 + ((shift + 2) % 3), 3, 1, breezeCol);
        this.px(x + 11, y + 12 + ((shift + 4) % 3), 3, 1, breezeCol);
      }
    }

    drawWallCalendar(p) {
      const now = new Date();
      const monthsPt = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"];
      const monthsEn = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
      const monthStr = (this.state.lang === "en" ? monthsEn : monthsPt)[now.getMonth()];
      const dayStr = String(now.getDate()).padStart(2, "0");

      const cx = 106;
      const cy = 34;
      const isGb = this.state.theme === "gameboy";
      const headerCol = isGb ? "#0f380f" : "#dc2626";
      const paperCol = isGb ? "#9bbc0f" : "#f8fafc";
      const inkCol = isGb ? "#0f380f" : "#1e1b38";
      const headerTxt = isGb ? "#9bbc0f" : "#ffffff";

      // Drop shadow
      this.px(cx + 1, cy + 1, 17, 16, p.wallShade);
      // Red/dark header
      this.px(cx, cy, 17, 7, headerCol);
      // Paper body
      this.px(cx, cy + 7, 17, 9, paperCol);
      // Tiny binder pins
      this.px(cx + 3, cy - 1, 2, 2, p.windowFrame);
      this.px(cx + 12, cy - 1, 2, 2, p.windowFrame);

      // Month label in header & day number on paper
      this.drawText(monthStr, cx + 3, cy + 1, headerTxt);
      this.drawText(dayStr, cx + 5, cy + 9, inkCol);
    }

    drawDeskClock(p) {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      const showColon = now.getSeconds() % 2 === 0;

      const x = 116;
      const y = 55;
      // Retro digital desk clock casing & screen
      this.px(x, y, 21, 9, p.monitor);
      this.px(x + 1, y + 1, 19, 7, p.screen);
      // Tiny feet
      this.px(x + 2, y + 9, 2, 1, p.windowFrame);
      this.px(x + 17, y + 9, 2, 1, p.windowFrame);

      // Digits HH:MM (compact 1px spacing around colon so it fits crisply inside 19px)
      const digitCol = p.screenText;
      this.drawText(hh, x + 2, y + 2, digitCol);
      if (showColon) {
        this.px(x + 10, y + 3, 1, 1, digitCol);
        this.px(x + 10, y + 5, 1, 1, digitCol);
      }
      this.drawText(mm, x + 12, y + 2, digitCol);
    }

    // --- Focus Mode: Cozy Study Desk ---
    drawFocusScene() {
      const p = PALETTES[this.state.theme] || PALETTES["lofi-night"];
      const f = this.frame;

      this.drawRoomBackdrop(p, false);

      // Desk surface
      this.px(0, 64, 160, 5, p.deskTop);
      this.px(0, 69, 160, 3, p.deskEdge);
      this.px(0, 72, 160, 18, p.desk);

      // Desk Lamp (shifted right, clear of the desk clock)
      this.px(147, 61, 10, 3, p.monitor);
      this.px(151, 46, 2, 15, p.monitor);
      this.px(142, 44, 11, 2, p.monitor);
      this.px(138, 44, 8, 5, p.lamp);
      this.ctx.fillStyle = p.lampGlow;
      this.ctx.beginPath();
      this.ctx.moveTo(138, 49);
      this.ctx.lineTo(146, 49);
      this.ctx.lineTo(157, 66);
      this.ctx.lineTo(125, 66);
      this.ctx.closePath();
      this.ctx.fill();

      // Retro Monitor
      this.px(64, 38, 36, 23, p.monitor);
      this.px(67, 41, 30, 17, p.screen);
      this.px(78, 61, 8, 3, p.monitor);
      this.px(73, 63, 18, 2, p.windowFrame);

      // Monitor Screen Content: reacts to active radio station!
      if (this.state.radioPlaying && this.state.station === "nature") {
        // Animated cozy pixel campfire inside the PC monitor!
        const isGb = this.state.theme === "gameboy";
        const logCol = isGb ? "#0f380f" : "#78350f";
        const redCol = isGb ? "#8bac0f" : "#ef4444";
        const orgCol = isGb ? "#9bbc0f" : "#f97316";
        const yelCol = isGb ? "#9bbc0f" : "#facc15";
        const flick = f % 4;
        // Logs
        this.px(75, 54, 14, 2, logCol);
        this.px(77, 53, 10, 2, logCol);
        // Animated flames
        this.px(78, 49, 8, 4, redCol);
        this.px(79 + (flick % 2), 46, 5, 4, orgCol);
        this.px(80, 49, 4, 4, yelCol);
        this.px(81 + (flick === 1 ? 1 : 0), 44 - (flick % 2), 2, 3, orgCol);
        // Rising tiny sparks
        this.px(79 + (f % 5), 43 - (f % 3), 1, 1, yelCol);
        this.px(84 - (f % 4), 45 - ((f + 2) % 4), 1, 1, orgCol);
      } else if (this.state.radioPlaying && this.state.station === "chiptune") {
        // Simple animated retro Pong game on the PC monitor!
        const col = p.screenText;
        const accent = p.lamp;
        // Center dashed net
        for (let ny = 42; ny < 57; ny += 3) {
          this.px(81, ny, 1, 2, p.windowFrame);
        }
        // Ball bouncing cleanly inside x: 70..93, y: 42..55
        const cycleX = f % 24;
        const bx = 71 + (cycleX < 12 ? cycleX * 1.8 : (24 - cycleX) * 1.8);
        const cycleY = (f * 2) % 20;
        const by = 43 + (cycleY < 10 ? cycleY * 1.1 : (20 - cycleY) * 1.1);
        // Left & right paddles tracking the ball smoothly
        const leftPy = Math.max(42, Math.min(52, Math.floor(by) - 1));
        const rightPy = Math.max(42, Math.min(52, Math.floor(by) - 2));
        this.px(69, leftPy, 1, 5, col);
        this.px(94, rightPy, 1, 5, col);
        this.px(bx, by, 2, 2, accent);
      } else {
        // Default: Code lines + blinking cursor
        this.px(70, 44, 12, 2, p.screenText);
        this.px(70, 48, 18, 2, p.screenText);
        this.px(70, 52, 9, 2, p.screenText);
        if (this.state.isRunning && f % 4 < 2) {
          this.px(81, 52, 3, 2, p.lamp);
        }
      }

      // Keyboard
      this.px(68, 66, 28, 3, p.windowFrame);
      this.px(70, 67, 24, 1, p.wallShade);

      // Pixel Radio
      this.px(14, 52, 22, 12, p.radio);
      this.px(16, 54, 10, 5, p.screen);
      this.px(28, 55, 5, 5, p.windowFrame);
      this.px(17, 61, 3, 2, this.state.radioPlaying ? p.screenText : p.wallShade);
      this.px(16, 46, 1, 6, p.steam);

      // Floating musical notes
      if (this.state.radioPlaying) {
        this.notes.forEach((n, idx) => {
          const offset = (f + idx * 8) % 18;
          const nx = 18 + idx * 9 + (offset % 4 < 2 ? 0 : 1);
          const ny = 48 - offset;
          this.px(nx, ny, 2, 2, p.note);
          this.px(nx + 1, ny - 3, 1, 3, p.note);
          this.px(nx + 2, ny - 3, 2, 1, p.note);
        });
      }

      // Steaming Coffee Mug (nudged slightly left to make room for the desk clock)
      this.px(103, 56, 8, 8, p.mug);
      this.px(111, 58, 2, 4, p.mug);
      const sShift = f % 6;
      this.px(105 + (sShift % 2), 52 - (sShift % 3), 1, 2, p.steam);
      this.px(108 - (sShift % 2), 50 - ((sShift + 2) % 3), 1, 2, p.steam);

      // Live Digital Pixel Clock on desk (HH:MM)
      this.drawDeskClock(p);

      // Cute Pixel Cat sitting on desk
      const cx = 42;
      const cy = 53;
      this.px(cx, cy + 4, 12, 7, p.cat);
      this.px(cx + 2, cy + 6, 8, 5, p.catDark);
      this.px(cx + 1, cy, 9, 6, p.cat);
      this.px(cx + 1, cy - 2, 2, 2, p.cat);
      this.px(cx + 8, cy - 2, 2, 2, p.cat);
      if (this.state.theme === "christmas") {
        // Tiny pixel Santa hat
        this.px(cx + 1, cy - 2, 9, 2, "#f8fafc");
        this.px(cx + 2, cy - 4, 6, 2, "#dc2626");
        this.px(cx + 3, cy - 6, 4, 2, "#dc2626");
        this.px(cx + 7, cy - 5, 2, 2, "#f8fafc");
      }
      const blinking = f % 18 === 0;
      if (blinking) {
        this.px(cx + 3, cy + 3, 2, 1, p.catEye);
        this.px(cx + 7, cy + 3, 2, 1, p.catEye);
      } else {
        this.px(cx + 3, cy + 2, 1, 2, p.catEye);
        this.px(cx + 7, cy + 2, 1, 2, p.catEye);
      }
      const tailUp = f % 8 < 4;
      this.px(cx + 12, tailUp ? cy + 5 : cy + 7, 3, 2, p.cat);
      this.px(cx + 14, tailUp ? cy + 3 : cy + 6, 2, 2, p.cat);
    }

    // --- Break Mode: Cat Runner Mini-Game on the Desk ---
    updateGame(dt) {
      const g = this.game;
      if (g.status !== "playing") return;

      // Snappier gravity & jump
      g.catVy += 640 * dt;
      g.catY += g.catVy * dt;
      if (g.catY >= g.groundY) {
        g.catY = g.groundY;
        g.catVy = 0;
        g.onGround = true;
      }

      // Smooth 5-minute (300s) gradual difficulty progression
      g.elapsed += dt;
      const progress = Math.min(1, g.elapsed / 300); // 0.0 at 0:00 -> 1.0 at 5:00
      g.speed = 64 + progress * 92; // 64 px/s -> 156 px/s over 5 minutes
      g.distance += g.speed * dt;
      g.score = Math.floor(g.distance / 6);
      g.scrollX = (g.scrollX + g.speed * dt) % 16;

      if (g.score > g.hiScore) {
        g.hiScore = g.score;
      }

      // Spawn obstacles gradually unlocked across the 5-minute break
      g.spawnTimer -= dt;
      if (g.spawnTimer <= 0) {
        const types = this.state.theme === "christmas"
          ? [
              { kind: "gift", w: 9, h: 9, yOff: 0 },
              { kind: "mug", w: 8, h: 8, yOff: 0 },
              { kind: "books", w: 10, h: 9, yOff: 0 },
            ]
          : [
              { kind: "mug", w: 8, h: 8, yOff: 0 },
              { kind: "books", w: 10, h: 9, yOff: 0 },
              { kind: "plant", w: 7, h: 10, yOff: 0 },
            ];

        // 0:25+ -> unlock taller 3-book stack
        if (g.elapsed >= 25) {
          types.push({ kind: "tall_books", w: 10, h: 13, yOff: 0 });
        }
        // 0:50+ -> unlock double desk obstacle cluster
        if (g.elapsed >= 50) {
          types.push({ kind: "double", w: 16, h: 9, yOff: 0 });
        }
        // 1:30+ -> unlock flying paper airplane (high = run under, low = jump)
        if (g.elapsed >= 90) {
          const highFly = Math.random() < 0.55;
          types.push({
            kind: "plane",
            w: 11,
            h: 5,
            yOff: highFly ? 15 : 6,
            extraSpeed: 12,
          });
        }
        // 2:00+ -> higher variety/intensity (more doubles & faster planes)
        if (g.elapsed >= 120) {
          types.push({ kind: "double", w: 16, h: 9, yOff: 0 });
          const highFly = Math.random() < 0.5;
          types.push({
            kind: "plane",
            w: 11,
            h: 5,
            yOff: highFly ? 15 : 6,
            extraSpeed: 18,
          });
        }

        const chosen = types[Math.floor(Math.random() * types.length)];
        g.obstacles.push({
          x: 164,
          w: chosen.w,
          h: chosen.h,
          yOff: chosen.yOff || 0,
          extraSpeed: chosen.extraSpeed || 0,
          kind: chosen.kind,
        });

        // Smoothly tighten spacing across the 5 minutes (1.45s -> 0.60s)
        const minGap = 1.45 - progress * 0.85;
        const maxExtra = 0.80 - progress * 0.48;
        g.spawnTimer = minGap + Math.random() * maxExtra;
      }

      // Move obstacles & check collisions (fair hitbox)
      const catLeft = g.catX + 2;
      const catRight = g.catX + 11;
      const catTop = g.catY - 11;
      const catBottom = g.catY - 1;

      for (let i = g.obstacles.length - 1; i >= 0; i--) {
        const ob = g.obstacles[i];
        ob.x -= (g.speed + (ob.extraSpeed || 0)) * dt;
        if (ob.x + ob.w < -6) {
          g.obstacles.splice(i, 1);
          continue;
        }

        const obLeft = ob.x + 1;
        const obRight = ob.x + ob.w - 1;
        const obBottom = g.groundY - (ob.yOff || 0);
        const obTop = obBottom - ob.h + 2;

        if (catRight > obLeft && catLeft < obRight && catBottom > obTop && catTop < obBottom) {
          g.status = "gameover";
          try {
            localStorage.setItem(HI_STORAGE_KEY, String(g.hiScore));
          } catch (_) {}
          if (this.sfx.onHit) this.sfx.onHit();
          if (this.sfx.onGameOver) this.sfx.onGameOver(g.score);
          break;
        }
      }
    }

    drawRunningCat(p) {
      const g = this.game;
      const cx = Math.floor(g.catX);
      const cy = Math.floor(g.catY - 12); // top of cat head
      const runPhase = g.status === "playing" ? Math.floor(g.distance / 5) % 2 : 0;

      // Tail (behind cat, left side)
      const tailUp = g.status === "playing" ? runPhase === 0 : this.frame % 8 < 4;
      this.px(cx - 3, tailUp ? cy + 4 : cy + 6, 3, 2, p.cat);
      this.px(cx - 4, tailUp ? cy + 2 : cy + 5, 2, 2, p.cat);

      // Body
      this.px(cx, cy + 5, 11, 5, p.cat);
      this.px(cx + 2, cy + 6, 6, 3, p.catDark);

      // Head (facing right)
      this.px(cx + 5, cy + 1, 8, 6, p.cat);
      // Ears
      this.px(cx + 5, cy - 1, 2, 2, p.cat);
      this.px(cx + 11, cy - 1, 2, 2, p.cat);
      if (this.state.theme === "christmas") {
        // Tiny pixel Santa hat flowing back while running
        this.px(cx + 5, cy - 1, 8, 2, "#f8fafc");
        this.px(cx + 5, cy - 3, 6, 2, "#dc2626");
        this.px(cx + 4, cy - 5, 4, 2, "#dc2626");
        this.px(cx + 2, cy - 4, 2, 2, "#f8fafc");
      }

      // Eyes
      if (g.status === "gameover") {
        // Cute dizzy eyes
        this.px(cx + 10, cy + 3, 1, 1, p.catEye);
        this.px(cx + 11, cy + 4, 1, 1, p.catEye);
        this.px(cx + 11, cy + 3, 1, 1, p.catEye);
      } else {
        this.px(cx + 10, cy + 3, 1, 2, p.catEye);
      }

      // Legs
      if (!g.onGround) {
        // Jumping tucked paws
        this.px(cx + 1, cy + 10, 2, 2, p.catDark);
        this.px(cx + 8, cy + 9, 2, 2, p.catDark);
      } else if (g.status === "playing") {
        if (runPhase === 0) {
          this.px(cx + 1, cy + 10, 2, 2, p.catDark);
          this.px(cx + 8, cy + 10, 2, 2, p.catDark);
        } else {
          this.px(cx + 3, cy + 10, 2, 2, p.catDark);
          this.px(cx + 6, cy + 10, 2, 2, p.catDark);
        }
      } else {
        this.px(cx + 1, cy + 10, 2, 2, p.catDark);
        this.px(cx + 8, cy + 10, 2, 2, p.catDark);
      }
    }

    drawObstacle(ob, p) {
      const x = Math.floor(ob.x);
      const y = Math.floor(this.game.groundY - (ob.yOff || 0) - ob.h);

      if (ob.kind === "gift") {
        // Festive pixel gift box with gold ribbon
        this.px(x, y + 2, 9, 7, "#dc2626");
        this.px(x + 4, y + 2, 1, 7, "#fbbf24");
        this.px(x, y + 5, 9, 1, "#fbbf24");
        this.px(x + 2, y, 2, 2, "#fbbf24");
        this.px(x + 5, y, 2, 2, "#fbbf24");
      } else if (ob.kind === "mug") {
        this.px(x, y, 7, 8, p.mug);
        this.px(x + 7, y + 2, 2, 4, p.mug);
        this.px(x + 2, y - 3 + (this.frame % 2), 1, 2, p.steam);
      } else if (ob.kind === "books") {
        this.px(x, y + 5, 10, 4, p.radio);
        this.px(x + 1, y + 6, 8, 2, p.steam);
        this.px(x + 1, y + 1, 8, 4, p.lamp);
        this.px(x + 2, y + 2, 6, 2, p.deskEdge);
      } else if (ob.kind === "tall_books") {
        // Tall 3-book stack
        this.px(x, y + 9, 10, 4, p.radio);
        this.px(x + 1, y + 10, 8, 2, p.steam);
        this.px(x + 1, y + 5, 8, 4, p.lamp);
        this.px(x + 2, y + 6, 6, 2, p.deskEdge);
        this.px(x + 1, y + 1, 8, 4, p.mug);
        this.px(x + 2, y + 2, 6, 2, p.steam);
      } else if (ob.kind === "double") {
        // Double desk obstacle: mug + books
        this.px(x, y + 1, 6, 8, p.mug);
        this.px(x + 6, y + 3, 2, 3, p.mug);
        this.px(x + 8, y + 5, 8, 4, p.radio);
        this.px(x + 9, y + 1, 7, 4, p.lamp);
      } else if (ob.kind === "plane") {
        // Flying pixel paper airplane
        const bob = this.frame % 4 < 2 ? 0 : 1;
        this.px(x, y + 2 + bob, 11, 2, p.steam);
        this.px(x + 3, y + 1 + bob, 7, 1, p.steam);
        this.px(x + 6, y + bob, 4, 1, p.lamp);
        this.px(x + 4, y + 4 + bob, 4, 1, p.textMuted || p.deskEdge);
      } else {
        // Potted desk cactus/plant
        this.px(x + 1, y + 5, 5, 5, p.mug);
        this.px(x + 2, y + 1, 3, 4, p.screenText);
        this.px(x, y + 2, 2, 2, p.screenText);
        this.px(x + 5, y + 2, 2, 2, p.screenText);
      }
    }

    drawBreakGame() {
      const p = PALETTES[this.state.theme] || PALETTES["lofi-night"];
      const g = this.game;

      this.drawRoomBackdrop(p, true);

      // Scrolling wooden desk track
      this.px(0, 64, 160, 5, p.deskTop);
      this.px(0, 69, 160, 3, p.deskEdge);
      this.px(0, 72, 160, 18, p.desk);

      // Moving desk planks / speed lines
      const shift = Math.floor(g.scrollX);
      for (let x = -shift; x < 164; x += 16) {
        this.px(x, 66, 6, 1, p.deskEdge);
        this.px(x + 8, 76, 4, 1, p.deskEdge);
      }

      // Draw obstacles
      g.obstacles.forEach((ob) => this.drawObstacle(ob, p));

      // Draw running cat
      this.drawRunningCat(p);

      // HUD Score (top right)
      const scoreStr = String(g.score).padStart(4, "0");
      const hiStr = `HI ${String(g.hiScore).padStart(4, "0")} ${scoreStr}`;
      const hudW = this.measureText(hiStr) + 6;
      this.px(158 - hudW, 3, hudW, 9, p.hudBg);
      this.drawText(hiStr, 161 - hudW, 5, p.hudAccent);

      // Prompts
      const isEn = this.state.lang === "en";
      if (g.status === "idle") {
        const msg = isEn ? "CLICK OR ^ TO PLAY" : "CLIQUE OU ^ P/ JOGAR";
        const mw = this.measureText(msg) + 10;
        const mx = Math.floor((160 - mw) / 2);
        this.px(mx, 34, mw, 11, p.hudBg);
        if (this.frame % 8 < 6) {
          this.drawText(msg, mx + 5, 37, p.hudText);
        }
      } else if (g.status === "gameover") {
        const msg1 = isEn ? "GAME OVER!" : "FIM DE JOGO!";
        const msg2 = isEn ? "CLICK OR ^ TO RETRY" : "CLIQUE OU ^ P/ JOGAR";
        const w = Math.max(this.measureText(msg1), this.measureText(msg2)) + 12;
        const mx = Math.floor((160 - w) / 2);
        this.px(mx, 28, w, 20, p.hudBg);
        this.drawText(msg1, Math.floor((160 - this.measureText(msg1)) / 2), 31, p.hudAccent);
        this.drawText(msg2, Math.floor((160 - this.measureText(msg2)) / 2), 40, p.hudText);
      }
    }

    updateAndDrawCelebration(dt) {
      const p = PALETTES[this.state.theme] || PALETTES["lofi-night"];
      this.celebrationTimer = Math.max(0, this.celebrationTimer - dt);

      // Update & draw pixel confetti
      this.confetti.forEach((c) => {
        c.vy += 120 * dt;
        c.vx *= 0.99;
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        if (c.y < 92 && c.x > -4 && c.x < 164) {
          this.px(c.x, c.y, c.size, c.size, c.color);
        }
      });

      // Festive pixel banner at top
      const banner = this.state.lang === "en" ? "CYCLE COMPLETE!" : "CICLO COMPLETO!";
      const bw = this.measureText(banner) + 10;
      const bx = Math.floor((160 - bw) / 2);
      this.px(bx, 16, bw, 11, p.hudBg);
      this.drawText(banner, bx + 5, 19, this.frame % 4 < 2 ? p.hudAccent : p.hudText);
    }

    drawEqualizer() {
      const ctx = this.eqCtx;
      const w = this.eqCanvas.width;
      const h = this.eqCanvas.height;
      const p = PALETTES[this.state.theme] || PALETTES["lofi-night"];

      ctx.fillStyle = p.eqBg;
      ctx.fillRect(0, 0, w, h);

      const bars = 16;
      const spectrum = this.getSpectrumFn ? this.getSpectrumFn(bars) : new Uint8Array(bars);
      const barW = 6;
      const gap = 2;

      for (let i = 0; i < bars; i++) {
        const val = this.state.radioPlaying ? spectrum[i] : 0;
        const blocks = this.state.radioPlaying
          ? Math.max(1, Math.min(7, Math.round((val / 210) * 7)))
          : 1;

        for (let b = 0; b < blocks; b++) {
          const bx = i * (barW + gap) + 1;
          const by = h - (b + 1) * 4;
          ctx.fillStyle = b >= 5 ? p.eqPeak : p.eqBar;
          ctx.fillRect(bx, by, barW, 3);
        }
      }
    }
  }

  window.PixelSceneRenderer = PixelSceneRenderer;
})();
