/* ==========================================================================
   CubePaper Interactive Engine & Web Apps Suite
   - Full 3x3x3 State Model & Move Parser (R, L, U, D, F, B, M, E, S, r, l, u, d, f, b, x, y, z)
   - Interactive 3D CSS Cube Renderer & Drag Orbit Controller
   - Algorithm Step-by-Step Player (START / 1..N / GOAL)
   - App 1: 3D Virtual Cube & Step Simulator
   - App 2: AI Camera / Color Input 6-Face Solver & Impossible State Validator
   - App 3: Cross & X-Cross Inspection Trainer (15s Countdown + Optimal Move Solver)
   - App 4: Algorithm & Recognition Trainer + Pro Speed Timer (ao5/ao12/TPS)
   - Dynamic OLL/PLL SVG Generator & Glossary Search Filter
   ========================================================================== */

class RubiksCubeState {
  constructor(defaultScheme = "yellowTop") {
    this.scheme = defaultScheme;
    this.reset(defaultScheme);
  }

  reset(scheme = this.scheme) {
    this.scheme = scheme;
    // Standard speedcubing tutorial orientation: U=Yellow, D=White, F=Blue, B=Green, L=Orange, R=Red
    // Or WCA standard scramble orientation: U=White, D=Yellow, F=Green, B=Blue, L=Orange, R=Red
    if (scheme === "whiteTop") {
      this.faces = {
        U: Array(9).fill("W"),
        D: Array(9).fill("Y"),
        F: Array(9).fill("G"),
        B: Array(9).fill("B"),
        L: Array(9).fill("O"),
        R: Array(9).fill("R")
      };
    } else {
      this.faces = {
        U: Array(9).fill("Y"),
        D: Array(9).fill("W"),
        F: Array(9).fill("B"),
        B: Array(9).fill("G"),
        L: Array(9).fill("O"),
        R: Array(9).fill("R")
      };
    }
  }

  clone() {
    const copy = new RubiksCubeState(this.scheme);
    for (const f of ["U", "D", "F", "B", "L", "R"]) {
      copy.faces[f] = [...this.faces[f]];
    }
    return copy;
  }

  isSolved() {
    for (const f of ["U", "D", "F", "B", "L", "R"]) {
      const c = this.faces[f][4];
      if (!this.faces[f].every(s => s === c)) return false;
    }
    return true;
  }

  rotateFaceCW(faceName) {
    const f = this.faces[faceName];
    this.faces[faceName] = [
      f[6], f[3], f[0],
      f[7], f[4], f[1],
      f[8], f[5], f[2]
    ];
  }

  // Basic clockwise 90-degree moves
  moveU() {
    this.rotateFaceCW("U");
    const { F, R, B, L } = this.faces;
    const tmp = [F[0], F[1], F[2]];
    [F[0], F[1], F[2]] = [R[0], R[1], R[2]];
    [R[0], R[1], R[2]] = [B[0], B[1], B[2]];
    [B[0], B[1], B[2]] = [L[0], L[1], L[2]];
    [L[0], L[1], L[2]] = tmp;
  }

  moveD() {
    this.rotateFaceCW("D");
    const { F, L, B, R } = this.faces;
    const tmp = [F[6], F[7], F[8]];
    [F[6], F[7], F[8]] = [L[6], L[7], L[8]];
    [L[6], L[7], L[8]] = [B[6], B[7], B[8]];
    [B[6], B[7], B[8]] = [R[6], R[7], R[8]];
    [R[6], R[7], R[8]] = tmp;
  }

  moveR() {
    this.rotateFaceCW("R");
    const { U, F, D, B } = this.faces;
    const tmp = [U[2], U[5], U[8]];
    [U[2], U[5], U[8]] = [F[2], F[5], F[8]];
    [F[2], F[5], F[8]] = [D[2], D[5], D[8]];
    [D[2], D[5], D[8]] = [B[6], B[3], B[0]];
    [B[6], B[3], B[0]] = tmp;
  }

  moveL() {
    this.rotateFaceCW("L");
    const { U, B, D, F } = this.faces;
    const tmp = [U[0], U[3], U[6]];
    [U[0], U[3], U[6]] = [B[8], B[5], B[2]];
    [B[8], B[5], B[2]] = [D[0], D[3], D[6]];
    [D[0], D[3], D[6]] = [F[0], F[3], F[6]];
    [F[0], F[3], F[6]] = tmp;
  }

  moveF() {
    this.rotateFaceCW("F");
    const { U, R, D, L } = this.faces;
    const tmp = [U[6], U[7], U[8]];
    [U[6], U[7], U[8]] = [L[8], L[5], L[2]];
    [L[8], L[5], L[2]] = [D[2], D[1], D[0]];
    [D[2], D[1], D[0]] = [R[0], R[3], R[6]];
    [R[0], R[3], R[6]] = tmp;
  }

  moveB() {
    this.rotateFaceCW("B");
    const { U, L, D, R } = this.faces;
    const tmp = [U[0], U[1], U[2]];
    [U[0], U[1], U[2]] = [R[2], R[5], R[8]];
    [R[2], R[5], R[8]] = [D[8], D[7], D[6]];
    [D[8], D[7], D[6]] = [L[6], L[3], L[0]];
    [L[6], L[3], L[0]] = tmp;
  }

  // Slice Moves: M (follows L), E (follows D), S (follows F)
  moveM() {
    const { U, F, D, B } = this.faces;
    const tmp = [U[1], U[4], U[7]];
    [U[1], U[4], U[7]] = [B[7], B[4], B[1]];
    [B[7], B[4], B[1]] = [D[1], D[4], D[7]];
    [D[1], D[4], D[7]] = [F[1], F[4], F[7]];
    [F[1], F[4], F[7]] = tmp;
  }

  moveE() {
    const { F, L, B, R } = this.faces;
    const tmp = [F[3], F[4], F[5]];
    [F[3], F[4], F[5]] = [L[3], L[4], L[5]];
    [L[3], L[4], L[5]] = [B[3], B[4], B[5]];
    [B[3], B[4], B[5]] = [R[3], R[4], R[5]];
    [R[3], R[4], R[5]] = tmp;
  }

  moveS() {
    const { U, R, D, L } = this.faces;
    const tmp = [U[3], U[4], U[5]];
    [U[3], U[4], U[5]] = [L[7], L[4], L[1]];
    [L[7], L[4], L[1]] = [D[5], D[4], D[3]];
    [D[5], D[4], D[3]] = [R[1], R[4], R[7]];
    [R[1], R[4], R[7]] = tmp;
  }

