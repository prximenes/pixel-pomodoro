# 🍅 Pixel Pomodoro

Um aplicativo **Pomodoro em estilo pixel art** feito em **HTML, CSS e JavaScript puros** (sem frameworks e sem etapa de build), com rádio lo-fi/ambiente **100% livre de direitos autorais** sintetizada em tempo real via Web Audio API, cena animada em `<canvas>`, mini-game na pausa (**Cat Runner**) com suporte a ranking local ou global e 4 temas visuais (incluindo tema de Natal 🎄).

🌐 **Demo ao vivo:** [https://study.pedrorafael.dev](https://study.pedrorafael.dev)

---

## Como rodar localmente

```bash
git clone https://github.com/prximenes/pixel-pomodoro.git
cd pixel-pomodoro
python3 -m http.server 8000
```

Acesse `http://localhost:8000` no navegador.

---

## Ranking Global (Opcional)

Por padrão, o ranking do mini-game funciona em modo **LOCAL** (`localStorage`), sem precisar de nenhum backend.

Se quiser conectar um **Ranking Global** compartilhado entre visitantes, basta apontar `RANKING_API_URL` em `ranking.js` para qualquer endpoint REST de sua preferência (algumas sugestões gratuitas: **Cloudflare Workers + KV/D1**, **Supabase**, **Firebase Realtime Database/Firestore** ou um servidor próprio) seguindo o contrato:

- `GET` → retorna `{ "ok": true, "entries": [{ "name": "Nome", "score": 120, "date": "YYYY-MM-DD" }] }`
- `POST` → recebe `{ "name": "Nome", "score": 120 }` e retorna `{ "ok": true, "entries": [...] }` atualizado

---

## 1. Estrutura de Arquivos

| Arquivo | Responsabilidade |
| :--- | :--- |
| `index.html` | Marcação semântica da interface: barra superior (temas e configurações), cena pixel art, painel do timer, rádio com 5 canais + mixer ambiente, lista de missões e modal de configurações. |
| `styles.css` | Estilização pixel art com fontes retrô (`Press Start 2P` e `VT323`), botões táteis 8-bit, sliders customizados, responsividade e 3 temas via variáveis CSS (`data-theme`). |
| `audio.js` | Motor de áudio procedural (`PixelRadioEngine`) baseado na **Web Audio API**: 5 estações geradas em tempo real, 3 camadas de ambiente independentes, alarme 8-bit e `AnalyserNode` para o equalizador. |
| `scene.js` | Renderizador pixel art (`PixelSceneRenderer`) para dois `<canvas>`: a cena animada da mesa de estudos (`160×90`) e o equalizador de espectro (`128×28`). |
| `app.js` | Controlador principal: máquina de estados do Pomodoro, contagem precisa sem atraso de aba, persistência em `localStorage`, gerenciador de missões, atalhos de teclado e integração entre UI, `audio.js` e `scene.js`. |

---

## 2. Arquitetura e Fluxo de Dados

Os scripts são carregados com `defer` na ordem `audio.js` → `scene.js` → `app.js`, cada um encapsulado em uma IIFE (`(() => { ... })()`) para evitar poluir o escopo global, expondo apenas `window.PixelRadioEngine`, `window.PIXEL_STATIONS` e `window.PixelSceneRenderer`.

```text
index.html (UI + Eventos)
        │
        ▼
     app.js  ───────────────────────────────► localStorage (config, stats, tasks, theme)
    ├──► PixelRadioEngine (audio.js) ───────► Web Audio API (saída de som + FFT)
    └──► PixelSceneRenderer (scene.js) ◄────┘ getSpectrum(16) para o equalizador
```

---

## 3. Motor do Timer e Estado (`app.js`)

### Contagem sem drift (troca de abas)
Em vez de apenas decrementar `remainingSec--` a cada `setInterval` (que sofre *throttling* quando a aba fica em segundo plano), o timer armazena `endTimestamp = Date.now() + remainingSec * 1000` ao iniciar. A cada 250 ms, o tempo restante é recalculado por `(endTimestamp - Date.now()) / 1000`, mantendo precisão mesmo com a aba minimizada.

### Modos e Ciclos
- **Modos:** `focus` (padrão 25 min), `short` (5 min) e `long` (15 min).
- **Ciclos:** ao concluir `focus`, `completedInCycle` é incrementado. Quando atinge `config.cyclesBeforeLong` (padrão `4`), o ciclo zera e entra em `long`; caso contrário, entra em `short`.
- **Título da aba:** enquanto o timer está rodando, `document.title` exibe o contador ao vivo (ex.: `24:59 • Foco — Pixel Pomodoro`).

### Persistência (`localStorage`)

| Chave | Conteúdo |
| :--- | :--- |
| `pixel_pomodoro_cfg_v1` | Durações (`focusMin`, `shortMin`, `longMin`), `cyclesBeforeLong`, `autoStart`, `alarmSound`. |
| `pixel_pomodoro_stats_v1` | `{ date: "YYYY-MM-DD", completedToday: number }` — reseta automaticamente ao mudar de dia. |
| `pixel_pomodoro_tasks_v1` | Array de missões `{ id, text, done }`. |
| `pixel_pomodoro_theme_v1` | Tema ativo (`"lofi-night"`, `"cafe-warm"` ou `"gameboy"`). |

### Atalhos de Teclado
Desativados automaticamente quando o foco está em `<input>` ou `<textarea>`:
- `Espaço` — Iniciar / Pausar timer
- `R` — Resetar fase atual
- `M` — Ligar / Desligar rádio
- `Escape` — Fechar modal de configurações

---

## 4. Motor de Áudio Procedural (`audio.js`)

Todo o áudio é sintetizado localmente via **Web Audio API**, garantindo **0% de direitos autorais**, funcionamento offline e zero dependência de streams externos.

### Grafo de Áudio
```text
[Osciladores / Ruídos da Estação]
        │
        ▼
    musicGain ──► musicFilter (Low-pass) ──┬──────────────────────────► masterGain ──► analyser ──► destination
                                           └──► delayNode ──► delayFilter ──► delayWet ──▲
                                                    ▲               │
                                                    └─ delayFeedback┘

[Camadas Ambiente: Chuva / Vinil / Ruído Marrom] ─────────────────────► masterGain
[Alarme 8-bit (playAlarm)] ───────────────────────────────────────────► destination (toca mesmo com rádio desligada)
```

### Scheduler Musical
Para os canais musicais (`lofi`, `piano`, `chiptune`), um agendador (*lookahead scheduler*) roda a cada `45 ms` e agenda notas com `160 ms` de antecedência no relógio de alta precisão do `AudioContext` (`ctx.currentTime`), evitando engasgos de ritmo.

### Canais Disponíveis (`PIXEL_STATIONS`)

| ID | Canal | Técnica de Síntese |
| :--- | :--- | :--- |
| `lofi` | **CH 01 · Lo-Fi Chuva** | 75 BPM com *swing* leve nas semicolcheias; acordes jazz (`Fmaj7`, `Em7`, `Dm7`, `Cmaj7`) com timbre Rhodes (senoide + triângulo levemente desafinados), baixo senoidal e bateria suave (bumbo com queda de pitch, caixa e chimbal filtrados). |
| `piano` | **CH 02 · Piano Noite** | 62 BPM sem bateria; pads senoidais sustentados + arpejos de piano filtrado (`Am9 → Fmaj7 → Cmaj7 → G`) com delay ambiente. |
| `chiptune` | **CH 03 · 8-Bit Calmo** | 88 BPM; baixo em onda triangular + arpejos suaves em onda quadrada filtrada + melodia retrô. |
| `nature` | **CH 04 · Fogueira** | Sem notas musicais; ruído marrom grave contínuo (brasa) + estalos aleatórios de ruído branco com filtro *bandpass* (`triggerFirePop`). |
| `library` | **CH 05 · Biblioteca** | Sem notas musicais; *room tone* suave (ruído marrom + ar filtrado), tic-tac discreto de relógio de parede (1 Hz), folhear de páginas (`triggerPageTurn`) e traços leves de lápis no papel (`triggerPencilWrite`). |

### Camadas Ambiente Independentes
Ficam ativas em paralelo a qualquer estação enquanto a rádio está ligada:
- **Chuva (`rain`):** ruído branco com filtros *bandpass* (1050 Hz) + *lowpass* (2200 Hz).
- **Vinil (`vinyl`):** ruído *highpass* (2800 Hz) + estalos esporádicos (`triggerCrackle`).
- **Ruído Marrom (`brown`):** buffer de ruído marrom integrado com filtro *lowpass* (340 Hz).

### Como adicionar um novo canal
1. Adicione o botão `<button class="pixel-btn station-btn" data-station="meu_canal">` na `.station-grid` em `index.html`.
2. Registre o canal no objeto `STATIONS` em `audio.js`.
3. Implemente a síntese:
   - Se for **musical**, adicione um ramo em `scheduleStep()` e `getStepDuration()`.
   - Se for **ambiente contínuo**, crie métodos `setup...()` / `teardown...()` e chame-os em `setStation()`, `start()` e `stop()`.

---

## 5. Cena Pixel Art e Equalizador (`scene.js`)

- **Canvas da Cena (`#pixelScene`, `160×90`):** desenhado em baixa resolução com `ctx.imageSmoothingEnabled = false` e ampliado via CSS (`image-rendering: pixelated`) para manter pixels nítidos. Atualiza em ~9 FPS (`110 ms` por quadro) para dar ritmo clássico de animação 8-bit.
- **Reatividade ao Estado (`scene.setState(...)`):**
  - `theme`: troca toda a paleta de cores (`PALETTES["lofi-night" | "cafe-warm" | "gameboy"]`).
  - `mode`: em foco exibe a mesa de estudos completa; em pausa (`short`/`long`), o cenário vira um **mini-game estilo Chrome Dino** com o gatinho correndo pela mesa e pulando xícaras, pilhas de livros e vasinhos (clique/toque no canvas ou `↑`/`W`, com recorde salvo em `pixel_pomodoro_hi_v1` e efeitos sonoros 8-bit).
  - `isRunning`: alterna o cursor piscante no monitor durante o foco.
  - `radioPlaying`: acende o LED do rádio na mesa e faz notas musicais subirem.
  - `rainLevel`: desenha gotas de chuva caindo na janela proporcionalmente ao slider de chuva.
- **Equalizador (`#eqCanvas`, `128×28`):** lê 16 bandas de frequência do `AnalyserNode` via `radio.getSpectrum(16)` e desenha barras segmentadas em blocos de 3 px.

---

## 6. Temas e Estilo Pixel Art (`styles.css`)

Os 4 temas são controlados pelo atributo `data-theme` no `<html>`:
- `lofi-night` (padrão) — tons índigo/violeta noturnos com acentos coral e amarelo.
- `cafe-warm` — tons café/marrom quente com acentos terracota e dourado.
- `gameboy` — paleta clássica de 4 tons de verde oliva (`#0f380f`, `#306230`, `#8bac0f`, `#9bbc0f`).
- `christmas` — clima natalino em verde-pinheiro, vermelho e dourado, com neve na janela, pisca-pisca, mini árvore de Natal, gorro de Papai Noel no gatinho e caixas de presente no mini-game.

O efeito 3D retrô dos painéis e botões usa `border` sólida + múltiplas `box-shadow` sem desfoque (`inset` para luz/sombra interna e deslocamento rígido para sombra projetada), com `transform: translateY(3px)` no estado `:active`.

---

## Desenvolvimento Assistido por IA

Este projeto foi desenvolvido com auxílio de Inteligência Artificial utilizando o **Google Antigravity** com o modelo **Gemini 4 Neon**, sob direção, revisão e testes humanos.

---

## Licença

Distribuído sob a licença **MIT**. Veja [`LICENSE`](LICENSE) para mais detalhes.
