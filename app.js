(() => {
  "use strict";

  const STORAGE_KEYS = {
    config: "pixel_pomodoro_cfg_v1",
    stats: "pixel_pomodoro_stats_v1",
    tasks: "pixel_pomodoro_tasks_v1",
    theme: "pixel_pomodoro_theme_v2",
    lang: "pixel_pomodoro_lang_v1",
    session: "pixel_pomodoro_session_v1",
    seenUpdate: "pixel_pomodoro_seen_update_v1",
  };

  const CHANGELOG = [
    {
      id: "2026-12-15",
      datePt: "15/12/2026",
      dateEn: "Dec 15, 2026",
      pt: [
        "Rádio generativa evolutiva (seções A/B/breakdown, troca automática de faixas e botões ⏮ / ⏭ com histórico).",
        "Cena pixel art reativa aos canais: chuva na janela no Lo-Fi, fogueira e Pong no monitor e mini ar-condicionado na parede.",
        "Calendário com a data atual na parede e relógio digital ao vivo (HH:MM) na mesa.",
        "Cronômetro ampliado com ajuste rápido só da sessão (-1m / +1m) e persistência do ciclo ao dar F5.",
        "Intervalos orgânicos e aleatórios na Fogueira, Biblioteca e Ar Condicionado.",
      ],
      en: [
        "Evolving generative radio (A/B/breakdown sections, auto track switching, and ⏮ / ⏭ buttons with history).",
        "Reactive pixel scene: window rain on Lo-Fi, campfire & retro Pong on the monitor, and mini wall AC.",
        "Live wall calendar (month/day) and real-time digital desk clock (HH:MM).",
        "Larger timer display with quick per-session controls (-1m / +1m) and F5 reload persistence.",
        "Organic randomized timing for Campfire, Library, and Air Conditioner channels.",
      ],
    },
    {
      id: "2026-12-13",
      datePt: "13/12/2026",
      dateEn: "Dec 13, 2026",
      pt: [
        "Lançamento do Pixel Pomodoro em study.pedrorafael.dev (open-source sob licença MIT).",
        "6 canais de rádio 100% sem direitos autorais via Web Audio API com ícones pixel art e mixer ambiente.",
        "Mini-game Cat Runner nas pausas com obstáculos progressivos e Ranking Global Top 10.",
        "4 temas visuais (incluindo Natal), seletor PT/EN com bandeirinhas pixel art e comemoração ao fechar o ciclo.",
      ],
      en: [
        "Launch of Pixel Pomodoro at study.pedrorafael.dev (open-source under MIT license).",
        "6 copyright-free Web Audio radio channels with pixel-art icons and ambient mixer.",
        "Cat Runner break mini-game with progressive obstacles and Global Top 10 leaderboard.",
        "4 visual themes (including Christmas), PT/EN switcher with pixel-art flags, and full-cycle celebration.",
      ],
    },
  ];

  const DEFAULT_CONFIG = {
    focusMin: 25,
    shortMin: 5,
    longMin: 15,
    cyclesBeforeLong: 4,
    autoStart: false,
    alarmSound: true,
  };

  const I18N = {
    pt: {
      pageTitle: "Pixel Pomodoro — Foco & Rádio Lo-Fi",
      brandSub: "Foco profundo, sons ambiente e pausas em pixel art",
      themeNight: "NOITE",
      themeCafe: "CAFÉ",
      themeXmas: "NATAL",
      btnConfig: "CONFIG",
      btnUpdates: "NOVIDADES",
      updatesTitle: "📜 NOVIDADES",
      modeFocus: "FOCO",
      modeShort: "PAUSA CURTA",
      modeLong: "PAUSA LONGA",
      badgeFocus: "● MODO FOCO",
      badgeShort: "● PAUSA CURTA · MINI-GAME ↑",
      badgeLong: "● PAUSA LONGA · MINI-GAME ↑",
      titleFocus: "Foco",
      titleShort: "Pausa Curta",
      titleLong: "Pausa Longa",
      cycleWord: "CICLO",
      btnStart: "▶ INICIAR",
      btnPause: "❚❚ PAUSAR",
      btnReset: "↺ RESET",
      btnSkip: "⏭ PULAR",
      todayLabel: "HOJE:",
      shortcutHint: "[ESPAÇO] Play/Pause · [R] Reset · [M] Rádio",
      btnViewTop10: "VER TOP 10",
      rankingEmpty: "Jogue na Pausa para entrar no Top 10!",
      rankingFullEmpty: "Nenhum recorde salvo ainda.",
      rankingGlobalTitle: "Ranking global compartilhado entre todos os visitantes",
      rankingLocalTitle: "Ranking salvo neste navegador",
      radioTitle: "♫ RÁDIO FOCO",
      cc0Badge: "CC0 · LIVRE",
      radioIdleSub: "Clique em TOCAR para sintonizar",
      btnRadioPlay: "▶ TOCAR RÁDIO",
      btnRadioStop: "■ PARAR RÁDIO",
      btnRadioPrevTitle: "Faixa anterior",
      btnRadioNextTitle: "Próxima faixa generativa",
      trackWord: "Faixa",
      keyWord: "Tom",
      chLofi: "LO-FI CHUVA",
      chPiano: "PIANO NOITE",
      chChip: "8-BIT CALMO",
      chNature: "FOGUEIRA",
      chLibrary: "BIBLIOTECA",
      chAc: "AR CONDIC.",
      stations: {
        lofi: { title: "CH 01 · LO-FI CHUVA", subtitle: "Beats suaves + Rhodes jazz • 75 BPM" },
        piano: { title: "CH 02 · PIANO NOITE", subtitle: "Piano ambiente + pads quentes • sem bateria" },
        chiptune: { title: "CH 03 · 8-BIT CALMO", subtitle: "Chiptune nostálgico de estudo • 88 BPM" },
        nature: { title: "CH 04 · FOGUEIRA", subtitle: "Fogueira crepitante + brisa • foco puro" },
        library: { title: "CH 05 · BIBLIOTECA", subtitle: "Páginas virando, lápis no papel e relógio" },
        ac: { title: "CH 06 · AR CONDICIONADO", subtitle: "Ar de janela com disparo do compressor" },
      },
      ambientHeader: "CAMADAS AMBIENTE",
      ambRain: "🌧 CHUVA",
      ambVinyl: "◉ VINIL",
      ambBrown: "〰 RUÍDO",
      audioNote:
        "Todas as faixas e ambientes são gerados em tempo real via Web Audio API — 100% livres de direitos autorais, sem anúncios e funcionam até offline.",
      tasksTitle: "★ MISSÕES",
      btnClear: "LIMPAR",
      taskPlaceholder: "Nova missão de foco...",
      taskEmpty: "Adicione uma missão para focar!",
      backToSite: "← Voltar ao site",
      coffeePrefix: "☕ Curtiu? Pague um cafezinho via Pix:",
      copiedText: "(copiado!)",
      settingsTitle: "⚙ CONFIGURAÇÕES",
      cfgFocus: "Foco (min)",
      cfgShort: "Pausa curta (min)",
      cfgLong: "Pausa longa (min)",
      cfgCycles: "Ciclos p/ pausa longa",
      cfgAutoStart: "Iniciar próxima fase automaticamente",
      cfgAlarmSound: "Tocar alarme 8-bit ao finalizar",
      btnTestAlarm: "TESTAR ALARME",
      btnSave: "SALVAR",
      btnSaving: "SALVANDO...",
      recordTitle: "🏆 NOVO RECORDE!",
      recordMade: "Você fez",
      recordEntered: "pontos e entrou no Top 10!",
      recordNameLabel: "Seu nome no ranking (até 14 caracteres):",
      btnSkipRecord: "PULAR",
      recordErrDefault: "Não foi possível salvar.",
    },
    en: {
      pageTitle: "Pixel Pomodoro — Focus & Lo-Fi Radio",
      brandSub: "Deep focus, ambient sounds & pixel-art breaks",
      themeNight: "NIGHT",
      themeCafe: "CAFE",
      themeXmas: "XMAS",
      btnConfig: "SETTINGS",
      btnUpdates: "UPDATES",
      updatesTitle: "📜 UPDATES",
      modeFocus: "FOCUS",
      modeShort: "SHORT BREAK",
      modeLong: "LONG BREAK",
      badgeFocus: "● FOCUS MODE",
      badgeShort: "● SHORT BREAK · MINI-GAME ↑",
      badgeLong: "● LONG BREAK · MINI-GAME ↑",
      titleFocus: "Focus",
      titleShort: "Short Break",
      titleLong: "Long Break",
      cycleWord: "CYCLE",
      btnStart: "▶ START",
      btnPause: "❚❚ PAUSE",
      btnReset: "↺ RESET",
      btnSkip: "⏭ SKIP",
      todayLabel: "TODAY:",
      shortcutHint: "[SPACE] Play/Pause · [R] Reset · [M] Radio",
      btnViewTop10: "VIEW TOP 10",
      rankingEmpty: "Play during a Break to enter the Top 10!",
      rankingFullEmpty: "No records saved yet.",
      rankingGlobalTitle: "Global leaderboard shared across all visitors",
      rankingLocalTitle: "Leaderboard saved in this browser",
      radioTitle: "♫ FOCUS RADIO",
      cc0Badge: "CC0 · FREE",
      radioIdleSub: "Click PLAY RADIO to tune in",
      btnRadioPlay: "▶ PLAY RADIO",
      btnRadioStop: "■ STOP RADIO",
      btnRadioPrevTitle: "Previous track",
      btnRadioNextTitle: "Next generative track",
      trackWord: "Track",
      keyWord: "Key",
      chLofi: "LO-FI RAIN",
      chPiano: "NIGHT PIANO",
      chChip: "CHILL 8-BIT",
      chNature: "CAMPFIRE",
      chLibrary: "LIBRARY",
      chAc: "AIR COND.",
      stations: {
        lofi: { title: "CH 01 · LO-FI RAIN", subtitle: "Chill beats + jazz Rhodes • 75 BPM" },
        piano: { title: "CH 02 · NIGHT PIANO", subtitle: "Ambient piano + warm pads • drumless" },
        chiptune: { title: "CH 03 · CHILL 8-BIT", subtitle: "Cozy retro study chiptune • 88 BPM" },
        nature: { title: "CH 04 · CAMPFIRE", subtitle: "Crackling campfire + breeze • pure focus" },
        library: { title: "CH 05 · LIBRARY", subtitle: "Page turns, pencil writing & distant clock" },
        ac: { title: "CH 06 · AIR CONDITIONER", subtitle: "Window AC hum with compressor kick-on cycle" },
      },
      ambientHeader: "AMBIENT LAYERS",
      ambRain: "🌧 RAIN",
      ambVinyl: "◉ VINYL",
      ambBrown: "〰 NOISE",
      audioNote:
        "All tracks and ambient sounds are synthesized live via the Web Audio API — 100% copyright-free, ad-free, and even work offline.",
      tasksTitle: "★ QUESTS",
      btnClear: "CLEAR",
      taskPlaceholder: "New focus quest...",
      taskEmpty: "Add a quest to focus on!",
      backToSite: "← Back to site",
      coffeePrefix: "☕ Enjoyed it? Buy me a coffee via Pix:",
      copiedText: "(copied!)",
      settingsTitle: "⚙ SETTINGS",
      cfgFocus: "Focus (min)",
      cfgShort: "Short break (min)",
      cfgLong: "Long break (min)",
      cfgCycles: "Cycles before long break",
      cfgAutoStart: "Auto-start next phase",
      cfgAlarmSound: "Play 8-bit alarm on completion",
      btnTestAlarm: "TEST ALARM",
      btnSave: "SAVE",
      btnSaving: "SAVING...",
      recordTitle: "🏆 NEW RECORD!",
      recordMade: "You scored",
      recordEntered: "points and made the Top 10!",
      recordNameLabel: "Your leaderboard name (max 14 chars):",
      btnSkipRecord: "SKIP",
      recordErrDefault: "Could not save score.",
    },
  };

  const TOMATO_SVG = `
    <svg viewBox="0 0 16 16" width="22" height="22" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="6" y="1" width="4" height="2" fill="#4ade80"/>
      <rect x="5" y="2" width="2" height="2" fill="#22c55e"/>
      <rect x="9" y="2" width="2" height="2" fill="#22c55e"/>
      <rect x="4" y="4" width="8" height="2" fill="#ef4444"/>
      <rect x="2" y="6" width="12" height="6" fill="#ef4444"/>
      <rect x="3" y="12" width="10" height="2" fill="#dc2626"/>
      <rect x="5" y="14" width="6" height="1" fill="#991b1b"/>
      <rect x="4" y="6" width="2" height="2" fill="#fca5a5"/>
    </svg>
  `;

  function getTodayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return { ...fallback, ...JSON.parse(raw) };
    } catch (_) {
      return fallback;
    }
  }

  function loadArray(key) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function formatTime(totalSeconds) {
    const safe = Math.max(0, Math.ceil(totalSeconds));
    const m = Math.floor(safe / 60);
    const s = safe % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  document.addEventListener("DOMContentLoaded", () => {
    // Elements
    const timerDisplay = document.getElementById("timerDisplay");
    const progressFill = document.getElementById("progressFill");
    const btnStartPause = document.getElementById("btnStartPause");
    const btnReset = document.getElementById("btnReset");
    const btnSkip = document.getElementById("btnSkip");
    const nudgeBtns = Array.from(document.querySelectorAll("[data-nudge]"));
    const modeTabs = Array.from(document.querySelectorAll(".mode-tab"));
    const sceneStatusBadge = document.getElementById("sceneStatusBadge");
    const cycleCounterText = document.getElementById("cycleCounterText");
    const tomatoRow = document.getElementById("tomatoRow");
    const todayCountEl = document.getElementById("todayCount");

    // Theme & Language elements
    const themeBtns = Array.from(document.querySelectorAll("[data-theme-btn]"));
    const langBtns = Array.from(document.querySelectorAll("[data-lang-btn]"));

    // Radio elements
    const radioLed = document.getElementById("radioLed");
    const radioStationName = document.getElementById("radioStationName");
    const radioStationSub = document.getElementById("radioStationSub");
    const stationBtns = Array.from(document.querySelectorAll(".station-btn"));
    const btnRadioPrev = document.getElementById("btnRadioPrev");
    const btnRadioToggle = document.getElementById("btnRadioToggle");
    const btnRadioNext = document.getElementById("btnRadioNext");
    const masterVolumeInput = document.getElementById("masterVolume");
    const volValueEl = document.getElementById("volValue");
    const ambRainInput = document.getElementById("ambRain");
    const ambVinylInput = document.getElementById("ambVinyl");
    const ambBrownInput = document.getElementById("ambBrown");

    // Tasks elements
    const taskForm = document.getElementById("taskForm");
    const taskInput = document.getElementById("taskInput");
    const taskList = document.getElementById("taskList");
    const btnClearDone = document.getElementById("btnClearDone");
    const pixKeyEl = document.getElementById("pixKey");
    const pixFeedbackEl = document.getElementById("pixFeedback");
    const pixelSceneCanvas = document.getElementById("pixelScene");

    // Settings modal elements
    const settingsModal = document.getElementById("settingsModal");
    const btnSettings = document.getElementById("btnSettings");
    const btnUpdates = document.getElementById("btnUpdates");
    const updatesModal = document.getElementById("updatesModal");
    const btnCloseUpdates = document.getElementById("btnCloseUpdates");
    const updatesList = document.getElementById("updatesList");
    const btnCloseSettings = document.getElementById("btnCloseSettings");
    const settingsForm = document.getElementById("settingsForm");
    const cfgFocus = document.getElementById("cfgFocus");
    const cfgShort = document.getElementById("cfgShort");
    const cfgLong = document.getElementById("cfgLong");
    const cfgCycles = document.getElementById("cfgCycles");
    const cfgAutoStart = document.getElementById("cfgAutoStart");
    const cfgAlarmSound = document.getElementById("cfgAlarmSound");
    const btnTestAlarm = document.getElementById("btnTestAlarm");

    // Ranking elements
    const rankingCard = document.getElementById("rankingCard");
    const rankingList = document.getElementById("rankingList");
    const rankingFullList = document.getElementById("rankingFullList");
    const rankingModeBadge = document.getElementById("rankingModeBadge");
    const rankingModal = document.getElementById("rankingModal");
    const btnOpenRanking = document.getElementById("btnOpenRanking");
    const btnCloseRanking = document.getElementById("btnCloseRanking");
    const recordModal = document.getElementById("recordModal");
    const recordScoreValue = document.getElementById("recordScoreValue");
    const recordForm = document.getElementById("recordForm");
    const recordNameInput = document.getElementById("recordNameInput");
    const recordError = document.getElementById("recordError");
    const btnCloseRecord = document.getElementById("btnCloseRecord");
    const btnSkipRecord = document.getElementById("btnSkipRecord");
    const btnSubmitRecord = document.getElementById("btnSubmitRecord");

    // Engines
    const radio = new window.PixelRadioEngine();
    const ranking = new window.PixelRankingClient();
    let pendingRecordScore = 0;

    const scene = new window.PixelSceneRenderer(
      pixelSceneCanvas,
      document.getElementById("eqCanvas"),
      {
        onJump: () => config.alarmSound && radio.playJumpSfx(),
        onHit: () => config.alarmSound && radio.playHitSfx(),
        onGameOver: (score) => handleGameOverScore(score),
      }
    );

    // State
    let config = loadJson(STORAGE_KEYS.config, DEFAULT_CONFIG);
    let stats = loadJson(STORAGE_KEYS.stats, { date: getTodayKey(), completedToday: 0 });
    if (stats.date !== getTodayKey()) {
      stats = { date: getTodayKey(), completedToday: 0 };
      localStorage.setItem(STORAGE_KEYS.stats, JSON.stringify(stats));
    }
    let tasks = loadArray(STORAGE_KEYS.tasks);

    let mode = "focus"; // focus | short | long
    let lang = "pt";
    let completedInCycle = 0;
    let totalDurationSec = config.focusMin * 60;
    let remainingSec = totalDurationSec;
    let isRunning = false;
    let endTimestamp = null;
    let tickInterval = null;

    function t() {
      return I18N[lang] || I18N.pt;
    }

    function detectInitialLang() {
      const saved = localStorage.getItem(STORAGE_KEYS.lang);
      if (saved === "pt" || saved === "en") return saved;
      const navLang = (navigator.languages && navigator.languages[0]) || navigator.language || "pt";
      return navLang.toLowerCase().startsWith("pt") ? "pt" : "en";
    }

    function applyLanguage(newLang, persist = true) {
      lang = newLang === "en" ? "en" : "pt";
      document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
      if (persist) {
        localStorage.setItem(STORAGE_KEYS.lang, lang);
      }
      langBtns.forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.langBtn === lang);
      });

      const dict = t();
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.dataset.i18n;
        if (dict[key]) {
          el.textContent = dict[key];
        }
      });
      if (taskInput) taskInput.placeholder = dict.taskPlaceholder;
      scene.setState({ lang });

      updateTimerUI();
      updateRadioUI();
      renderTasks();
      renderRanking(ranking.entries, ranking.mode);
      renderUpdates();
    }

    langBtns.forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.dataset.langBtn, true));
    });

    // --- Theme ---
    function getDefaultTheme() {
      const now = new Date();
      const m = now.getMonth(); // 11 = Dezembro, 0 = Janeiro
      const d = now.getDate();
      const isChristmasSeason = m === 11 || (m === 0 && d <= 6);
      return isChristmasSeason ? "christmas" : "lofi-night";
    }

    function applyTheme(themeId, persist = true) {
      const valid = ["lofi-night", "cafe-warm", "gameboy", "christmas"].includes(themeId)
        ? themeId
        : getDefaultTheme();
      document.documentElement.setAttribute("data-theme", valid);
      if (persist) {
        localStorage.setItem(STORAGE_KEYS.theme, valid);
      }
      themeBtns.forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.themeBtn === valid);
      });
      scene.setState({ theme: valid });
    }

    themeBtns.forEach((btn) => {
      btn.addEventListener("click", () => applyTheme(btn.dataset.themeBtn, true));
    });
    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
    applyTheme(savedTheme || getDefaultTheme(), false);

    // --- Timer Logic ---
    function getModeDurationSec(m) {
      if (m === "short") return config.shortMin * 60;
      if (m === "long") return config.longMin * 60;
      return config.focusMin * 60;
    }

    function renderTomatoes() {
      const total = config.cyclesBeforeLong;
      tomatoRow.innerHTML = "";
      for (let i = 0; i < total; i++) {
        const span = document.createElement("span");
        span.className = "tomato-pip";
        if (i < completedInCycle) {
          span.classList.add("is-done");
        } else if (i === completedInCycle && mode === "focus") {
          span.classList.add("is-current");
        }
        span.innerHTML = TOMATO_SVG;
        tomatoRow.appendChild(span);
      }
      const displayCycle = Math.min(completedInCycle + 1, total);
      cycleCounterText.textContent = `${t().cycleWord} ${displayCycle} / ${total}`;
    }

    function getModeLabel(m) {
      const dict = t();
      if (m === "short") return { badge: dict.badgeShort, title: dict.titleShort };
      if (m === "long") return { badge: dict.badgeLong, title: dict.titleLong };
      return { badge: dict.badgeFocus, title: dict.titleFocus };
    }

    function updateTimerUI() {
      const dict = t();
      const mLabel = getModeLabel(mode);
      const formatted = formatTime(remainingSec);
      timerDisplay.textContent = formatted;

      const pct = totalDurationSec > 0
        ? Math.min(100, Math.max(0, ((totalDurationSec - remainingSec) / totalDurationSec) * 100))
        : 0;
      progressFill.style.width = `${pct}%`;

      btnStartPause.textContent = isRunning ? dict.btnPause : dict.btnStart;
      sceneStatusBadge.textContent = mLabel.badge;
      todayCountEl.textContent = String(stats.completedToday);

      modeTabs.forEach((tab) => {
        const active = tab.dataset.mode === mode;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
      });

      document.title = isRunning
        ? `${formatted} • ${mLabel.title} — Pixel Pomodoro`
        : dict.pageTitle;

      scene.setState({ mode, isRunning });
      pixelSceneCanvas.classList.toggle("is-playable", mode !== "focus");
      if (rankingCard) {
        rankingCard.hidden = mode === "focus";
      }
      renderTomatoes();
    }

    function stopInterval() {
      if (tickInterval) {
        clearInterval(tickInterval);
        tickInterval = null;
      }
    }

    function saveSession() {
      try {
        const liveRemaining =
          isRunning && endTimestamp
            ? Math.max(0, (endTimestamp - Date.now()) / 1000)
            : remainingSec;
        localStorage.setItem(
          STORAGE_KEYS.session,
          JSON.stringify({
            date: getTodayKey(),
            mode,
            completedInCycle,
            remainingSec: liveRemaining,
            isRunning,
            endTimestamp,
          })
        );
      } catch (_) {}
    }

    function restoreSession() {
      const saved = loadJson(STORAGE_KEYS.session, null);
      if (!saved || saved.date !== getTodayKey()) return false;

      if (["focus", "short", "long"].includes(saved.mode)) {
        mode = saved.mode;
      }
      if (Number.isFinite(saved.completedInCycle)) {
        completedInCycle = Math.max(0, Math.min(config.cyclesBeforeLong - 1, Math.floor(saved.completedInCycle)));
      }
      totalDurationSec = getModeDurationSec(mode);

      if (saved.isRunning && Number.isFinite(saved.endTimestamp)) {
        const diff = (saved.endTimestamp - Date.now()) / 1000;
        if (diff > 1) {
          remainingSec = Math.min(totalDurationSec, diff);
          return true; // should resume running
        }
        // Expired while tab was closed: keep cycle progress, reset current phase cleanly
        remainingSec = totalDurationSec;
        return false;
      }

      if (Number.isFinite(saved.remainingSec) && saved.remainingSec > 0) {
        remainingSec = Math.min(totalDurationSec, saved.remainingSec);
      } else {
        remainingSec = totalDurationSec;
      }
      return false;
    }

    function pauseTimer() {
      if (!isRunning) return;
      isRunning = false;
      stopInterval();
      if (endTimestamp) {
        remainingSec = Math.max(0, (endTimestamp - Date.now()) / 1000);
      }
      endTimestamp = null;
      saveSession();
      updateTimerUI();
    }

    function startTimer() {
      if (isRunning) return;
      if (remainingSec <= 0) {
        remainingSec = totalDurationSec;
      }
      isRunning = true;
      endTimestamp = Date.now() + remainingSec * 1000;
      saveSession();
      updateTimerUI();

      stopInterval();
      tickInterval = window.setInterval(() => {
        const diff = (endTimestamp - Date.now()) / 1000;
        if (diff <= 0) {
          remainingSec = 0;
          completePhase();
        } else {
          remainingSec = diff;
          updateTimerUI();
        }
      }, 250);
    }

    function switchMode(newMode, shouldAutoStart = false) {
      stopInterval();
      isRunning = false;
      endTimestamp = null;
      mode = newMode;
      totalDurationSec = getModeDurationSec(mode);
      remainingSec = totalDurationSec;
      saveSession();
      updateTimerUI();
      if (shouldAutoStart) {
        startTimer();
      }
    }

    function completePhase(skipped = false) {
      stopInterval();
      isRunning = false;
      endTimestamp = null;

      if (mode === "focus") {
        if (!skipped) {
          stats.completedToday++;
          stats.date = getTodayKey();
          localStorage.setItem(STORAGE_KEYS.stats, JSON.stringify(stats));
        }
        completedInCycle++;
        const isFullCycle = completedInCycle >= config.cyclesBeforeLong;

        if (!skipped && config.alarmSound) {
          if (isFullCycle) radio.playVictoryFanfare();
          else radio.playAlarm();
        }
        if (!skipped && isFullCycle) {
          scene.triggerCelebration();
        }

        if (isFullCycle) {
          completedInCycle = 0;
          switchMode("long", !skipped && config.autoStart);
        } else {
          switchMode("short", !skipped && config.autoStart);
        }
      } else {
        if (!skipped && config.alarmSound) {
          radio.playAlarm();
        }
        switchMode("focus", !skipped && config.autoStart);
      }
    }

    btnStartPause.addEventListener("click", () => {
      if (isRunning) pauseTimer();
      else startTimer();
    });

    btnReset.addEventListener("click", () => {
      switchMode(mode, false);
    });

    btnSkip.addEventListener("click", () => {
      completePhase(true);
    });

    function adjustCurrentSession(deltaMinutes) {
      const deltaSec = deltaMinutes * 60;
      const currentRem =
        isRunning && endTimestamp
          ? Math.max(0, (endTimestamp - Date.now()) / 1000)
          : remainingSec;
      const nextRem = Math.max(60, Math.min(180 * 60, currentRem + deltaSec));
      remainingSec = nextRem;
      if (nextRem > totalDurationSec) {
        totalDurationSec = nextRem;
      } else if (!isRunning && Math.abs(currentRem - totalDurationSec) < 1) {
        totalDurationSec = nextRem;
      }
      if (isRunning) {
        endTimestamp = Date.now() + remainingSec * 1000;
      }
      saveSession();
      updateTimerUI();
    }

    nudgeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        adjustCurrentSession(Number(btn.dataset.nudge) || 0);
      });
    });

    modeTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        switchMode(tab.dataset.mode, false);
      });
    });

    // --- Radio Controls ---
    function updateRadioUI() {
      const dict = t();
      const st = dict.stations[radio.station] || window.PIXEL_STATIONS[radio.station];
      const trackInfo = radio.getTrackInfo();
      const isMusical = radio.isMusicalStation();

      radioStationName.textContent = st.title;
      if (!radio.isPlaying) {
        radioStationSub.textContent = dict.radioIdleSub;
      } else if (isMusical && trackInfo) {
        radioStationSub.textContent = `${dict.trackWord} #${trackInfo.number} • ${dict.keyWord} ${trackInfo.keyName} • ${trackInfo.bpm} BPM`;
      } else {
        radioStationSub.textContent = st.subtitle;
      }

      radioLed.classList.toggle("is-on", radio.isPlaying);
      btnRadioToggle.textContent = radio.isPlaying ? dict.btnRadioStop : dict.btnRadioPlay;
      if (btnRadioPrev) {
        btnRadioPrev.disabled = !radio.canPrevTrack();
        btnRadioPrev.title = dict.btnRadioPrevTitle;
      }
      if (btnRadioNext) {
        btnRadioNext.disabled = !isMusical;
        btnRadioNext.title = dict.btnRadioNextTitle;
      }

      stationBtns.forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.station === radio.station);
      });

      scene.setState({
        station: radio.station,
        radioPlaying: radio.isPlaying,
        rainLevel: radio.isPlaying ? radio.ambientLevels.rain : 0,
      });
    }

    radio.onTrackChange = () => {
      if (radio.isPlaying) updateRadioUI();
    };

    btnRadioToggle.addEventListener("click", () => {
      radio.toggle();
      updateRadioUI();
    });

    if (btnRadioPrev) {
      btnRadioPrev.addEventListener("click", () => {
        if (!radio.canPrevTrack()) return;
        radio.prevTrack();
        if (!radio.isPlaying) {
          radio.start();
        }
        updateRadioUI();
      });
    }

    if (btnRadioNext) {
      btnRadioNext.addEventListener("click", () => {
        if (!radio.isMusicalStation()) return;
        if (!radio.isPlaying) {
          radio.start();
        } else {
          radio.nextTrack();
        }
        updateRadioUI();
      });
    }

    stationBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        radio.setStation(btn.dataset.station);
        if (!radio.isPlaying) {
          radio.start();
        }
        updateRadioUI();
      });
    });

    masterVolumeInput.addEventListener("input", (e) => {
      const val = Number(e.target.value);
      volValueEl.textContent = `${val}%`;
      radio.setVolume(val / 100);
    });

    ambRainInput.addEventListener("input", (e) => {
      const level = Number(e.target.value) / 100;
      radio.setAmbient("rain", level);
      scene.setState({ rainLevel: radio.isPlaying ? level : 0 });
    });

    ambVinylInput.addEventListener("input", (e) => {
      radio.setAmbient("vinyl", Number(e.target.value) / 100);
    });

    ambBrownInput.addEventListener("input", (e) => {
      radio.setAmbient("brown", Number(e.target.value) / 100);
    });

    // --- Tasks ---
    function saveTasks() {
      localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(tasks));
    }

    function renderTasks() {
      taskList.innerHTML = "";
      if (tasks.length === 0) {
        const li = document.createElement("li");
        li.className = "task-empty";
        li.textContent = t().taskEmpty;
        taskList.appendChild(li);
        return;
      }

      tasks.forEach((task) => {
        const li = document.createElement("li");
        li.className = `task-item${task.done ? " is-done" : ""}`;

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "task-check";
        checkbox.checked = task.done;
        checkbox.addEventListener("change", () => {
          task.done = checkbox.checked;
          saveTasks();
          renderTasks();
        });

        const span = document.createElement("span");
        span.className = "task-text";
        span.textContent = task.text;

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "task-del";
        delBtn.textContent = "X";
        delBtn.title = "Remover missão";
        delBtn.addEventListener("click", () => {
          tasks = tasks.filter((t) => t.id !== task.id);
          saveTasks();
          renderTasks();
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(delBtn);
        taskList.appendChild(li);
      });
    }

    taskForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = taskInput.value.trim();
      if (!text) return;
      tasks.unshift({ id: Date.now(), text, done: false });
      taskInput.value = "";
      saveTasks();
      renderTasks();
    });

    btnClearDone.addEventListener("click", () => {
      tasks = tasks.filter((t) => !t.done);
      saveTasks();
      renderTasks();
    });

    // --- Discrete Pix Click-to-Copy ---
    if (pixKeyEl && pixFeedbackEl) {
      let pixResetTimer = null;
      pixKeyEl.addEventListener("click", async () => {
        const key = pixKeyEl.textContent.trim();
        try {
          await navigator.clipboard.writeText(key);
        } catch (_) {
          const ta = document.createElement("textarea");
          ta.value = key;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        }
        pixFeedbackEl.textContent = t().copiedText;
        if (pixResetTimer) clearTimeout(pixResetTimer);
        pixResetTimer = window.setTimeout(() => {
          pixFeedbackEl.textContent = "";
        }, 2000);
      });
    }

    // --- Break Mini-Game Canvas Click/Tap ---
    pixelSceneCanvas.addEventListener("pointerdown", () => {
      if (mode !== "focus" && recordModal.hidden) {
        scene.jumpOrStartGame();
      }
    });

    // --- Ranking & Record Modal ---
    function fillRankingList(listEl, entries, emptyMsg) {
      listEl.innerHTML = "";
      if (!entries || entries.length === 0) {
        const li = document.createElement("li");
        li.className = "ranking-empty";
        li.textContent = emptyMsg;
        listEl.appendChild(li);
        return;
      }

      entries.forEach((entry, idx) => {
        const li = document.createElement("li");
        li.className = "ranking-item";
        if (idx === 0) li.classList.add("is-top1");
        else if (idx === 1) li.classList.add("is-top2");
        else if (idx === 2) li.classList.add("is-top3");

        const pos = document.createElement("span");
        pos.className = "ranking-pos";
        pos.textContent = `#${idx + 1}`;

        const name = document.createElement("span");
        name.className = "ranking-name";
        name.textContent = entry.name;

        const score = document.createElement("span");
        score.className = "ranking-score";
        score.textContent = String(entry.score).padStart(4, "0");

        li.appendChild(pos);
        li.appendChild(name);
        li.appendChild(score);
        listEl.appendChild(li);
      });
    }

    function renderRanking(entries, rankingMode) {
      const dict = t();
      rankingModeBadge.textContent = rankingMode === "global" ? "GLOBAL" : "LOCAL";
      rankingModeBadge.title =
        rankingMode === "global" ? dict.rankingGlobalTitle : dict.rankingLocalTitle;

      fillRankingList(
        rankingList,
        (entries || []).slice(0, 3),
        dict.rankingEmpty
      );
      if (rankingFullList) {
        fillRankingList(
          rankingFullList,
          entries || [],
          dict.rankingFullEmpty
        );
      }
    }

    function openRankingModal() {
      if (!rankingModal) return;
      rankingModal.hidden = false;
      ranking.fetchRanking().then(({ entries, mode: rMode }) => renderRanking(entries, rMode));
    }

    function closeRankingModal() {
      if (rankingModal) rankingModal.hidden = true;
    }

    if (btnOpenRanking) btnOpenRanking.addEventListener("click", openRankingModal);
    if (btnCloseRanking) btnCloseRanking.addEventListener("click", closeRankingModal);
    if (rankingModal) {
      rankingModal.addEventListener("click", (e) => {
        if (e.target === rankingModal) closeRankingModal();
      });
    }

    function openRecordModal(score) {
      pendingRecordScore = score;
      recordScoreValue.textContent = String(score);
      recordNameInput.value = ranking.getSavedPlayerName();
      recordError.hidden = true;
      recordError.textContent = "";
      btnSubmitRecord.disabled = false;
      btnSubmitRecord.textContent = t().btnSave;
      recordModal.hidden = false;
      window.setTimeout(() => recordNameInput.focus(), 40);
    }

    function closeRecordModal() {
      recordModal.hidden = true;
      pendingRecordScore = 0;
    }

    function handleGameOverScore(score) {
      if (ranking.qualifies(score)) {
        window.setTimeout(() => {
          if (mode !== "focus") openRecordModal(score);
        }, 280);
      }
    }

    btnCloseRecord.addEventListener("click", closeRecordModal);
    btnSkipRecord.addEventListener("click", closeRecordModal);
    recordModal.addEventListener("click", (e) => {
      if (e.target === recordModal) closeRecordModal();
    });

    recordForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = recordNameInput.value.trim();
      if (!name) return;

      btnSubmitRecord.disabled = true;
      btnSubmitRecord.textContent = t().btnSaving;
      recordError.hidden = true;

      const result = await ranking.submitScore(name, pendingRecordScore);
      if (result.ok) {
        renderRanking(result.entries, result.mode);
        closeRecordModal();
      } else {
        recordError.textContent = result.error || t().recordErrDefault;
        recordError.hidden = false;
        btnSubmitRecord.disabled = false;
        btnSubmitRecord.textContent = t().btnSave;
      }
    });

    // --- Updates / Changelog Modal ---
    function renderUpdates() {
      if (!updatesList) return;
      updatesList.innerHTML = "";
      CHANGELOG.forEach((day) => {
        const card = document.createElement("article");
        card.className = "update-day";

        const h3 = document.createElement("h3");
        h3.className = "update-date";
        h3.textContent = lang === "en" ? day.dateEn : day.datePt;

        const ul = document.createElement("ul");
        ul.className = "update-items";
        const items = lang === "en" ? day.en : day.pt;
        items.forEach((text) => {
          const li = document.createElement("li");
          li.textContent = text;
          ul.appendChild(li);
        });

        card.appendChild(h3);
        card.appendChild(ul);
        updatesList.appendChild(card);
      });
    }

    function openUpdates() {
      if (!updatesModal) return;
      renderUpdates();
      updatesModal.hidden = false;
      if (btnUpdates) btnUpdates.classList.remove("has-new");
      try {
        localStorage.setItem(STORAGE_KEYS.seenUpdate, CHANGELOG[0].id);
      } catch (_) {}
    }

    function closeUpdates() {
      if (updatesModal) updatesModal.hidden = true;
    }

    if (btnUpdates) {
      const seen = localStorage.getItem(STORAGE_KEYS.seenUpdate);
      if (seen !== CHANGELOG[0].id) {
        btnUpdates.classList.add("has-new");
      }
      btnUpdates.addEventListener("click", openUpdates);
    }
    if (btnCloseUpdates) btnCloseUpdates.addEventListener("click", closeUpdates);
    if (updatesModal) {
      updatesModal.addEventListener("click", (e) => {
        if (e.target === updatesModal) closeUpdates();
      });
    }

    // --- Settings Modal ---
    function openSettings() {
      cfgFocus.value = config.focusMin;
      cfgShort.value = config.shortMin;
      cfgLong.value = config.longMin;
      cfgCycles.value = config.cyclesBeforeLong;
      cfgAutoStart.checked = config.autoStart;
      cfgAlarmSound.checked = config.alarmSound;
      settingsModal.hidden = false;
    }

    function closeSettings() {
      settingsModal.hidden = true;
    }

    btnSettings.addEventListener("click", openSettings);
    btnCloseSettings.addEventListener("click", closeSettings);
    settingsModal.addEventListener("click", (e) => {
      if (e.target === settingsModal) closeSettings();
    });

    btnTestAlarm.addEventListener("click", () => {
      radio.playAlarm();
    });

    settingsForm.addEventListener("submit", (e) => {
      e.preventDefault();
      config = {
        focusMin: Math.max(1, Math.min(120, Number(cfgFocus.value) || 25)),
        shortMin: Math.max(1, Math.min(60, Number(cfgShort.value) || 5)),
        longMin: Math.max(1, Math.min(90, Number(cfgLong.value) || 15)),
        cyclesBeforeLong: Math.max(2, Math.min(8, Number(cfgCycles.value) || 4)),
        autoStart: Boolean(cfgAutoStart.checked),
        alarmSound: Boolean(cfgAlarmSound.checked),
      };
      localStorage.setItem(STORAGE_KEYS.config, JSON.stringify(config));
      completedInCycle = Math.min(completedInCycle, config.cyclesBeforeLong - 1);
      switchMode(mode, false);
      closeSettings();
    });

    // --- Keyboard Shortcuts ---
    document.addEventListener("keydown", (e) => {
      const tag = document.activeElement && document.activeElement.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (updatesModal && !updatesModal.hidden) {
        if (e.key === "Escape") closeUpdates();
        return;
      }
      if (rankingModal && !rankingModal.hidden) {
        if (e.key === "Escape") closeRankingModal();
        return;
      }
      if (!recordModal.hidden) {
        if (e.key === "Escape") closeRecordModal();
        return;
      }
      if (!settingsModal.hidden) {
        if (e.key === "Escape") closeSettings();
        return;
      }

      if (mode !== "focus" && (e.code === "ArrowUp" || e.code === "KeyW")) {
        e.preventDefault();
        scene.jumpOrStartGame();
        return;
      }

      if (e.code === "Space") {
        e.preventDefault();
        if (isRunning) pauseTimer();
        else startTimer();
      } else if (e.key === "r" || e.key === "R") {
        switchMode(mode, false);
      } else if (e.key === "m" || e.key === "M") {
        radio.toggle();
        updateRadioUI();
      }
    });

    window.addEventListener("beforeunload", saveSession);

    // Initial render
    const shouldResumeTimer = restoreSession();
    applyLanguage(detectInitialLang(), false);
    if (shouldResumeTimer) {
      startTimer();
    }
    ranking.fetchRanking().then(({ entries, mode: rMode }) => renderRanking(entries, rMode));
    scene.start((bins) => radio.getSpectrum(bins));
  });
})();