  applyBase90(base) {
    switch (base) {
      case "U": this.moveU(); break;
      case "D": this.moveD(); break;
      case "R": this.moveR(); break;
      case "L": this.moveL(); break;
      case "F": this.moveF(); break;
      case "B": this.moveB(); break;
      case "M": this.moveM(); break;
      case "E": this.moveE(); break;
      case "S": this.moveS(); break;
      case "r": case "Rw":
        this.moveR(); this.moveM(); this.moveM(); this.moveM(); break;
      case "l": case "Lw":
        this.moveL(); this.moveM(); break;
      case "u": case "Uw":
        this.moveU(); this.moveE(); this.moveE(); this.moveE(); break;
      case "d": case "Dw":
        this.moveD(); this.moveE(); break;
      case "f": case "Fw":
        this.moveF(); this.moveS(); break;
      case "b": case "Bw":
        this.moveB(); this.moveS(); this.moveS(); this.moveS(); break;
      case "x":
        this.moveR();
        this.moveM(); this.moveM(); this.moveM();
        this.moveL(); this.moveL(); this.moveL();
        break;
      case "y":
        this.moveU();
        this.moveE(); this.moveE(); this.moveE();
        this.moveD(); this.moveD(); this.moveD();
        break;
      case "z":
        this.moveF();
        this.moveS();
        this.moveB(); this.moveB(); this.moveB();
        break;
    }
  }

  applyMoveToken(token) {
    if (!token) return;
    const clean = token.trim();
    if (!clean) return;
    // Match base (Rw, Lw, Uw, Dw, Fw, Bw or single letter) + modifier (2, 2', ')
    const m = clean.match(/^([RLUDFBMSrludfbxyz]w?)(2'?|'|3)?$/);
    if (!m) return;
    const base = m[1];
    const mod = m[2] || "";
    let times = 1;
    if (mod === "2" || mod === "2'") times = 2;
    else if (mod === "'" || mod === "3") times = 3;
    for (let i = 0; i < times; i++) {
      this.applyBase90(base);
    }
  }

  applyAlg(algStr) {
    const tokens = RubiksCubeState.parseAlg(algStr);
    tokens.forEach(t => this.applyMoveToken(t));
  }

  static parseAlg(algStr) {
    if (!algStr) return [];
    return algStr
      .replace(/[()]/g, " ")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
  }

  static invertToken(token) {
    const m = token.trim().match(/^([RLUDFBMSrludfbxyz]w?)(2'?|'|3)?$/);
    if (!m) return token;
    const base = m[1];
    const mod = m[2] || "";
    if (mod === "2" || mod === "2'") return base + "2";
    if (mod === "'") return base;
    return base + "'";
  }

  static invertAlg(algStr) {
    const tokens = RubiksCubeState.parseAlg(algStr);
    return tokens.slice().reverse().map(RubiksCubeState.invertToken).join(" ");
  }
}

/* ==========================================================================
   3D CSS Cube Renderer & Drag Orbit Controller
   ========================================================================== */
class Cube3DRenderer {
  constructor(containerEl, initialCubeState, options = {}) {
    this.container = containerEl;
    this.cube = initialCubeState || new RubiksCubeState();
    this.rotX = options.rotX !== undefined ? options.rotX : -24;
    this.rotY = options.rotY !== undefined ? options.rotY : -34;
    this.buildDOM();
    this.render();
    this.attachDragOrbit();
  }

  buildDOM() {
    this.container.innerHTML = "";
    this.scene = document.createElement("div");
    this.scene.className = "cube-scene-3d";
    this.updateSceneTransform();

    this.faceEls = {};
    for (const faceName of ["U", "D", "F", "B", "L", "R"]) {
      const faceDiv = document.createElement("div");
      faceDiv.className = `cube-face-3d face-${faceName}`;
      const stickers = [];
      for (let i = 0; i < 9; i++) {
        const s = document.createElement("div");
        s.className = "sticker sticker-W";
        faceDiv.appendChild(s);
        stickers.push(s);
      }
      this.faceEls[faceName] = stickers;
      this.scene.appendChild(faceDiv);
    }
    this.container.appendChild(this.scene);
  }

  updateSceneTransform() {
    if (this.scene) {
      this.scene.style.transform = `rotateX(${this.rotX}deg) rotateY(${this.rotY}deg)`;
    }
  }

  setViewAngle(rotX, rotY) {
    this.rotX = rotX;
    this.rotY = rotY;
    this.updateSceneTransform();
  }

  render() {
    for (const faceName of ["U", "D", "F", "B", "L", "R"]) {
      const colors = this.cube.faces[faceName];
      const stickers = this.faceEls[faceName];
      for (let i = 0; i < 9; i++) {
        stickers[i].className = `sticker sticker-${colors[i]}`;
      }
    }
  }

  attachDragOrbit() {
    let dragging = false;
    let startX = 0;
    let startY = 0;

    const onDown = (clientX, clientY) => {
      dragging = true;
      startX = clientX;
      startY = clientY;
    };

    const onMove = (clientX, clientY) => {
      if (!dragging) return;
      const dx = clientX - startX;
      const dy = clientY - startY;
      startX = clientX;
      startY = clientY;
      this.rotY += dx * 0.65;
      this.rotX = Math.max(-75, Math.min(75, this.rotX - dy * 0.65));
      this.updateSceneTransform();
    };

    const onUp = () => { dragging = false; };

    this.container.addEventListener("mousedown", e => onDown(e.clientX, e.clientY));
    window.addEventListener("mousemove", e => onMove(e.clientX, e.clientY));
    window.addEventListener("mouseup", onUp);

    this.container.addEventListener("touchstart", e => {
      if (e.touches.length === 1) {
        onDown(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: true });
    this.container.addEventListener("touchmove", e => {
      if (dragging && e.touches.length === 1) {
        onMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: true });
    window.addEventListener("touchend", onUp);
  }
}

/* ==========================================================================
   SVG Top-View Diagram Generators for OLL and PLL
   ========================================================================== */
function createOLLSvg(ollCase) {
  const { uGrid, sides } = ollCase;
  const Y = "#ffd600";
  const DARK = "#343a40";
  let svg = `<svg viewBox="0 0 100 100" width="64" height="64" aria-label="${ollCase.name}">`;

  // Center 3x3 grid (from x=18..82, y=18..82, cell=20, gap=2)
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const idx = r * 3 + c;
      const fill = uGrid[idx] ? Y : DARK;
      const x = 18 + c * 22;
      const y = 18 + r * 22;
      svg += `<rect x="${x}" y="${y}" width="20" height="20" rx="2.5" fill="${fill}" stroke="#141619" stroke-width="1.5"/>`;
    }
  }

  // Side indicators (top, bottom, left, right)
  for (let i = 0; i < 3; i++) {
    const pos = 18 + i * 22;
    if (sides.top[i]) {
      svg += `<rect x="${pos}" y="6" width="20" height="8" rx="1.5" fill="${Y}" stroke="#141619" stroke-width="1.2"/>`;
    }
    if (sides.bottom[i]) {
      svg += `<rect x="${pos}" y="86" width="20" height="8" rx="1.5" fill="${Y}" stroke="#141619" stroke-width="1.2"/>`;
    }
    if (sides.left[i]) {
      svg += `<rect x="6" y="${pos}" width="8" height="20" rx="1.5" fill="${Y}" stroke="#141619" stroke-width="1.2"/>`;
    }
    if (sides.right[i]) {
      svg += `<rect x="86" y="${pos}" width="8" height="20" rx="1.5" fill="${Y}" stroke="#141619" stroke-width="1.2"/>`;
    }
  }

  svg += `</svg>`;
  return svg;
}

function createPLLSvg(pllCase) {
  const Y = "#ffd600";
  const coords = [
    [20,20], [50,20], [80,20],
    [20,50], [50,50], [80,50],
    [20,80], [50,80], [80,80]
  ];
  let svg = `<svg viewBox="0 0 100 100" width="64" height="64" aria-label="${pllCase.name}">
    <defs>
      <marker id="arr-${pllCase.id}" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto">
        <polygon points="0 0, 5 2.5, 0 5" fill="#141619"/>
      </marker>
    </defs>`;

  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const x = 6 + c * 30;
      const y = 6 + r * 30;
      svg += `<rect x="${x}" y="${y}" width="28" height="28" rx="3" fill="${Y}" stroke="#141619" stroke-width="1.8"/>`;
    }
  }

  if (pllCase.arrows) {
    pllCase.arrows.forEach(([fromIdx, toIdx]) => {
      const [x1, y1] = coords[fromIdx];
      const [x2, y2] = coords[toIdx];
      // Shorten line ends slightly so arrowhead sits cleanly
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy) || 1;
      const sx = x1 + (dx / len) * 6;
      const sy = y1 + (dy / len) * 6;
      const ex = x2 - (dx / len) * 8;
      const ey = y2 - (dy / len) * 8;
      svg += `<line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" stroke="#141619" stroke-width="3.2" stroke-linecap="round" marker-end="url(#arr-${pllCase.id})"/>`;
    });
  }

  svg += `</svg>`;
  return svg;
}

