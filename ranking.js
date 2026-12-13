(() => {
  "use strict";

  // Opcional: informe a URL de uma API REST própria para ativar o Ranking Global
  // (ex.: Cloudflare Workers + KV, Supabase, Firebase, Node/Express, etc.).
  // Contrato esperado:
  //   GET  -> { ok: true, entries: [{ name, score, date }] }
  //   POST -> body { name, score } -> retorna { ok: true, entries: [...] }
  // Deixe vazio ("") para usar apenas o modo LOCAL (localStorage).
  const RANKING_API_URL = "";

  const LOCAL_KEY = "pixel_pomodoro_ranking_v1";
  const PLAYER_NAME_KEY = "pixel_pomodoro_player_v1";
  const MAX_ENTRIES = 10;

  function loadLocal() {
    try {
      const raw = localStorage.getItem(LOCAL_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveLocal(entries) {
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(entries.slice(0, MAX_ENTRIES)));
    } catch (_) {}
  }

  function sortAndTrim(entries) {
    return entries
      .slice()
      .sort((a, b) => b.score - a.score || (a.date < b.date ? -1 : 1))
      .slice(0, MAX_ENTRIES);
  }

  class PixelRankingClient {
    constructor() {
      this.entries = loadLocal();
      this.mode = RANKING_API_URL ? "global" : "local";
    }

    getSavedPlayerName() {
      try {
        return localStorage.getItem(PLAYER_NAME_KEY) || "";
      } catch (_) {
        return "";
      }
    }

    savePlayerName(name) {
      try {
        localStorage.setItem(PLAYER_NAME_KEY, name);
      } catch (_) {}
    }

    async fetchRanking() {
      if (!RANKING_API_URL) {
        this.mode = "local";
        this.entries = loadLocal();
        return { entries: this.entries, mode: this.mode };
      }

      try {
        const res = await fetch(RANKING_API_URL, { method: "GET", cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (data && Array.isArray(data.entries)) {
          this.entries = data.entries;
          this.mode = "global";
          saveLocal(this.entries);
          return { entries: this.entries, mode: this.mode };
        }
      } catch (_) {
        this.mode = "local";
        this.entries = loadLocal();
      }
      return { entries: this.entries, mode: this.mode };
    }

    qualifies(score) {
      const s = Math.floor(Number(score) || 0);
      if (s <= 0) return false;
      if (this.entries.length < MAX_ENTRIES) return true;
      return s > this.entries[this.entries.length - 1].score;
    }

    async submitScore(rawName, rawScore) {
      const name = String(rawName || "").trim().slice(0, 14);
      const score = Math.floor(Number(rawScore) || 0);
      if (!name || score <= 0) {
        return { ok: false, error: "Informe um nome válido.", entries: this.entries, mode: this.mode };
      }

      this.savePlayerName(name);

      if (RANKING_API_URL) {
        try {
          const res = await fetch(RANKING_API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, score }),
          });
          const data = await res.json();
          if (res.ok && data && data.ok && Array.isArray(data.entries)) {
            this.entries = data.entries;
            this.mode = "global";
            saveLocal(this.entries);
            return { ok: true, entries: this.entries, mode: this.mode };
          }
          if (data && data.error) {
            return { ok: false, error: data.error, entries: this.entries, mode: this.mode };
          }
        } catch (_) {
          // Fallback para local se a API estiver indisponível
        }
      }

      const today = new Date().toISOString().slice(0, 10);
      this.entries = sortAndTrim([...this.entries, { name, score, date: today }]);
      this.mode = "local";
      saveLocal(this.entries);
      return { ok: true, entries: this.entries, mode: this.mode };
    }
  }

  window.PixelRankingClient = PixelRankingClient;
})();