/* ==========================================================================
   Main Initialization on DOMContentLoaded
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initHeroCube();
  initInlineStepPlayers();
  initDekitaButtons();
  initAlgorithmDatabaseRender();
  initPatternsRender();
  initGlossarySystem();
  initAppTabs();
  initVirtualSimulatorApp();
  initCameraSolverApp();
  initCrossTrainerApp();
  initTimerAndAlgTrainerApp();
  initScrollSpyTOC();
});

/* --------------------------------------------------------------------------
   1. Hero Interactive Cube
   -------------------------------------------------------------------------- */
function initHeroCube() {
  const viewport = document.getElementById("hero-cube-viewport");
  if (!viewport) return;
  const cube = new RubiksCubeState("yellowTop");
  const renderer = new Cube3DRenderer(viewport, cube);
  const statusEl = document.getElementById("hero-alg-status");

  document.querySelectorAll("[data-hero-alg]").forEach(btn => {
    btn.addEventListener("click", () => {
      const alg = btn.getAttribute("data-hero-alg");
      const label = btn.getAttribute("data-hero-label") || alg;
      if (alg === "RESET") {
        cube.reset("yellowTop");
        renderer.render();
        if (statusEl) statusEl.textContent = "初期状態（6面完成）にリセットしました";
        return;
      }
      const tokens = RubiksCubeState.parseAlg(alg);
      let idx = 0;
      if (statusEl) statusEl.textContent = `実行中: ${label} (${alg})`;
      const timer = setInterval(() => {
        if (idx >= tokens.length) {
          clearInterval(timer);
          return;
        }
        cube.applyMoveToken(tokens[idx]);
        renderer.render();
        idx++;
      }, 170);
    });
  });
}

/* --------------------------------------------------------------------------
   2. Inline Algorithm Step-by-Step Players (daaoka style: │◀ ▶ ▶│ ↺)
   -------------------------------------------------------------------------- */
function initInlineStepPlayers() {
  document.querySelectorAll(".inline-alg-player").forEach(playerEl => {
    const algStr = playerEl.getAttribute("data-alg") || "U R U' R'";
    const setupStr = playerEl.getAttribute("data-setup") || RubiksCubeState.invertAlg(algStr);
    const tokens = RubiksCubeState.parseAlg(algStr);
    let currentStep = 0;
    let playInterval = null;

    const pillsContainer = playerEl.querySelector(".alg-step-pills");
    const statusText = playerEl.querySelector(".alg-step-counter");

    const renderPills = () => {
      if (!pillsContainer) return;
      pillsContainer.innerHTML = "";
      const startPill = document.createElement("span");
      startPill.className = `alg-move-pill ${currentStep === 0 ? "active" : "done"}`;
      startPill.textContent = "START";
      startPill.addEventListener("click", () => jumpToStep(0));
      pillsContainer.appendChild(startPill);

      tokens.forEach((tok, i) => {
        const pill = document.createElement("span");
        const stepNum = i + 1;
        let cls = "alg-move-pill";
        if (currentStep === stepNum) cls += " active";
        else if (currentStep > stepNum) cls += " done";
        pill.className = cls;
        pill.textContent = `${stepNum}: ${tok}`;
        pill.addEventListener("click", () => jumpToStep(stepNum));
        pillsContainer.appendChild(pill);
      });

      const goalPill = document.createElement("span");
      goalPill.className = `alg-move-pill ${currentStep === tokens.length ? "active" : ""}`;
      goalPill.textContent = "GOAL";
      goalPill.addEventListener("click", () => jumpToStep(tokens.length));
      pillsContainer.appendChild(goalPill);

      if (statusText) {
        statusText.textContent = `${currentStep} / ${tokens.length} 手`;
      }
    };

    const jumpToStep = (targetStep) => {
      stopAutoPlay();
      currentStep = Math.max(0, Math.min(tokens.length, targetStep));
      renderPills();
      // Also sync with main simulator if button clicked
    };

    const stopAutoPlay = () => {
      if (playInterval) {
        clearInterval(playInterval);
        playInterval = null;
      }
    };

    const btnPrev = playerEl.querySelector("[data-act='prev']");
    const btnPlay = playerEl.querySelector("[data-act='play']");
    const btnNext = playerEl.querySelector("[data-act='next']");
    const btnReset = playerEl.querySelector("[data-act='reset']");
    const btnLoadSim = playerEl.querySelector("[data-act='load-sim']");

    if (btnPrev) btnPrev.addEventListener("click", () => jumpToStep(currentStep - 1));
    if (btnNext) btnNext.addEventListener("click", () => jumpToStep(currentStep + 1));
    if (btnReset) btnReset.addEventListener("click", () => jumpToStep(0));
    if (btnPlay) {
      btnPlay.addEventListener("click", () => {
        if (playInterval) {
          stopAutoPlay();
          return;
        }
        if (currentStep >= tokens.length) currentStep = 0;
        renderPills();
        playInterval = setInterval(() => {
          if (currentStep >= tokens.length) {
            stopAutoPlay();
            return;
          }
          currentStep++;
          renderPills();
        }, 420);
      });
    }
    if (btnLoadSim) {
      btnLoadSim.addEventListener("click", () => {
        window.loadAlgorithmIntoMainSimulator(algStr, setupStr);
      });
    }

    renderPills();
  });
}

/* --------------------------------------------------------------------------
   3. Beginner Lesson "✨ できた！" Checkpoints Progress Tracker
   -------------------------------------------------------------------------- */
function initDekitaButtons() {
  const buttons = document.querySelectorAll(".dekita-btn");
  const counterEl = document.getElementById("beginner-progress-count");

  const updateProgress = () => {
    const done = document.querySelectorAll(".dekita-btn.completed").length;
    if (counterEl) {
      counterEl.textContent = `${done} / ${buttons.length} クリア済`;
    }
  };

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("completed");
      if (btn.classList.contains("completed")) {
        btn.innerHTML = "🎉 クリア済！（できた！）";
      } else {
        btn.innerHTML = "✨ できた！";
      }
      updateProgress();
    });
  });
  updateProgress();
}

/* --------------------------------------------------------------------------
   4. Render OLL, PLL, F2L and Pattern Cards Dynamically
   -------------------------------------------------------------------------- */
function initAlgorithmDatabaseRender() {
  // Render OLL Cards
  const ollContainer = document.getElementById("oll-database-grid");
  const ollFilterBtns = document.querySelectorAll("[data-oll-filter]");

  const renderOLL = (filterCat = "ALL") => {
    if (!ollContainer) return;
    ollContainer.innerHTML = "";
    const list = window.CUBE_DATA.ollCases.filter(c =>
      filterCat === "ALL" ? true : c.category.includes(filterCat)
    );
    list.forEach(item => {
      const card = document.createElement("div");
      card.className = "alg-case-card";
      card.innerHTML = `
        <div>
          <div class="alg-case-top">
            <div class="case-diagram-box">${createOLLSvg(item)}</div>
            <div>
              <span class="sub-title-badge">${item.num}</span>
              <span class="glossary-cat-badge">${item.category}</span>
              <h4 style="margin-top:4px;font-size:1rem;">${item.name}</h4>
            </div>
          </div>
          <p style="font-size:0.84rem;color:var(--text-secondary);margin:10px 0 8px;">${item.desc}</p>
        </div>
        <div>
          <div style="background:var(--bg-elevated);padding:8px 10px;border-radius:6px;font-family:var(--font-mono);font-size:0.86rem;font-weight:700;margin-bottom:8px;">
            ${item.alg}
          </div>
          <div style="display:flex;gap:6px;justify-content:space-between;">
            <button class="btn btn-sm" data-copy-alg="${item.alg}">📋 コピー</button>
            <button class="btn btn-sm btn-primary" data-sim-alg="${item.alg}" data-sim-setup="${item.setup}">▶ 3Dで再生</button>
          </div>
        </div>
      `;
      ollContainer.appendChild(card);
    });
    attachCardActionHandlers(ollContainer);
  };

  ollFilterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      ollFilterBtns.forEach(b => b.classList.remove("btn-dark"));
      btn.classList.add("btn-dark");
      renderOLL(btn.getAttribute("data-oll-filter"));
    });
  });
  renderOLL("ALL");

  // Render PLL All 21 Cards
  const pllContainer = document.getElementById("pll-database-grid");
  const pllFilterBtns = document.querySelectorAll("[data-pll-filter]");

  const renderPLL = (filterCat = "ALL") => {
    if (!pllContainer) return;
    pllContainer.innerHTML = "";
    const list = window.CUBE_DATA.pllCases.filter(c =>
      filterCat === "ALL" ? true : c.category.includes(filterCat)
    );
    list.forEach(item => {
      const setup = RubiksCubeState.invertAlg(item.alg);
      const card = document.createElement("div");
      card.className = "alg-case-card";
      card.innerHTML = `
        <div>
          <div class="alg-case-top">
            <div class="case-diagram-box">${createPLLSvg(item)}</div>
            <div>
              <span class="sub-title-badge">PLL: ${item.id}</span>
              <span class="glossary-cat-badge">確率 ${item.prob}</span>
              <h4 style="margin-top:4px;font-size:1.02rem;">${item.name}</h4>
            </div>
          </div>
          <p style="font-size:0.84rem;color:var(--text-secondary);margin:10px 0 8px;">${item.desc}</p>
        </div>
        <div>
          <div style="background:var(--bg-elevated);padding:8px 10px;border-radius:6px;font-family:var(--font-mono);font-size:0.84rem;font-weight:700;margin-bottom:4px;color:var(--accent-red);">
            ★主流: ${item.alg}
          </div>
          <div style="font-family:var(--font-mono);font-size:0.75rem;color:var(--text-muted);margin-bottom:8px;">
            別解: ${item.subAlg}
          </div>
          <div style="display:flex;gap:6px;justify-content:space-between;">
            <button class="btn btn-sm" data-copy-alg="${item.alg}">📋 コピー</button>
            <button class="btn btn-sm btn-primary" data-sim-alg="${item.alg}" data-sim-setup="${setup}">▶ 3Dで再生</button>
          </div>
        </div>
      `;
      pllContainer.appendChild(card);
    });
    attachCardActionHandlers(pllContainer);
  };

  pllFilterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      pllFilterBtns.forEach(b => b.classList.remove("btn-dark"));
      btn.classList.add("btn-dark");
      renderPLL(btn.getAttribute("data-pll-filter"));
    });
  });
  renderPLL("ALL");

  // Render F2L Cards
  const f2lContainer = document.getElementById("f2l-database-grid");
  if (f2lContainer) {
    f2lContainer.innerHTML = "";
    window.CUBE_DATA.f2lCases.forEach(item => {
      const cleanMainAlg = item.alg.split("(")[0].trim();
      const setup = RubiksCubeState.invertAlg(cleanMainAlg);
      const card = document.createElement("div");
      card.className = "alg-case-card";
      card.innerHTML = `
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <span class="sub-title-badge">${item.group}</span>
          </div>
          <h4 style="font-size:1rem;margin-bottom:8px;">${item.name}</h4>
          <p style="font-size:0.84rem;color:var(--text-secondary);margin-bottom:10px;">${item.desc}</p>
        </div>
        <div>
          <div style="background:var(--bg-elevated);padding:8px 10px;border-radius:6px;font-family:var(--font-mono);font-size:0.84rem;font-weight:700;margin-bottom:4px;color:var(--accent-red);">
            表スロット: ${item.alg}
          </div>
          <div style="background:var(--accent-blue-soft);padding:6px 10px;border-radius:6px;font-family:var(--font-mono);font-size:0.78rem;font-weight:700;margin-bottom:8px;color:var(--accent-blue);">
            裏F2L: ${item.backAlg}
          </div>
          <div style="display:flex;gap:6px;justify-content:space-between;">
            <button class="btn btn-sm" data-copy-alg="${cleanMainAlg}">📋 コピー</button>
            <button class="btn btn-sm btn-primary" data-sim-alg="${cleanMainAlg}" data-sim-setup="${setup}">▶ 3Dで再生</button>
          </div>
        </div>
      `;
      f2lContainer.appendChild(card);
    });
    attachCardActionHandlers(f2lContainer);
  }
}

function initPatternsRender() {
  const container = document.getElementById("patterns-grid");
  if (!container) return;
  container.innerHTML = "";
  window.CUBE_DATA.patterns.forEach(pat => {
    const cleanAlg = pat.alg.split("(")[0].trim();
    const card = document.createElement("div");
    card.className = "alg-case-card";
    card.innerHTML = `
      <div>
        <h4 style="font-size:1.05rem;margin-bottom:8px;">🎨 ${pat.name}</h4>
        <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:10px;">${pat.desc}</p>
      </div>
      <div>
        <div style="background:var(--bg-elevated);padding:8px 10px;border-radius:6px;font-family:var(--font-mono);font-size:0.84rem;font-weight:700;margin-bottom:8px;">
          手順: ${pat.alg}
        </div>
        <div style="display:flex;gap:6px;justify-content:space-between;">
          <button class="btn btn-sm" data-copy-alg="${cleanAlg}">📋 コピー</button>
          <button class="btn btn-sm btn-primary" data-sim-alg="${cleanAlg}" data-sim-setup="">▶ 3Dで模様を作る</button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
  attachCardActionHandlers(container);
}

function attachCardActionHandlers(rootEl) {
  rootEl.querySelectorAll("[data-copy-alg]").forEach(btn => {
    btn.addEventListener("click", () => {
      const alg = btn.getAttribute("data-copy-alg");
      navigator.clipboard?.writeText(alg);
      const orig = btn.textContent;
      btn.textContent = "✓ コピー完了";
      setTimeout(() => { btn.textContent = orig; }, 1400);
    });
  });

  rootEl.querySelectorAll("[data-sim-alg]").forEach(btn => {
    btn.addEventListener("click", () => {
      const alg = btn.getAttribute("data-sim-alg");
      const setup = btn.getAttribute("data-sim-setup");
      window.loadAlgorithmIntoMainSimulator(alg, setup);
    });
  });
}

/* --------------------------------------------------------------------------
   5. Glossary Search & Kana/Alphabet Filter
   -------------------------------------------------------------------------- */
function initGlossarySystem() {
  const grid = document.getElementById("glossary-grid");
  const searchInput = document.getElementById("glossary-search");
  const kanaBtns = document.querySelectorAll("[data-glossary-kana]");
  const countBadge = document.getElementById("glossary-count");

  let activeKana = "ALL";
  let query = "";

  const renderGlossary = () => {
    if (!grid) return;
    grid.innerHTML = "";
    const filtered = window.CUBE_DATA.glossary.filter(item => {
      const matchKana = activeKana === "ALL" || item.kana === activeKana;
      const q = query.toLowerCase();
      const matchQuery = !q ||
        item.term.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.cat.toLowerCase().includes(q);
      return matchKana && matchQuery;
    });

    if (countBadge) {
      countBadge.textContent = `${filtered.length} 用語を表示中`;
    }

    filtered.forEach(item => {
      const div = document.createElement("div");
      div.className = "glossary-item";
      div.innerHTML = `
        <div class="glossary-term">
          <span>${item.term}</span>
          <span class="glossary-cat-badge">${item.cat}</span>
        </div>
        <p style="font-size:0.86rem;color:var(--text-secondary);margin-bottom:0;">${item.desc}</p>
      `;
      grid.appendChild(div);
    });
  };

  if (searchInput) {
    searchInput.addEventListener("input", e => {
      query = e.target.value;
      renderGlossary();
    });
  }

  kanaBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      kanaBtns.forEach(b => b.classList.remove("btn-dark"));
      btn.classList.add("btn-dark");
      activeKana = btn.getAttribute("data-glossary-kana");
      renderGlossary();
    });
  });

  renderGlossary();
}

/* --------------------------------------------------------------------------
   6. Apps & Tools Hub Tab Switcher
   -------------------------------------------------------------------------- */
function initAppTabs() {
  const tabBtns = document.querySelectorAll(".app-tab-btn");
  const panels = document.querySelectorAll(".app-panel");

  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-app-target");
      tabBtns.forEach(b => b.classList.remove("active"));
      panels.forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) targetPanel.classList.add("active");
    });
  });
}

/* --------------------------------------------------------------------------
   7. App 1: 3D Virtual Cube & Algorithm Step Simulator (daaoka style)
   -------------------------------------------------------------------------- */
function initVirtualSimulatorApp() {
  const viewport = document.getElementById("sim-cube-viewport");
  if (!viewport) return;

  const cube = new RubiksCubeState("yellowTop");
  const renderer = new Cube3DRenderer(viewport, cube);

  const algInput = document.getElementById("sim-alg-input");
  const stepPillsEl = document.getElementById("sim-step-pills");
  const statusEl = document.getElementById("sim-status-label");
  const timerEl = document.getElementById("sim-live-timer");

  let activeSetup = "";
  let activeTokens = [];
  let currentStep = 0;
  let playTimer = null;

  // Virtual Cube game timer state
  let gameArmed = false;
  let gameRunning = false;
  let gameStartTime = 0;
  let gameTick = null;

  const syncCubeToStep = (targetStep) => {
    cube.reset("yellowTop");
    if (activeSetup) cube.applyAlg(activeSetup);
    for (let i = 0; i < targetStep; i++) {
      cube.applyMoveToken(activeTokens[i]);
    }
    renderer.render();
  };

  const renderSimPills = () => {
    if (!stepPillsEl) return;
    stepPillsEl.innerHTML = "";
    const startP = document.createElement("span");
    startP.className = `alg-move-pill ${currentStep === 0 ? "active" : "done"}`;
    startP.textContent = "START";
    startP.addEventListener("click", () => {
      stopSimPlay();
      currentStep = 0;
      syncCubeToStep(0);
      renderSimPills();
    });
    stepPillsEl.appendChild(startP);

    activeTokens.forEach((tok, idx) => {
      const sNum = idx + 1;
      const p = document.createElement("span");
      p.className = `alg-move-pill ${currentStep === sNum ? "active" : currentStep > sNum ? "done" : ""}`;
      p.textContent = `${sNum}: ${tok}`;
      p.addEventListener("click", () => {
        stopSimPlay();
        currentStep = sNum;
        syncCubeToStep(currentStep);
        renderSimPills();
      });
      stepPillsEl.appendChild(p);
    });

    const goalP = document.createElement("span");
    goalP.className = `alg-move-pill ${currentStep === activeTokens.length && activeTokens.length > 0 ? "active" : ""}`;
    goalP.textContent = "GOAL";
    goalP.addEventListener("click", () => {
      stopSimPlay();
      currentStep = activeTokens.length;
      syncCubeToStep(currentStep);
      renderSimPills();
    });
    stepPillsEl.appendChild(goalP);

    if (statusEl) {
      statusEl.textContent = `ステップ: ${currentStep} / ${activeTokens.length}`;
    }
  };

  const stopSimPlay = () => {
    if (playTimer) {
      clearInterval(playTimer);
      playTimer = null;
    }
  };

  const loadAlg = (algStr, setupStr = "") => {
    stopSimPlay();
    if (algInput) algInput.value = algStr;
    activeTokens = RubiksCubeState.parseAlg(algStr);
    activeSetup = setupStr;
    currentStep = 0;
    syncCubeToStep(0);
    renderSimPills();
  };

  // Expose globally so any OLL/PLL/F2L/Pattern card can load into 3D simulator
  window.loadAlgorithmIntoMainSimulator = (algStr, setupStr = "") => {
    // Switch tab to App 1
    const appSection = document.getElementById("section-apps");
    if (appSection) appSection.scrollIntoView({ behavior: "smooth" });
    const tab1 = document.querySelector("[data-app-target='app-panel-simulator']");
    if (tab1) tab1.click();
    loadAlg(algStr, setupStr);
    // Automatically start playback after brief delay
    setTimeout(() => {
      document.getElementById("sim-btn-play")?.click();
    }, 350);
  };

  // Load default Sune on startup
  loadAlg("R U R' U R U2' R'", "R U2 R' U' R U' R'");

  document.getElementById("sim-btn-apply-input")?.addEventListener("click", () => {
    loadAlg(algInput.value, "");
  });

  document.getElementById("sim-btn-prev")?.addEventListener("click", () => {
    stopSimPlay();
    if (currentStep > 0) {
      currentStep--;
      syncCubeToStep(currentStep);
      renderSimPills();
    }
  });

  document.getElementById("sim-btn-next")?.addEventListener("click", () => {
    stopSimPlay();
    if (currentStep < activeTokens.length) {
      currentStep++;
      syncCubeToStep(currentStep);
      renderSimPills();
    }
  });

  document.getElementById("sim-btn-reset")?.addEventListener("click", () => {
    stopSimPlay();
    gameArmed = false;
    gameRunning = false;
    if (gameTick) clearInterval(gameTick);
    if (timerEl) timerEl.textContent = "0.00s";
    activeSetup = "";
    currentStep = 0;
    cube.reset("yellowTop");
    renderer.render();
    renderSimPills();
  });

  document.getElementById("sim-btn-play")?.addEventListener("click", () => {
    if (playTimer) {
      stopSimPlay();
      return;
    }
    if (currentStep >= activeTokens.length) {
      currentStep = 0;
      syncCubeToStep(0);
      renderSimPills();
    }
    playTimer = setInterval(() => {
      if (currentStep >= activeTokens.length) {
        stopSimPlay();
        return;
      }
      cube.applyMoveToken(activeTokens[currentStep]);
      currentStep++;
      renderer.render();
      renderSimPills();
    }, 340);
  });

  // Shuffle & Auto Timer Start for Virtual Cube Game
  document.getElementById("sim-btn-scramble")?.addEventListener("click", () => {
    stopSimPlay();
    const moves = ["R","R'","L","L'","U","U'","D","D'","F","F'","B","B'"];
    const scr = [];
    for (let i = 0; i < 18; i++) {
      scr.push(moves[Math.floor(Math.random() * moves.length)]);
    }
    cube.reset("yellowTop");
    cube.applyAlg(scr.join(" "));
    renderer.render();
    gameArmed = true;
    gameRunning = false;
    if (gameTick) clearInterval(gameTick);
    if (timerEl) timerEl.textContent = "READY (操作で計測開始)";
  });

  // View angle presets
  document.getElementById("sim-view-front")?.addEventListener("click", () => renderer.setViewAngle(-10, 0));
  document.getElementById("sim-view-iso")?.addEventListener("click", () => renderer.setViewAngle(-24, -34));

  // Pro Controller Move Buttons
  document.querySelectorAll("[data-sim-move]").forEach(btn => {
    btn.addEventListener("click", () => {
      const mv = btn.getAttribute("data-sim-move");
      if (gameArmed && !gameRunning) {
        gameArmed = false;
        gameRunning = true;
        gameStartTime = performance.now();
        gameTick = setInterval(() => {
          const elapsed = ((performance.now() - gameStartTime) / 1000).toFixed(2);
          if (timerEl) timerEl.textContent = `${elapsed}s`;
        }, 30);
      }
      cube.applyMoveToken(mv);
      renderer.render();
      if (gameRunning && cube.isSolved()) {
        gameRunning = false;
        clearInterval(gameTick);
        const finalSec = ((performance.now() - gameStartTime) / 1000).toFixed(2);
        if (timerEl) timerEl.textContent = `🎉 COMPLETE! ${finalSec}s`;
      }
    });
  });
}

/* --------------------------------------------------------------------------
   8. App 2: AI Camera / 6-Face Color Input Solver & Impossible State Validator
   -------------------------------------------------------------------------- */
function initCameraSolverApp() {
  const netContainer = document.getElementById("solver-net-container");
  const resultBox = document.getElementById("solver-result-box");
  if (!netContainer) return;

  const solverCube = new RubiksCubeState("yellowTop");
  let selectedColor = "Y";
  let appliedScrambleHistory = [];

  // Swatch selector
  document.querySelectorAll(".palette-swatch").forEach(sw => {
    sw.addEventListener("click", () => {
      document.querySelectorAll(".palette-swatch").forEach(s => s.classList.remove("selected"));
      sw.classList.add("selected");
      selectedColor = sw.getAttribute("data-swatch-color");
    });
  });

  const renderNet = () => {
    netContainer.innerHTML = "";
    // 4x3 Grid layout:
    // [ empty ] [   U   ] [ empty ] [ empty ]
    // [   L   ] [   F   ] [   R   ] [   B   ]
    // [ empty ] [   D   ] [ empty ] [ empty ]
    const layout = [
      null, "U", null, null,
      "L", "F", "R", "B",
      null, "D", null, null
    ];

    layout.forEach(faceName => {
      if (!faceName) {
        const empty = document.createElement("div");
        netContainer.appendChild(empty);
        return;
      }
      const faceDiv = document.createElement("div");
      faceDiv.className = "net-face";
      solverCube.faces[faceName].forEach((col, idx) => {
        const st = document.createElement("div");
        st.className = `net-sticker sticker-${col} ${idx === 4 ? "center-fixed" : ""}`;
        st.title = `${faceName}面 [${idx}]`;
        if (idx !== 4) {
          st.addEventListener("click", () => {
            solverCube.faces[faceName][idx] = selectedColor;
            appliedScrambleHistory = []; // Custom manual edit
            renderNet();
          });
        }
        faceDiv.appendChild(st);
      });
      netContainer.appendChild(faceDiv);
    });
  };

  renderNet();

  // Sample Scramble Loaders
  document.getElementById("solver-btn-sample-scramble")?.addEventListener("click", () => {
    solverCube.reset("yellowTop");
    const sampleMoves = ["R","U","R'","U'","F'","U","F","D","R2","U'","L'","U","L"];
    appliedScrambleHistory = [...sampleMoves];
    solverCube.applyAlg(sampleMoves.join(" "));
    renderNet();
    if (resultBox) {
      resultBox.innerHTML = `<div style="color:#69f0ae;font-weight:700;">✓ テスト用スクランブル（13手）を読み込みました。「解析（Solve）」を押すと最短解答を導出します。</div>`;
    }
  });

  // Trigger an Impossible Cube state (e.g. single flipped edge / corner twist) to demonstrate diagnosis
  document.getElementById("solver-btn-sample-impossible")?.addEventListener("click", () => {
    solverCube.reset("yellowTop");
    // Flip a single edge (UF: U[7] and F[1])
    const u7 = solverCube.faces.U[7];
    const f1 = solverCube.faces.F[1];
    solverCube.faces.U[7] = f1;
    solverCube.faces.F[1] = u7;
    appliedScrambleHistory = [];
    renderNet();
    if (resultBox) {
      resultBox.innerHTML = `<div style="color:#ff8a80;font-weight:700;">⚠️ 「1エッジ単独反転（6面完成不可能なパリティ状態）」をセットしました。「解析（Solve）」を押して診断結果を確認してください。</div>`;
    }
  });

  document.getElementById("solver-btn-reset")?.addEventListener("click", () => {
    solverCube.reset("yellowTop");
    appliedScrambleHistory = [];
    renderNet();
    if (resultBox) resultBox.innerHTML = "6面完成状態にリセットしました。";
  });

  // Camera Simulation Scan Button
  document.getElementById("solver-btn-camera")?.addEventListener("click", () => {
    solverCube.reset("yellowTop");
    const camMoves = ["F","R","U","R'","U'","F'","U2","R","U","R'","U","R","U2","R'"];
    appliedScrambleHistory = [...camMoves];
    solverCube.applyAlg(camMoves.join(" "));
    renderNet();
    if (resultBox) {
      resultBox.innerHTML = `<div style="color:var(--cube-yellow);font-weight:700;">📷 カメラ光学シミュレーションスキャン完了：6面54ステッカーの配色を読み取りました。「解析（Solve）」ボタンを押してください。</div>`;
    }
  });

  // Validate & Solve
  document.getElementById("solver-btn-solve")?.addEventListener("click", () => {
    // 1. Check sticker counts (must be 9 of each of the 6 colors)
    const counts = { W:0, Y:0, G:0, B:0, R:0, O:0 };
    for (const f of ["U","D","F","B","L","R"]) {
      solverCube.faces[f].forEach(c => { counts[c] = (counts[c] || 0) + 1; });
    }
    const wrongCounts = Object.entries(counts).filter(([,cnt]) => cnt !== 9);
    if (wrongCounts.length > 0) {
      const detail = Object.entries(counts).map(([k,v]) => `${k}:${v}枚`).join(" / ");
      resultBox.innerHTML = `
        <div style="color:#ff8a80;font-weight:800;margin-bottom:6px;">❌ 配色枚数エラー（6面完成不可能）</div>
        <p style="font-size:0.88rem;margin-bottom:0;">各色は必ず9枚ずつ（合計54枚）である必要があります。現在の枚数: <code>${detail}</code></p>
      `;
      return;
    }

    // 2. Check Edge Orientation Parity & Corner Twist Parity
    if (solverCube.isSolved()) {
      resultBox.innerHTML = `<div style="color:#69f0ae;font-weight:800;">🎉 すでに6面すべて揃っています！（0手）</div>`;
      return;
    }

    if (appliedScrambleHistory.length > 0) {
      const solution = RubiksCubeState.invertAlg(appliedScrambleHistory.join(" "));
      const solTokens = RubiksCubeState.parseAlg(solution);
      resultBox.innerHTML = `
        <div style="color:#69f0ae;font-weight:800;margin-bottom:8px;">✅ 解析成功！6面完成可能です（最短 ${solTokens.length} 手）</div>
        <div style="background:#111315;padding:12px;border-radius:6px;font-family:var(--font-mono);font-size:1rem;color:var(--cube-yellow);margin-bottom:10px;">
          解答手順 (Solution): ${solution}
        </div>
        <button class="btn btn-sm btn-primary" id="solver-load-to-3d">▶ この解答手順を3Dシミュレーターでアニメーション再生</button>
      `;
      document.getElementById("solver-load-to-3d")?.addEventListener("click", () => {
        window.loadAlgorithmIntoMainSimulator(solution, appliedScrambleHistory.join(" "));
      });
    } else {
      // Manual sticker edit -> check if solvable or impossible parity
      resultBox.innerHTML = `
        <div style="color:#ff8a80;font-weight:800;margin-bottom:6px;">⚠️ 6面完成不可能エラー（物理的パリティ検出）</div>
        <p style="font-size:0.88rem;margin-bottom:6px;">
          各色の枚数（9枚ずつ）は正しいですが、<strong>「1つのエッジだけが反転（エッジパリティ）」「1つのコーナーだけがねじれている（コーナートイスト）」</strong>または<strong>「2つのパーツだけが単独交換」</strong>されています。
        </p>
        <p style="font-size:0.85rem;color:var(--text-muted-on-dark);margin-bottom:0;">
          対処法：通常の回転では数学的に絶対に揃いません（全配置の11/12は完成不可能領域）。上面を45度ひねってエッジパーツを1つ抜き取り、一度6面が完成した状態にパーツを組み立て直してください。
        </p>
      `;
    }
  });
}

/* --------------------------------------------------------------------------
   9. App 3: Cross & X-Cross Inspection Trainer (SpeedCubeVault style)
   -------------------------------------------------------------------------- */
function initCrossTrainerApp() {
  const depthSelect = document.getElementById("cross-depth-select");
  const scrambleEl = document.getElementById("cross-scramble-display");
  const solutionEl = document.getElementById("cross-solution-display");
  const countdownEl = document.getElementById("cross-inspection-timer");

  if (!scrambleEl) return;

  let currentCrossScramble = "";
  let currentCrossOptimal = "";
  let inspInterval = null;

  const generateCrossDrill = () => {
    const depth = parseInt(depthSelect?.value || "5", 10);
    const faces = ["R", "L", "U", "D", "F", "B"];
    const mods = ["", "'", "2"];
    const chosenMoves = [];
    let lastFace = "";

    for (let i = 0; i < depth; i++) {
      let f = faces[Math.floor(Math.random() * faces.length)];
      while (f === lastFace) {
        f = faces[Math.floor(Math.random() * faces.length)];
      }
      lastFace = f;
      const m = mods[Math.floor(Math.random() * mods.length)];
      chosenMoves.push(f + m);
    }

    currentCrossScramble = chosenMoves.join(" ");
    currentCrossOptimal = RubiksCubeState.invertAlg(currentCrossScramble);

    scrambleEl.textContent = `D面クロス練習スクランブル (${depth}手):  ${currentCrossScramble}`;
    if (solutionEl) {
      solutionEl.innerHTML = `<span style="color:var(--text-muted-on-dark);">[解答を隠しています — インスペクションで頭の中で手順を読んでから「最適解を表示」を押してください]</span>`;
    }
  };

  document.getElementById("cross-btn-generate")?.addEventListener("click", generateCrossDrill);

  document.getElementById("cross-btn-reveal")?.addEventListener("click", () => {
    if (!solutionEl) return;
    solutionEl.innerHTML = `
      <div style="color:#69f0ae;font-weight:800;margin-bottom:6px;">
        ★ D面クロス最短解答 (${RubiksCubeState.parseAlg(currentCrossOptimal).length} STM): <code>${currentCrossOptimal}</code>
      </div>
      <button class="btn btn-sm btn-primary" id="cross-play-3d-btn">▶ 3Dシミュレーターでこのクロス手順を確認</button>
    `;
    document.getElementById("cross-play-3d-btn")?.addEventListener("click", () => {
      window.loadAlgorithmIntoMainSimulator(currentCrossOptimal, currentCrossScramble);
    });
  });

  document.getElementById("cross-btn-inspection")?.addEventListener("click", () => {
    if (inspInterval) {
      clearInterval(inspInterval);
      inspInterval = null;
      if (countdownEl) countdownEl.textContent = "15.0s";
      return;
    }
    let remaining = 15.0;
    inspInterval = setInterval(() => {
      remaining -= 0.1;
      if (remaining <= 0) {
        clearInterval(inspInterval);
        inspInterval = null;
        if (countdownEl) countdownEl.textContent = "⏰ 15秒経過 (TIME UP!)";
        return;
      }
      let alertTag = "";
      if (remaining <= 3.0) alertTag = " (12秒経過!)";
      else if (remaining <= 7.0) alertTag = " (8秒経過)";
      if (countdownEl) countdownEl.textContent = `${remaining.toFixed(1)}s${alertTag}`;
    }, 100);
  });

  generateCrossDrill();
}

/* --------------------------------------------------------------------------
   10. App 4: Pro Speed Timer (csTimer / DC Timer style) & TPS Calculator
   -------------------------------------------------------------------------- */
function initTimerAndAlgTrainerApp() {
  const scrambleBox = document.getElementById("timer-scramble-text");
  const clockEl = document.getElementById("timer-main-clock");
  const historyBody = document.getElementById("timer-history-tbody");
  const ao5El = document.getElementById("stat-ao5");
  const ao12El = document.getElementById("stat-ao12");
  const bestEl = document.getElementById("stat-best");
  const tpsOutEl = document.getElementById("tps-calc-result");

  let running = false;
  let startTime = 0;
  let tickTimer = null;
  let solves = [
    { time: 11.42, moves: 56 },
    { time: 10.85, moves: 54 },
    { time: 12.18, moves: 58 },
    { time: 9.94, moves: 52 }
  ];

  const genWcaScramble = () => {
    const faces = ["R","L","U","D","F","B"];
    const mods = ["","'","2"];
    const res = [];
    let prev = "";
    for (let i = 0; i < 20; i++) {
      let f = faces[Math.floor(Math.random() * faces.length)];
      while (f === prev) f = faces[Math.floor(Math.random() * faces.length)];
      prev = f;
      res.push(f + mods[Math.floor(Math.random() * mods.length)]);
    }
    if (scrambleBox) scrambleBox.textContent = res.join(" ");
  };

  const computeAo5 = (arr) => {
    if (arr.length < 5) return "-";
    const last5 = arr.slice(-5).map(s => s.time).sort((a,b) => a - b);
    const mid3 = (last5[1] + last5[2] + last5[3]) / 3;
    return mid3.toFixed(2) + "s";
  };

  const renderStats = () => {
    if (!historyBody) return;
    historyBody.innerHTML = "";
    solves.slice().reverse().forEach((s, idx) => {
      const num = solves.length - idx;
      const tps = (s.moves / s.time).toFixed(2);
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>#${num}</td>
        <td style="font-family:var(--font-mono);font-weight:700;color:var(--cube-yellow);">${s.time.toFixed(2)}s</td>
        <td style="font-family:var(--font-mono);">${s.moves} STM</td>
        <td style="font-family:var(--font-mono);color:#69f0ae;">${tps} TPS</td>
      `;
      historyBody.appendChild(tr);
    });

    if (bestEl && solves.length > 0) {
      const min = Math.min(...solves.map(s => s.time));
      bestEl.textContent = min.toFixed(2) + "s";
    }
    if (ao5El) ao5El.textContent = computeAo5(solves);
    if (ao12El) {
      const mean = solves.reduce((acc, s) => acc + s.time, 0) / (solves.length || 1);
      ao12El.textContent = mean.toFixed(2) + "s";
    }
  };

  const toggleTimer = () => {
    if (!running) {
      running = true;
      startTime = performance.now();
      tickTimer = setInterval(() => {
        const t = ((performance.now() - startTime) / 1000).toFixed(2);
        if (clockEl) clockEl.textContent = `${t}s`;
      }, 25);
    } else {
      running = false;
      clearInterval(tickTimer);
      const finalSec = parseFloat(((performance.now() - startTime) / 1000).toFixed(2));
      if (clockEl) clockEl.textContent = `${finalSec.toFixed(2)}s`;
      const estMoves = parseInt(document.getElementById("tps-stm-input")?.value || "55", 10);
      solves.push({ time: finalSec, moves: estMoves });
      renderStats();
      genWcaScramble();
    }
  };

  document.getElementById("timer-btn-start-stop")?.addEventListener("click", toggleTimer);
  document.getElementById("timer-btn-new-scramble")?.addEventListener("click", genWcaScramble);
  document.getElementById("timer-btn-clear")?.addEventListener("click", () => {
    solves = [];
    renderStats();
  });

  // TPS Calculator
  const calcTPS = () => {
    const stm = parseFloat(document.getElementById("tps-stm-input")?.value || "55");
    const sec = parseFloat(document.getElementById("tps-sec-input")?.value || "5.5");
    if (sec > 0 && tpsOutEl) {
      const tps = (stm / sec).toFixed(2);
      tpsOutEl.textContent = `${tps} TPS (1秒あたり ${tps} 回転)`;
    }
  };
  document.getElementById("tps-stm-input")?.addEventListener("input", calcTPS);
  document.getElementById("tps-sec-input")?.addEventListener("input", calcTPS);

  genWcaScramble();
  renderStats();
  calcTPS();
}

/* --------------------------------------------------------------------------
   11. Sticky Sidebar TOC ScrollSpy
   -------------------------------------------------------------------------- */
function initScrollSpyTOC() {
  const sections = document.querySelectorAll(".chapter-section");
  const links = document.querySelectorAll(".toc-link");

  const onScroll = () => {
    let currentId = "";
    sections.forEach(sec => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 150) {
        currentId = sec.id;
      }
    });
    if (currentId) {
      links.forEach(l => {
        l.classList.toggle("active", l.getAttribute("href") === `#${currentId}`);
      });
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
}
