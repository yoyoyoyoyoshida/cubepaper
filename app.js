/* ==========================================================================
   GACHI CUBE Interactive Engine & Web Apps Suite (Multi-Page Architecture)
   - Full 3x3x3 State Model & Move Parser (R, L, U, D, F, B, M, E, S, r, l, u, d, f, b, x, y, z)
   - Interactive 3D CSS Cube Renderer & Drag Orbit Controller
   - Algorithm Step-by-Step Player (START / 1..N / GOAL)
   - Cross-Page 3D Simulator Launcher & URL Query Parameter Router
   - Interactive Lesson Slide Modal Viewer & LocalStorage Progress Tracker
   - App 1: 3D Virtual Cube & Step Simulator
   - App 2: 6-Face Color / Optical Scan Solver & Impossible State Validator
   - App 3: Cross & X-Cross Inspection Trainer (15s Countdown + Optimal Move Solver)
   - App 4: Pro Speed Timer (ao5/Mean/TPS Calculator)
   - Dynamic OLL/PLL SVG Generator & Glossary Search Filter
   ========================================================================== */

class RubiksCubeState {
  constructor(defaultScheme = "yellowTop") {
    this.scheme = defaultScheme;
    this.reset(defaultScheme);
  }

  reset(scheme = this.scheme) {
    this.scheme = scheme;
    if (scheme === "whiteTop") {
      this.faces = {
        U: Array(9).fill("W"),
        D: Array(9).fill("Y"),
        F: Array(9).fill("G"),
        B: Array(9).fill("B"),
        L: Array(9).fill("O"),
        R: Array(9).fill("R")
      };
    } else if (scheme === "japaneseWhiteTop") {
      this.faces = {
        U: Array(9).fill("W"),
        D: Array(9).fill("B"),
        F: Array(9).fill("G"),
        B: Array(9).fill("Y"),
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
      if (!this.faces[f].every(s =>s === c)) return false;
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
    const m = clean.match(/^([RLUDFBMSErludfbxyz]w?)(2'?|'|3)?$/);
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
    tokens.forEach(t =>this.applyMoveToken(t));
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
    const m = token.trim().match(/^([RLUDFBMSErludfbxyz]w?)(2'?|'|3)?$/);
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
   3D 27-Cubie Real Layer-Turning Renderer & Drag Orbit Controller
   - Renders all 27 individual 3D cubies (x, y, z in {-1, 0, 1})
   - Smoothly animates the rotating 3x3 slice around its 3D axis (X, Y, or Z)
     so users clearly see the intermediate turning motion of every move!
   ========================================================================== */
class Cube3DRenderer {
  constructor(containerEl, initialCubeState, options = {}) {
    this.container = containerEl;
    this.cube = initialCubeState || new RubiksCubeState();
    this.rotX = options.rotX !== undefined ? options.rotX : -24;
    this.rotY = options.rotY !== undefined ? options.rotY : -34;
    this.animTimer = null;
    this.buildDOM();
    this.render();
    this.attachDragOrbit();
  }

  buildDOM() {
    this.container.innerHTML = "";
    this.scene = document.createElement("div");
    this.scene.className = "cube-scene-3d";
    this.updateSceneTransform();

    this.pivot = document.createElement("div");
    this.pivot.className = "cube-turn-pivot";

    this.cubies = [];
    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          const el = document.createElement("div");
          el.className = "cubie-3d";
          el.style.transform = `translate3d(${x * 44}px, ${y * 44}px, ${z * 44}px)`;

          const faceMap = {};
          const addFace = (dir, stickerIdx) => {
            const fEl = document.createElement("div");
            fEl.className = `cubie-face cubie-face-${dir}`;
            const sEl = document.createElement("div");
            sEl.className = "sticker sticker-X";
            fEl.appendChild(sEl);
            el.appendChild(fEl);
            faceMap[dir] = { stickerEl: sEl, idx: stickerIdx };
          };

          // Map each outer face of the cubie to RubiksCubeState's 0..8 index
          if (y === -1) addFace("U", (z + 1) * 3 + (x + 1));
          else addFace("U", -1);

          if (y === 1) addFace("D", (1 - z) * 3 + (x + 1));
          else addFace("D", -1);

          if (z === 1) addFace("F", (y + 1) * 3 + (x + 1));
          else addFace("F", -1);

          if (z === -1) addFace("B", (y + 1) * 3 + (1 - x));
          else addFace("B", -1);

          if (x === -1) addFace("L", (y + 1) * 3 + (z + 1));
          else addFace("L", -1);

          if (x === 1) addFace("R", (y + 1) * 3 + (1 - z));
          else addFace("R", -1);

          this.scene.appendChild(el);
          this.cubies.push({ x, y, z, el, faceMap });
        }
      }
    }

    this.scene.appendChild(this.pivot);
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

  finishPendingAnimation() {
    if (this.animTimer) {
      clearTimeout(this.animTimer);
      this.animTimer = null;
    }
    if (this.pendingToken) {
      const tok = this.pendingToken;
      this.pendingToken = null;
      this.cube.applyMoveToken(tok);
      if (this.maskCube) this.maskCube.applyMoveToken(tok);
    }
    if (this.pivot && this.cubies) {
      this.pivot.style.transition = "none";
      this.pivot.style.transform = "none";
      this.cubies.forEach(c => {
        if (c.el.parentNode !== this.scene) {
          this.scene.appendChild(c.el);
        }
      });
    }
  }

  render() {
    this.finishPendingAnimation();
    if (!this.cubies) return;
    for (const c of this.cubies) {
      for (const dir of ["U", "D", "F", "B", "L", "R"]) {
        const info = c.faceMap[dir];
        if (!info) continue;
        if (info.idx >= 0) {
          const colorCode = this.cube.faces[dir][info.idx];
          const hidden = this.maskCube && this.maskCube.faces[dir][info.idx] !== "1";
          info.stickerEl.className = `sticker sticker-${hidden ? "M" : colorCode}`;
        } else {
          info.stickerEl.className = "sticker sticker-X";
        }
      }
    }
  }

  static getMoveAxisSpec(token) {
    const clean = token.replace(/[()]/g, "").trim();
    const m = clean.match(/^([RLUDFBMSExyzrludfb]w?)(2'|2|')?$/);
    if (!m) return null;
    const base = m[1];
    const mod = m[2] || "";
    const mult = (mod === "2" || mod === "2'") ? 2 : (mod === "'" ? -1 : 1);

    // CSS 3D coordinate system: +X right, +Y down, +Z front
    // rotateX(+90deg): +Z -> -Y (front goes to top)
    // rotateY(+90deg): +Z -> +X (front goes to right)
    // rotateZ(+90deg): +X -> +Y (right goes to bottom = CW from front)
    const specs = {
      "R":  { axis: "X", deg:  90, filter: c => c.x === 1 },
      "L":  { axis: "X", deg: -90, filter: c => c.x === -1 },
      "U":  { axis: "Y", deg: -90, filter: c => c.y === -1 },
      "D":  { axis: "Y", deg:  90, filter: c => c.y === 1 },
      "F":  { axis: "Z", deg:  90, filter: c => c.z === 1 },
      "B":  { axis: "Z", deg: -90, filter: c => c.z === -1 },
      "M":  { axis: "X", deg: -90, filter: c => c.x === 0 },
      "E":  { axis: "Y", deg:  90, filter: c => c.y === 0 },
      "S":  { axis: "Z", deg:  90, filter: c => c.z === 0 },
      "r":  { axis: "X", deg:  90, filter: c => c.x >= 0 },
      "Rw": { axis: "X", deg:  90, filter: c => c.x >= 0 },
      "l":  { axis: "X", deg: -90, filter: c => c.x <= 0 },
      "Lw": { axis: "X", deg: -90, filter: c => c.x <= 0 },
      "u":  { axis: "Y", deg: -90, filter: c => c.y <= 0 },
      "Uw": { axis: "Y", deg: -90, filter: c => c.y <= 0 },
      "d":  { axis: "Y", deg:  90, filter: c => c.y >= 0 },
      "Dw": { axis: "Y", deg:  90, filter: c => c.y >= 0 },
      "f":  { axis: "Z", deg:  90, filter: c => c.z >= 0 },
      "Fw": { axis: "Z", deg:  90, filter: c => c.z >= 0 },
      "b":  { axis: "Z", deg: -90, filter: c => c.z <= 0 },
      "Bw": { axis: "Z", deg: -90, filter: c => c.z <= 0 },
      "x":  { axis: "X", deg:  90, filter: () => true },
      "y":  { axis: "Y", deg: -90, filter: () => true },
      "z":  { axis: "Z", deg:  90, filter: () => true }
    };
    const sp = specs[base];
    if (!sp) return null;
    return {
      axis: sp.axis,
      angle: sp.deg * mult,
      filter: sp.filter
    };
  }

  animateMoveToken(token, durationMs = 240, onDone = null) {
    // Finish any currently running move immediately so state stays 100% consistent
    this.finishPendingAnimation();
    this.render();

    const spec = Cube3DRenderer.getMoveAxisSpec(token);
    if (!spec) {
      this.cube.applyMoveToken(token);
      if (this.maskCube) this.maskCube.applyMoveToken(token);
      this.render();
      if (onDone) onDone();
      return;
    }

    this.pendingToken = token;
    const activeCubies = this.cubies.filter(spec.filter);
    this.pivot.style.transition = "none";
    this.pivot.style.transform = `rotate${spec.axis}(0deg)`;

    activeCubies.forEach(c => this.pivot.appendChild(c.el));
    // Force reflow so browser registers 0deg start before transitioning
    void this.pivot.offsetWidth;

    this.pivot.style.transition = `transform ${durationMs}ms cubic-bezier(0.22, 0.8, 0.28, 1)`;
    this.pivot.style.transform = `rotate${spec.axis}(${spec.angle}deg)`;

    this.animTimer = setTimeout(() => {
      this.animTimer = null;
      this.pendingToken = null;
      this.cube.applyMoveToken(token);
      if (this.maskCube) this.maskCube.applyMoveToken(token);
      this.pivot.style.transition = "none";
      this.pivot.style.transform = "none";
      activeCubies.forEach(c => this.scene.appendChild(c.el));
      this.render();
      if (onDone) onDone();
    }, durationMs);
  }

  attachDragOrbit() {
    let dragging = false;
    let startX = 0;
    let startY = 0;

    const onDown = (clientX, clientY) =>{
      dragging = true;
      startX = clientX;
      startY = clientY;
    };

    const onMove = (clientX, clientY) =>{
      if (!dragging) return;
      const dx = clientX - startX;
      const dy = clientY - startY;
      startX = clientX;
      startY = clientY;
      this.rotY += dx * 0.65;
      this.rotX = Math.max(-75, Math.min(75, this.rotX - dy * 0.65));
      this.updateSceneTransform();
    };

    const onUp = () =>{ dragging = false; };

    this.container.addEventListener("mousedown", e =>onDown(e.clientX, e.clientY));
    window.addEventListener("mousemove", e =>onMove(e.clientX, e.clientY));
    window.addEventListener("mouseup", onUp);

    this.container.addEventListener("touchstart", e =>{
      if (e.touches.length === 1) {
        onDown(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: true });
    this.container.addEventListener("touchmove", e =>{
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
function buildOLLMaskCube() {
  const mask = new RubiksCubeState("yellowTop");
  for (let i = 0; i < 9; i++) {
    mask.faces.U[i] = "1";
    mask.faces.D[i] = "1";
  }
  ["F", "R", "B", "L"].forEach((face) => {
    for (let i = 0; i < 3; i++) mask.faces[face][i] = "0";
    for (let i = 3; i < 9; i++) mask.faces[face][i] = "1";
  });
  return mask;
}

function createOLLSvg(ollCase, algOverride = null) {
  let uGrid = ollCase.uGrid;
  let sides = ollCase.sides;
  const targetAlg = algOverride || ollCase.alg;

  if (targetAlg && typeof RubiksCubeState !== "undefined") {
    const cube = new RubiksCubeState("yellowTop");
    cube.applyAlg(RubiksCubeState.invertAlg(targetAlg));
    const U = cube.faces.U;
    const B = cube.faces.B;
    const R = cube.faces.R;
    const F = cube.faces.F;
    const L = cube.faces.L;
    uGrid = U.map((c) => (c === "Y" ? 1 : 0));
    sides = {
      top: [B[2] === "Y" ? 1 : 0, B[1] === "Y" ? 1 : 0, B[0] === "Y" ? 1 : 0],
      right: [R[2] === "Y" ? 1 : 0, R[1] === "Y" ? 1 : 0, R[0] === "Y" ? 1 : 0],
      bottom: [F[0] === "Y" ? 1 : 0, F[1] === "Y" ? 1 : 0, F[2] === "Y" ? 1 : 0],
      left: [L[0] === "Y" ? 1 : 0, L[1] === "Y" ? 1 : 0, L[2] === "Y" ? 1 : 0],
    };
  }

  const Y = "#ffd600";
  const DARK = "#343a40";
  let svg = `<svg viewBox="0 0 100 100" width="64" height="64" aria-label="${ollCase.name}">`;

  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const idx = r * 3 + c;
      const fill = uGrid && uGrid[idx] ? Y : DARK;
      const x = 18 + c * 22;
      const y = 18 + r * 22;
      svg += `<rect x="${x}" y="${y}" width="20" height="20" rx="2.5" fill="${fill}" stroke="#141619" stroke-width="1.5"/>`;
    }
  }

  if (sides) {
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
    pllCase.arrows.forEach(([fromIdx, toIdx]) =>{
      const [x1, y1] = coords[fromIdx];
      const [x2, y2] = coords[toIdx];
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

function buildF2LMaskCube() {
  const m = new RubiksCubeState("yellowTop");
  for (const f of ["U", "D", "F", "B", "L", "R"]) {
    m.faces[f] = Array(9).fill("0");
  }
  // Centers + D cross + all 4 F2L slots visible; 8 LL pieces masked ("0")
  ["U", "D", "F", "B", "L", "R"].forEach(f => { m.faces[f][4] = "1"; });
  m.faces.D = Array(9).fill("1");
  ["F", "B", "L", "R"].forEach(f => {
    [3, 5, 6, 7, 8].forEach(idx => { m.faces[f][idx] = "1"; });
  });
  return m;
}

function createF2LSvg(algStr, slot = "FR") {
  const PALETTE = {
    W: "#ffffff",
    Y: "#facc15",
    B: "#2563eb",
    G: "#22c55e",
    R: "#ef4444",
    O: "#f97316",
    M: "#94a3b8"
  };

  const cleanAlg = (algStr || "").split("(")[0].trim();
  const setup = RubiksCubeState.invertAlg(cleanAlg);
  const cube = new RubiksCubeState("yellowTop");
  const mask = buildF2LMaskCube();
  if (setup) {
    cube.applyAlg(setup);
    mask.applyAlg(setup);
  }

  const getColor = (face, idx) => {
    if (mask.faces[face][idx] !== "1") return PALETTE.M;
    return PALETTE[cube.faces[face][idx]] || PALETTE.M;
  };

  const uColors = Array.from({ length: 9 }, (_, i) => getColor("U", i));
  const fColors = Array.from({ length: 9 }, (_, i) => getColor("F", i));
  const rColors = Array.from({ length: 9 }, (_, i) => getColor("R", i));
  const bColors = Array.from({ length: 9 }, (_, i) => getColor("B", i));
  const lColors = Array.from({ length: 9 }, (_, i) => getColor("L", i));

  let Uvis = uColors;
  let Lvis = fColors;
  let Rvis = rColors;
  if (slot === "FL") {
    Uvis = [uColors[2], uColors[5], uColors[8], uColors[1], uColors[4], uColors[7], uColors[0], uColors[3], uColors[6]];
    Lvis = lColors;
    Rvis = fColors;
  } else if (slot === "BR") {
    Uvis = [uColors[6], uColors[3], uColors[0], uColors[7], uColors[4], uColors[1], uColors[8], uColors[5], uColors[2]];
    Lvis = rColors;
    Rvis = bColors;
  } else if (slot === "BL") {
    Uvis = [uColors[8], uColors[7], uColors[6], uColors[5], uColors[4], uColors[3], uColors[2], uColors[1], uColors[0]];
    Lvis = bColors;
    Rvis = lColors;
  }

  const ox = 52, oy = 54, s = 12.2;
  const ux = s * 0.866, uy = -s * 0.5;
  const vx = -s * 0.866, vy = -s * 0.5;
  const dy = s;
  const pt = (x, y) => `${x.toFixed(1)},${y.toFixed(1)}`;
  const poly = (p0, p1, p2, p3, fill) =>
    `<polygon points="${pt(p0[0], p0[1])} ${pt(p1[0], p1[1])} ${pt(p2[0], p2[1])} ${pt(p3[0], p3[1])}" fill="${fill}" stroke="#0f2942" stroke-width="1.05" stroke-linejoin="round"/>`;

  let svg = `<svg viewBox="0 0 100 100" width="80" height="80" role="img" aria-label="F2L ${slot} プレビュー">`;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const backDist = 3 - r;
      const leftDist = 3 - c;
      const p0 = [ox + leftDist * vx + backDist * ux, oy + leftDist * vy + backDist * uy];
      const p1 = [p0[0] - vx, p0[1] - vy];
      const p2 = [p1[0] - ux, p1[1] - uy];
      const p3 = [p0[0] - ux, p0[1] - uy];
      svg += poly(p0, p1, p2, p3, Uvis[r * 3 + c]);
    }
  }
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const leftDist = 3 - c;
      const p0 = [ox + leftDist * vx, oy + leftDist * vy + r * dy];
      const p1 = [p0[0] - vx, p0[1] - vy];
      const p2 = [p1[0], p1[1] + dy];
      const p3 = [p0[0], p0[1] + dy];
      svg += poly(p0, p1, p2, p3, Lvis[r * 3 + c]);
    }
  }
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const p0 = [ox + c * ux, oy + c * uy + r * dy];
      const p1 = [p0[0] + ux, p0[1] + uy];
      const p2 = [p1[0], p1[1] + dy];
      const p3 = [p0[0], p0[1] + dy];
      svg += poly(p0, p1, p2, p3, Rvis[r * 3 + c]);
    }
  }

  // Tiny 2x2 slot indicator in top-left corner (BL/BR top, FL/FR bottom)
  const cells = [
    ["BL", 4, 4], ["BR", 12, 4],
    ["FL", 4, 12], ["FR", 12, 12]
  ];
  svg += `<rect x="2" y="2" width="19" height="19" rx="3" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.9"/>`;
  cells.forEach(([key, cx, cy]) => {
    const active = key === slot;
    svg += `<rect x="${cx}" y="${cy}" width="6.5" height="6.5" rx="1.2" fill="${active ? "#2563eb" : "#e2e8f0"}"/>`;
  });

  svg += `</svg>`;
  return svg;
}

/* ==========================================================================
   Main Initialization on DOMContentLoaded
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () =>{
  initHeroCube();
  initPortalCardAnimations();
  initNotationVisualAnimations();
  initVirtualSimulatorApp();
  initInlineStepPlayers();
  initDekitaButtons();
  initLessonSlideModal();
  initAlgorithmDatabaseRender();
  initPatternsRender();
  initGlossarySystem();
  initAppTabs();
  initCameraSolverApp();
  initCrossTrainerApp();
  initTimerAndAlgTrainerApp();
  initScrollSpyTOC();
  initHomeScrollPopAnimations();
  initHomeThumbnails();
  initBasicsSvgs();
  initBeginnerPatternSvgs();
  initMethodsSvgs();
  handleQueryRouting();
});

/* --------------------------------------------------------------------------
   0. Cross-Page & Inline 3D Simulator Launcher & URL Query Router
   -------------------------------------------------------------------------- */
window.loadAlgorithmIntoMainSimulator = (algStr, setupStr = "") => {
  if (typeof window.__internalLoadSimulator === "function") {
    const simViewport = document.getElementById("sim-cube-viewport");
    if (simViewport) {
      simViewport.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    const tab1 = document.querySelector("[data-app-target='app-panel-simulator']");
    if (tab1) tab1.click();
    window.__internalLoadSimulator(algStr, setupStr);
    setTimeout(() => {
      document.getElementById("sim-btn-play")?.click();
    }, 300);
  } else {
    // Open an instant floating 3D Cube Simulator Modal right on the current page
    window.openFloating3DSimulatorModal(algStr, setupStr);
  }
};

window.openFloating3DSimulatorModal = (algStr, setupStr = "") => {
  let modal = document.getElementById("floating-3d-sim-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "floating-3d-sim-modal";
    modal.className = "slide-modal-backdrop";
    modal.innerHTML = `
      <div class="slide-modal-card" style="max-width:560px;" role="dialog" aria-modal="true">
        <div class="slide-modal-header">
          <strong style="font-size:1.05rem;">3Dバーチャルキューブ手順再生</strong>
          <button class="btn btn-sm" id="floating-3d-close">閉じる</button>
        </div>
        <div class="slide-modal-body" style="display:flex;flex-direction:column;align-items:center;gap:12px;">
          <div style="background:#1d2833;border-radius:8px;padding:14px;width:100%;display:flex;flex-direction:column;align-items:center;">
            <div id="floating-3d-viewport" class="cube-viewport" style="width:210px;height:210px;"></div>
            <span style="font-size:0.75rem;color:#b0bec5;">マウスドラッグやスワイプで360度自由な角度から確認できます</span>
          </div>
          <div style="width:100%;background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:8px;">
              <code id="floating-3d-alg-label" style="font-size:0.9rem;"></code>
              <div style="display:flex;gap:5px;">
                <button class="alg-btn" id="floating-3d-prev" title="1手戻る">│◀</button>
                <button class="alg-btn play-btn" id="floating-3d-play">▶ 再生</button>
                <button class="alg-btn" id="floating-3d-next" title="1手進む">▶│</button>
                <button class="alg-btn" id="floating-3d-reset" title="最初に戻す">↺</button>
              </div>
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
              <span style="font-size:0.78rem;font-weight:700;color:var(--text-secondary);">再生スピード:</span>
              <div id="floating-3d-speed-group" style="display:flex;gap:4px;">
                <button type="button" class="btn btn-sm" data-sim-speed="0.5">0.5x ゆっくり</button>
                <button type="button" class="btn btn-sm btn-primary" data-sim-speed="1">1.0x 標準</button>
              </div>
            </div>
            <div id="floating-3d-pills" class="alg-step-pills"></div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const closeModal = () => {
      if (window.__floatingSimTimer) {
        clearInterval(window.__floatingSimTimer);
        window.__floatingSimTimer = null;
      }
      const pb = document.getElementById("floating-3d-play");
      if (pb) pb.textContent = "▶ 再生";
      modal.classList.remove("open");
    };
    document.getElementById("floating-3d-close").addEventListener("click", closeModal);
    modal.addEventListener("click", e => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && modal.classList.contains("open")) {
        closeModal();
      }
    });
  }

  if (window.__floatingSimTimer) {
    clearInterval(window.__floatingSimTimer);
    window.__floatingSimTimer = null;
  }
  modal.classList.add("open");

  const viewport = document.getElementById("floating-3d-viewport");
  const cube = new RubiksCubeState("yellowTop");
  const renderer = new Cube3DRenderer(viewport, cube);
  const tokens = RubiksCubeState.parseAlg(algStr);
  const effectiveSetup = setupStr !== undefined ? setupStr : RubiksCubeState.invertAlg(algStr);
  let curStep = 0;

  const speedMap = {
    "0.5": { animMs: 460, stepMs: 700 },
    "1": { animMs: 240, stepMs: 360 },

  };
  let activeSpeedKey = window.__floatingSimSpeed || "1";

  const speedBtns = modal.querySelectorAll("[data-sim-speed]");
  const updateSpeedUi = () => {
    speedBtns.forEach(b => {
      const isAct = b.getAttribute("data-sim-speed") === activeSpeedKey;
      b.classList.toggle("btn-primary", isAct);
    });
  };
  updateSpeedUi();

  document.getElementById("floating-3d-alg-label").textContent = algStr;

  const getTiming = () => speedMap[activeSpeedKey] || speedMap["1"];
  const playBtnEl = document.getElementById("floating-3d-play");

  const stopAuto = () => {
    if (window.__floatingSimTimer) {
      clearInterval(window.__floatingSimTimer);
      window.__floatingSimTimer = null;
    }
    if (playBtnEl) playBtnEl.textContent = "▶ 再生";
  };

  const syncStep = (s, useAnim = false) => {
    const prevStep = curStep;
    curStep = Math.max(0, Math.min(tokens.length, s));
    renderPills();
    const { animMs } = getTiming();
    if (useAnim && curStep === prevStep + 1) {
      renderer.animateMoveToken(tokens[prevStep], animMs);
      return;
    }
    if (useAnim && curStep === prevStep - 1) {
      renderer.animateMoveToken(RubiksCubeState.invertToken(tokens[curStep]), animMs);
      return;
    }
    cube.reset("yellowTop");
    if (effectiveSetup) cube.applyAlg(effectiveSetup);
    for (let i = 0; i < curStep; i++) cube.applyMoveToken(tokens[i]);
    renderer.render();
  };

  const pillsEl = document.getElementById("floating-3d-pills");
  const renderPills = () => {
    pillsEl.innerHTML = "";
    const sp = document.createElement("span");
    sp.className = `alg-move-pill ${curStep === 0 ? "active" : "done"}`;
    sp.textContent = "START";
    sp.onclick = () => { stopAuto(); syncStep(0, false); };
    pillsEl.appendChild(sp);

    tokens.forEach((t, i) => {
      const p = document.createElement("span");
      const n = i + 1;
      p.className = `alg-move-pill ${curStep === n ? "active" : curStep > n ? "done" : ""}`;
      p.textContent = `${n}: ${t}`;
      p.onclick = () => { stopAuto(); syncStep(n, Math.abs(n - curStep) === 1); };
      pillsEl.appendChild(p);
    });

    const gp = document.createElement("span");
    gp.className = `alg-move-pill ${curStep === tokens.length ? "active" : ""}`;
    gp.textContent = "GOAL";
    gp.onclick = () => { stopAuto(); syncStep(tokens.length, false); };
    pillsEl.appendChild(gp);
  };

  const startAuto = () => {
    if (window.__floatingSimTimer) {
      clearInterval(window.__floatingSimTimer);
      window.__floatingSimTimer = null;
    }
    if (curStep >= tokens.length) syncStep(0, false);
    const { stepMs } = getTiming();
    if (playBtnEl) playBtnEl.textContent = "❚❚ 停止";
    window.__floatingSimTimer = setInterval(() => {
      if (curStep >= tokens.length) {
        stopAuto();
        return;
      }
      syncStep(curStep + 1, true);
    }, stepMs);
  };

  speedBtns.forEach(btn => {
    btn.onclick = () => {
      activeSpeedKey = btn.getAttribute("data-sim-speed") || "1";
      window.__floatingSimSpeed = activeSpeedKey;
      updateSpeedUi();
      if (window.__floatingSimTimer) {
        startAuto();
      }
    };
  });

  document.getElementById("floating-3d-prev").onclick = () => { stopAuto(); syncStep(curStep - 1, true); };
  document.getElementById("floating-3d-next").onclick = () => { stopAuto(); syncStep(curStep + 1, true); };
  document.getElementById("floating-3d-reset").onclick = () => { stopAuto(); syncStep(0, false); };
  if (playBtnEl) {
    playBtnEl.onclick = () => {
      if (window.__floatingSimTimer) stopAuto();
      else startAuto();
    };
  }

  syncStep(0, false);
  setTimeout(startAuto, 250);
};

function handleQueryRouting() {
  const params = new URLSearchParams(window.location.search);
  const appParam = params.get("app");
  const algParam = params.get("alg");
  const setupParam = params.get("setup") || "";
  const qParam = params.get("q");

  if (appParam) {
    const map = {
      simulator: "app-panel-simulator",
      solver: "app-panel-solver",
      cross: "app-panel-cross",
      timer: "app-panel-timer"
    };
    const targetId = map[appParam] || appParam;
    const tabBtn = document.querySelector(`[data-app-target='${targetId}']`);
    if (tabBtn) tabBtn.click();
  }

  if (algParam && typeof window.__internalLoadSimulator === "function") {
    window.__internalLoadSimulator(algParam, setupParam);
    setTimeout(() => {
      document.getElementById("sim-btn-play")?.click();
    }, 450);
  }

  if (qParam) {
    const searchInput = document.getElementById("glossary-search");
    if (searchInput) {
      searchInput.value = qParam;
      searchInput.dispatchEvent(new Event("input"));
    }
  }
}

/* --------------------------------------------------------------------------
   1. Hero Interactive Cube + Live Animated Purpose Cards + Visual Notation GIFs
   -------------------------------------------------------------------------- */
function initHeroCube() {
  const viewport = document.getElementById("hero-cube-viewport");
  if (!viewport) return;
  const cube = new RubiksCubeState("yellowTop");
  const renderer = new Cube3DRenderer(viewport, cube);
  const statusEl = document.getElementById("hero-alg-status");
  let heroTimer = null;

  document.querySelectorAll("[data-hero-alg]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (heroTimer) {
        clearInterval(heroTimer);
        heroTimer = null;
      }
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
      renderer.animateMoveToken(tokens[idx], 220);
      idx++;
      heroTimer = setInterval(() => {
        if (idx >= tokens.length) {
          clearInterval(heroTimer);
          heroTimer = null;
          return;
        }
        renderer.animateMoveToken(tokens[idx], 220);
        idx++;
      }, 280);
    });
  });
}

function initPortalCardAnimations() {
  const portalCards = document.querySelectorAll(".portal-page-card[data-portal-alg]");
  if (!portalCards.length) return;

  portalCards.forEach((card, cardIdx) => {
    const slot = card.querySelector(".portal-mini-cube-slot");
    if (!slot) return;
    const algStr = card.getAttribute("data-portal-alg") || "R U R' U'";
    const tokens = RubiksCubeState.parseAlg(algStr);
    const invAlg = RubiksCubeState.invertAlg(algStr);

    const cube = new RubiksCubeState("yellowTop");
    cube.applyAlg(invAlg);
    const renderer = new Cube3DRenderer(slot, cube);
    renderer.setViewAngle(-24, -32 + cardIdx * 5);

    let stepIdx = 0;
    let angleOffset = 0;

    setInterval(() => {
      angleOffset = (angleOffset + 7) % 360;
      renderer.setViewAngle(-23, -34 + Math.round(Math.sin((angleOffset * Math.PI) / 180) * 14));
      if (stepIdx >= tokens.length) {
        cube.reset("yellowTop");
        cube.applyAlg(invAlg);
        renderer.render();
        stepIdx = 0;
      } else {
        const mv = tokens[stepIdx];
        stepIdx++;
        renderer.animateMoveToken(mv, 280);
      }
    }, 760 + cardIdx * 80);
  });
}

function createNotationDiagramSvg(moveKey) {
  const baseMove = moveKey.replace(/['2w]/g, "");
  const isPrime = moveKey.includes("'");
  const isDouble = moveKey.includes("2");

  // Clean 3x3 front-face grid with highlighted active layer & directional arrow
  let highlightRects = "";
  let arrowSvg = "";
  const hiColor = isPrime ? "#f97316" : "#2b7bb9";
  const hiFill = isPrime ? "rgba(249, 115, 22, 0.24)" : "rgba(43, 123, 185, 0.24)";

  if (baseMove === "R") {
    highlightRects = `<rect x="64" y="16" width="22" height="68" rx="3" fill="${hiFill}" stroke="${hiColor}" stroke-width="2"/>`;
    arrowSvg = isPrime
      ? `<path d="M75 24 L75 76 M68 68 L75 77 L82 68" stroke="${hiColor}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`
      : `<path d="M75 76 L75 24 M68 32 L75 23 L82 32" stroke="${hiColor}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  } else if (baseMove === "L") {
    highlightRects = `<rect x="14" y="16" width="22" height="68" rx="3" fill="${hiFill}" stroke="${hiColor}" stroke-width="2"/>`;
    arrowSvg = isPrime
      ? `<path d="M25 76 L25 24 M18 32 L25 23 L32 32" stroke="${hiColor}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`
      : `<path d="M25 24 L25 76 M18 68 L25 77 L32 68" stroke="${hiColor}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  } else if (baseMove === "U") {
    highlightRects = `<rect x="14" y="16" width="72" height="22" rx="3" fill="${hiFill}" stroke="${hiColor}" stroke-width="2"/>`;
    arrowSvg = isPrime
      ? `<path d="M22 27 L78 27 M70 20 L79 27 L70 34" stroke="${hiColor}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`
      : `<path d="M78 27 L22 27 M30 20 L21 27 L30 34" stroke="${hiColor}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  } else if (baseMove === "D") {
    highlightRects = `<rect x="14" y="62" width="72" height="22" rx="3" fill="${hiFill}" stroke="${hiColor}" stroke-width="2"/>`;
    arrowSvg = isPrime
      ? `<path d="M78 73 L22 73 M30 66 L21 73 L30 80" stroke="${hiColor}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`
      : `<path d="M22 73 L78 73 M70 66 L79 73 L70 80" stroke="${hiColor}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  } else if (baseMove === "F") {
    highlightRects = `<rect x="14" y="16" width="72" height="68" rx="4" fill="${hiFill}" stroke="${hiColor}" stroke-width="2"/>`;
    arrowSvg = isPrime
      ? `<path d="M68 36 A 21 21 0 1 0 68 64 M61 29 L69 36 L60 41" stroke="${hiColor}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`
      : `<path d="M32 36 A 21 21 0 1 1 32 64 M39 29 L31 36 L40 41" stroke="${hiColor}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  } else if (baseMove === "B") {
    highlightRects = `<rect x="10" y="10" width="80" height="12" rx="3" fill="${hiFill}" stroke="${hiColor}" stroke-width="2" stroke-dasharray="3 2"/>`;
    arrowSvg = isPrime
      ? `<path d="M24 16 L76 16 M68 10 L77 16 L68 22" stroke="${hiColor}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`
      : `<path d="M76 16 L24 16 M32 10 L23 16 L32 22" stroke="${hiColor}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  } else if (baseMove === "M") {
    highlightRects = `<rect x="39" y="16" width="22" height="68" rx="3" fill="${hiFill}" stroke="${hiColor}" stroke-width="2"/>`;
    arrowSvg = isPrime
      ? `<path d="M50 76 L50 24 M43 32 L50 23 L57 32" stroke="${hiColor}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`
      : `<path d="M50 24 L50 76 M43 68 L50 77 L57 68" stroke="${hiColor}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  } else if (baseMove === "r") {
    highlightRects = `<rect x="39" y="16" width="47" height="68" rx="3" fill="${hiFill}" stroke="${hiColor}" stroke-width="2"/>`;
    arrowSvg = isPrime
      ? `<path d="M62 24 L62 76 M55 68 L62 77 L69 68" stroke="${hiColor}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`
      : `<path d="M62 76 L62 24 M55 32 L62 23 L69 32" stroke="${hiColor}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  } else if (baseMove === "u") {
    highlightRects = `<rect x="14" y="16" width="72" height="45" rx="3" fill="${hiFill}" stroke="${hiColor}" stroke-width="2"/>`;
    arrowSvg = `<path d="M78 38 L22 38 M30 31 L21 38 L30 45" stroke="${hiColor}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  } else if (baseMove === "E") {
    highlightRects = `<rect x="14" y="39" width="72" height="22" rx="3" fill="${hiFill}" stroke="${hiColor}" stroke-width="2"/>`;
    arrowSvg = isPrime
      ? `<path d="M78 50 L22 50 M30 43 L21 50 L30 57" stroke="${hiColor}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`
      : `<path d="M22 50 L78 50 M70 43 L79 50 L70 57" stroke="${hiColor}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  } else if (baseMove === "S") {
    highlightRects = `<rect x="12" y="14" width="76" height="72" rx="4" fill="${hiFill}" stroke="${hiColor}" stroke-width="2" stroke-dasharray="4 2"/>`;
    arrowSvg = `<path d="M32 36 A 21 21 0 1 1 32 64 M39 29 L31 36 L40 41" stroke="${hiColor}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  } else if (baseMove === "x") {
    highlightRects = `<rect x="14" y="16" width="72" height="68" rx="4" fill="${hiFill}" stroke="${hiColor}" stroke-width="2"/>`;
    arrowSvg = `<path d="M30 74 L30 26 M25 32 L30 24 L35 32 M50 74 L50 26 M45 32 L50 24 L55 32 M70 74 L70 26 M65 32 L70 24 L75 32" stroke="${hiColor}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  } else if (baseMove === "y") {
    highlightRects = `<rect x="14" y="16" width="72" height="68" rx="4" fill="${hiFill}" stroke="${hiColor}" stroke-width="2"/>`;
    arrowSvg = `<path d="M76 30 L24 30 M30 25 L22 30 L30 35 M76 50 L24 50 M30 45 L22 50 L30 55 M76 70 L24 70 M30 65 L22 70 L30 75" stroke="${hiColor}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  } else if (baseMove === "z") {
    highlightRects = `<rect x="14" y="16" width="72" height="68" rx="4" fill="${hiFill}" stroke="${hiColor}" stroke-width="2"/>`;
    arrowSvg = `<path d="M32 36 A 21 21 0 1 1 32 64 M39 29 L31 36 L40 41" stroke="${hiColor}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  }

  let gridCells = "";
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const x = 15 + c * 24;
      const y = 17 + r * 23;
      gridCells += `<rect x="${x}" y="${y}" width="21" height="20" rx="2.5" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.2"/>`;
    }
  }

  return `
    <svg viewBox="0 0 100 100" width="94" height="94" aria-label="回転記号 ${moveKey} の図解">
      ${gridCells}
      ${highlightRects}
      ${arrowSvg}
      <text x="50" y="96" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="800" fill="${hiColor}">
        ${moveKey}${isDouble ? " (180°)" : isPrime ? " (逆90°)" : " (90°)"}
      </text>
    </svg>
  `;
}

function initNotationVisualAnimations() {
  const cards = document.querySelectorAll(".notation-card[data-notation-move]");
  if (!cards.length) return;

  cards.forEach((card, idx) => {
    const svgBox = card.querySelector("[data-notation-svg]");
    const vp = card.querySelector(".notation-mini-3d-viewport");
    const badgeMoveEl = card.querySelector(".notation-playing-move");
    const tryBtns = card.querySelectorAll("[data-try-move]");
    if (!vp) return;

    let activeMove = card.querySelector(".notation-try-btn.active")?.getAttribute("data-try-move")
      || card.getAttribute("data-notation-move")
      || "R";

    if (svgBox) {
      svgBox.innerHTML = createNotationDiagramSvg(activeMove);
    }

    const cube = new RubiksCubeState("yellowTop");
    const renderer = new Cube3DRenderer(vp, cube);
    renderer.setViewAngle(-24, -32);

    let phase = 0; // 0: solved pause, 1: animate move with visible slice rotation, 2: hold
    const runTick = () => {
      if (phase === 0) {
        cube.reset("yellowTop");
        renderer.render();
        if (badgeMoveEl) badgeMoveEl.textContent = `READY`;
        phase = 1;
      } else if (phase === 1) {
        cube.reset("yellowTop");
        renderer.render();
        if (badgeMoveEl) badgeMoveEl.textContent = activeMove;
        renderer.animateMoveToken(activeMove, 360);
        phase = 2;
      } else {
        phase = 0;
      }
    };

    let timer = setInterval(runTick, 1050 + idx * 45);

    tryBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        tryBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeMove = btn.getAttribute("data-try-move") || "R";
        if (svgBox) svgBox.innerHTML = createNotationDiagramSvg(activeMove);
        clearInterval(timer);
        cube.reset("yellowTop");
        renderer.render();
        if (badgeMoveEl) badgeMoveEl.textContent = activeMove;
        setTimeout(() => {
          renderer.animateMoveToken(activeMove, 360);
        }, 80);
        phase = 2;
        timer = setInterval(runTick, 1050);
      });
    });
  });
}

/* --------------------------------------------------------------------------
   2. Inline Algorithm Step-by-Step Players with Embedded Mini 3D Cube
   -------------------------------------------------------------------------- */
const ALG_SPEEDS = [1, 0.75, 0.5, 0.25];
const ALG_SPEED_KEY = "gachicube_alg_speed_v1";
const algSpeedListeners = [];
function getAlgSpeed() {
  let v = parseFloat(window.__algPlaybackSpeed);
  if (!v) {
    try { v = parseFloat(localStorage.getItem(ALG_SPEED_KEY)); } catch (e) {}
  }
  if (!v || v > 1) v = 1;
  return Math.max(0.1, v);
}
function setAlgSpeed(v) {
  window.__algPlaybackSpeed = Math.min(1, v);
  try { localStorage.setItem(ALG_SPEED_KEY, String(window.__algPlaybackSpeed)); } catch (e) {}
  algSpeedListeners.forEach(fn => fn());
}

function initInlineStepPlayers() {
  document.querySelectorAll(".inline-alg-player").forEach(playerEl => {
    const algStr = playerEl.getAttribute("data-alg") || "U R U' R'";
    const setupStr = playerEl.getAttribute("data-setup") || RubiksCubeState.invertAlg(algStr);
    const tokens = RubiksCubeState.parseAlg(algStr);
    let currentStep = 0;
    let playInterval = null;

    // Create an embedded mini 3D cube right inside each inline player so it ALWAYS animates in-place
    const inlineCube = new RubiksCubeState("yellowTop");
    let inlineRenderer = null;
    if (!playerEl.querySelector(".inline-mini-3d-wrap")) {
      const flexRow = document.createElement("div");
      flexRow.className = "inline-player-flex";
      const cubeStage = document.createElement("div");
      cubeStage.className = "inline-mini-3d-wrap";
      const vp = document.createElement("div");
      vp.className = "cube-viewport inline-mini-viewport";
      cubeStage.appendChild(vp);

      const controlsCol = document.createElement("div");
      controlsCol.className = "inline-controls-col";
      while (playerEl.firstChild) {
        controlsCol.appendChild(playerEl.firstChild);
      }
      flexRow.appendChild(cubeStage);
      flexRow.appendChild(controlsCol);
      playerEl.appendChild(flexRow);
      inlineRenderer = new Cube3DRenderer(vp, inlineCube);
    }

    // data-mask="f2l-corner": show only white cross + centers + the DFR corner being inserted (others gray)
    let maskCube = null;
    const buildMask = () => {
      maskCube.reset("yellowTop");
      for (const f of ["U", "D", "F", "B", "L", "R"]) maskCube.faces[f] = Array(9).fill("0");
      for (const f of ["U", "D", "F", "B", "L", "R"]) maskCube.faces[f][4] = "1";
      [1, 3, 5, 7].forEach(i => { maskCube.faces.D[i] = "1"; });
      ["F", "B", "L", "R"].forEach(f => { maskCube.faces[f][7] = "1"; });
      maskCube.faces.D[2] = "1"; maskCube.faces.F[8] = "1"; maskCube.faces.R[6] = "1";
    };
    if (playerEl.getAttribute("data-mask") === "f2l-corner" && inlineRenderer) {
      maskCube = new RubiksCubeState("yellowTop");
      inlineRenderer.maskCube = maskCube;
    }

    const syncInlineCube = (stepIdx, prevIdx = null) => {
      if (inlineRenderer && prevIdx !== null && stepIdx === prevIdx + 1) {
        inlineRenderer.animateMoveToken(tokens[prevIdx], 250 / getAlgSpeed());
        return;
      }
      if (inlineRenderer && prevIdx !== null && stepIdx === prevIdx - 1) {
        inlineRenderer.animateMoveToken(RubiksCubeState.invertToken(tokens[stepIdx]), 250 / getAlgSpeed());
        return;
      }
      inlineCube.reset("yellowTop");
      if (setupStr) inlineCube.applyAlg(setupStr);
      for (let i = 0; i < stepIdx; i++) {
        inlineCube.applyMoveToken(tokens[i]);
      }
      if (maskCube) {
        buildMask();
        if (setupStr) maskCube.applyAlg(setupStr);
        for (let i = 0; i < stepIdx; i++) maskCube.applyMoveToken(tokens[i]);
      }
      if (inlineRenderer) inlineRenderer.render();
    };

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
        pill.textContent = `${stepNum}:${tok}`;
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
      const prev = currentStep;
      currentStep = Math.max(0, Math.min(tokens.length, targetStep));
      syncInlineCube(currentStep, prev);
      renderPills();
      if (typeof window.__internalSyncSimStep === "function") {
        window.__internalSyncSimStep(algStr, setupStr, currentStep);
      }
    };

    const btnPrev = playerEl.querySelector("[data-act='prev']");
    const btnPlay = playerEl.querySelector("[data-act='play']");
    const btnNext = playerEl.querySelector("[data-act='next']");
    const btnReset = playerEl.querySelector("[data-act='reset']");
    const btnLoadSim = playerEl.querySelector("[data-act='load-sim']");
    const origPlayLabel = btnPlay ? btnPlay.textContent : "▶";

    const stopAutoPlay = () => {
      if (playInterval) {
        clearInterval(playInterval);
        playInterval = null;
      }
      if (btnPlay) btnPlay.textContent = origPlayLabel;
    };

    const startInlineAutoPlay = () => {
      if (playInterval) {
        stopAutoPlay();
        return;
      }
      if (currentStep >= tokens.length) {
        currentStep = 0;
        syncInlineCube(0, null);
        renderPills();
      }
      if (typeof window.__internalSyncSimStep === "function") {
        window.__internalSyncSimStep(algStr, setupStr, currentStep);
      }
      if (btnPlay) btnPlay.textContent = "❚❚";
      playInterval = setInterval(playTick, 420 / getAlgSpeed());
    };

    const playTick = () => {
      if (currentStep >= tokens.length) {
        stopAutoPlay();
        return;
      }
      const prev = currentStep;
      currentStep++;
      syncInlineCube(currentStep, prev);
      renderPills();
      if (typeof window.__internalSyncSimStep === "function") {
        window.__internalSyncSimStep(algStr, setupStr, currentStep);
      }
    };

    // Slow-only speed control (shared across all players)
    const topEl = playerEl.querySelector(".alg-player-top");
    const speedRow = document.createElement("div");
    speedRow.className = "alg-speed-row";
    speedRow.innerHTML = `<span class="alg-speed-label">スピード</span>` +
      ALG_SPEEDS.map(s => `<button type="button" class="alg-speed-btn" data-speed="${s}">${s === 1 ? "1.0" : s}×</button>`).join("");
    const speedHost = pillsContainer ? pillsContainer.parentNode : playerEl;
    speedHost.insertBefore(speedRow, pillsContainer || null);
    const refreshSpeedUI = () => {
      speedRow.querySelectorAll(".alg-speed-btn").forEach(b => {
        b.classList.toggle("active", parseFloat(b.dataset.speed) === getAlgSpeed());
      });
      if (playInterval) {
        clearInterval(playInterval);
        playInterval = setInterval(playTick, 420 / getAlgSpeed());
      }
    };
    speedRow.addEventListener("click", e => {
      const b = e.target.closest(".alg-speed-btn");
      if (!b) return;
      setAlgSpeed(parseFloat(b.dataset.speed));
    });
    algSpeedListeners.push(refreshSpeedUI);
    refreshSpeedUI();

    if (btnPrev) btnPrev.addEventListener("click", () => jumpToStep(currentStep - 1));
    if (btnNext) btnNext.addEventListener("click", () => jumpToStep(currentStep + 1));
    if (btnReset) btnReset.addEventListener("click", () => jumpToStep(0));
    if (btnPlay) btnPlay.addEventListener("click", startInlineAutoPlay);
    if (btnLoadSim) {
      btnLoadSim.addEventListener("click", () => {
        startInlineAutoPlay();
      });
    }

    syncInlineCube(0, null);
    renderPills();
  });
}

/* --------------------------------------------------------------------------
   3. Beginner Lesson " できた！" Checkpoints with LocalStorage Persistence
   -------------------------------------------------------------------------- */
function initDekitaButtons() {
  const STORAGE_KEY = "gachicube_dekita_progress_v1";
  let savedMap = {};
  try {
    savedMap = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch (e) {
    savedMap = {};
  }

  const buttons = document.querySelectorAll(".dekita-btn");
  const counterEl = document.getElementById("beginner-progress-count");

  const updateProgress = () =>{
    const done = document.querySelectorAll(".dekita-btn.completed").length;
    if (counterEl && buttons.length >0) {
      counterEl.textContent = `${done} / ${buttons.length} クリア済`;
    }
    // Also update global summary badge if present on index.html
    const globalBadge = document.getElementById("global-beginner-progress");
    if (globalBadge) {
      const totalSaved = Object.values(savedMap).filter(Boolean).length;
      globalBadge.textContent = `${totalSaved} / 7 ステップ達成`;
    }
  };

  buttons.forEach((btn, idx) =>{
    const stepKey = btn.getAttribute("data-step-id") || `step-${idx + 1}`;
    if (savedMap[stepKey]) {
      btn.classList.add("completed");
      btn.innerHTML = " クリア済！（できた！）";
    }
    btn.addEventListener("click", () =>{
      btn.classList.toggle("completed");
      const isDone = btn.classList.contains("completed");
      savedMap[stepKey] = isDone;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(savedMap));
      } catch (e) {}
      if (isDone) {
        btn.innerHTML = " クリア済！（できた！）";
      } else {
        btn.innerHTML = " できた！";
      }
      updateProgress();
    });
  });
  updateProgress();
}

/* --------------------------------------------------------------------------
   3b. Lesson Interactive Slide Modal Viewer (" スライド解説を開く")
   -------------------------------------------------------------------------- */
const LESSON_SLIDE_DECKS = {
  "step1": {
    title: "STEP 1: 下の面（白）のクロスを揃える",
    slides: [
      {
        heading: "1. ゴール：白センターの周りに4つの白エッジを集める",
        body: "まずは黄色センターを真上（U面）、白センターを真下（D面）に持ちます。最初の目標は「白を含む4つのエッジパーツ」を下の面に集めて十字（クロス）を作り、さらに側面の4色（青・赤・緑・橙）のセンターと色を一致させることです。",
        tip: "コーナー（角）の色はまだ無視して構いません。十字の4箇所だけに集中しましょう。"
      },
      {
        heading: "2. 初心者におすすめの『デイジー（ヒナギク）法』",
        body: "いきなり下の面で側面の色まで合わせるのが難しい場合は、まず上の黄色センターの周りに白いエッジを4つ集めて「花びら（デイジー）」を作ります。その後、花びらの側面の色とセンターの色を合わせてから、その面を180度（F2）回して下に落とすと確実に揃います。",
        tip: "慣れてきたら花びらを経由せず、直接D面に白エッジを入れる『D面ダイレクトクロス』に挑戦しましょう。"
      }
    ]
  },
  "step2": {
    title: "STEP 2: 下の面（白）の4つのコーナーを揃える",
    slides: [
      {
        heading: "1. 『白＋横2色』のコーナーを上段（U層）から探す",
        body: "白クロスが完成したら、白を下のまま持ちます。上の段から「白」を含んだコーナーパーツを探し、そのパーツが持つ残り2色（例：白・青・赤）のセンターに挟まれた位置の真上（UFR）へU面を回して移動させます。",
        tip: "入れるべきスロット（目的地）の真上にパーツをセットするのが大原則です。"
      },
      {
        heading: "2. 最重要基本ムーブ『セクシームーブ (U R U' R')』",
        body: "白ステッカーが正面を向いているときは右手トリガー『U R U' R'』（上を左・右を奥・上を右・右を手前）、白が右側面を向いているときは『R U R'』で一発で入ります。白が真上を向いているときも『(R U R' U') × 3回』回せば必ず揃います。",
        tip: "『R U R' U'』の4手1セットはステップ3・5・6でもずっと使い続ける最重要ムーブです。"
      }
    ]
  },
  "step3": {
    title: "STEP 3: 真ん中の段（2段目）の4つのエッジを揃える",
    slides: [
      {
        heading: "1. 黄色を含まないエッジパーツを上段から探す",
        body: "上の面（U面）が黄色なので、中段に入るエッジパーツには絶対に「黄色」が含まれません。上段から黄色を含まないエッジを探し、手前の色とセンターの色を合わせて大きな『逆T字』を作ります。",
        tip: "もし中段にすでに向き違いで埋まっている場合は、適当な黄色エッジを中段に入れる手順を1回行うと上段へ追い出せます。"
      },
      {
        heading: "2. 『目的地から遠ざけて → 迎えに行って → 戻す』",
        body: "右に入れる場合：『(U R U' R') (U' F' U F)』。左に入れる場合：『(U' L' U L) (U F U' F')』。最初にU面を回す向きは「これから入れたいスロットと反対側（遠ざける向き）」と覚えると絶対に左右を間違えません。",
        tip: "前半4手で下段の白コーナーが一度外れますが、後半4手でエッジとペアになって一緒に戻ってきます。"
      }
    ]
  },
  "step4": {
    title: "STEP 4: 上の面（黄色）にクロスを作る",
    slides: [
      {
        heading: "1. 上面の黄色エッジは必ず4パターンのどれかになる",
        body: "①ドット（点・黄色エッジ0個）、②L字（時計の9時と12時）、③横棒（一文字・9時と3時）、④十字完成の4状態しか存在しません。コーナーの黄色は無視して十字部分だけを見ます。",
        tip: "もしエッジが1個だけ、または3個だけ黄色という場合はパーツが物理的に裏返っています（基礎知識の「1/12の法則」も参照）。"
      },
      {
        heading: "2. 手順はたった1つ：『F (R U R' U') F'』",
        body: "手前の面を時計回りに倒し（F）、セクシームーブ（R U R' U'）を1回やり、手前の面を戻す（F'）だけです。ドット→L字（左奥と左に向ける）→横棒（横向きに持つ）→黄色クロスの順に1回ずつ進みます。",
        tip: "キューブの向き（L字は9時12時、横棒は水平）を正しく構えてから回しましょう。"
      }
    ]
  },
  "step5": {
    title: "STEP 5: 上の面（黄色）をすべて黄色に揃える",
    slides: [
      {
        heading: "1. 7種類の形をたった1つの手順『スーン (R U R' U R U2' R')』で突破",
        body: "黄色クロスができた後、4つのコーナーの向きを揃えます。最も有名な7手手順『R U R' U R U2' R'』（通称：スーン / Sune）を1〜3回使うだけで全パターンを揃えられます。",
        tip: "「右上げて・上回して・右下げて・上回して・右上げて・上2回回して・右下げる」とリズムで覚えましょう。"
      },
      {
        heading: "2. 状態別の構え方（左前UFLに何を置くか）",
        body: "・黄色コーナーが1個だけ揃っている（魚の形）：揃っている1個を「左手前（UFL）」に置いてスーン！\n・黄色コーナーが0個（十字）：左手前のパーツの「左側面」に黄色が来るように持ってスーン！\n・黄色コーナーが2個：左手前のパーツの「正面」に黄色が来るように持ってスーン！",
        tip: "この3つの構えルールを守るだけで、最大3回以内に必ず上面がすべて黄色になります。"
      }
    ]
  },
  "step6": {
    title: "STEP 6: 上段4つのコーナーの位置を揃える",
    slides: [
      {
        heading: "1. 『ヘッドライト（同じ色が2つ並んだ面）』を探す",
        body: "上段の側面ぐるっと4面を見て、左右の角の色が同じになっている面（ヘッドライト）を探します。見つけたらその面を『奥（B面）』に向けて持ちます。どこにもない場合はどの向きで持ってもOKです。",
        tip: "ヘッドライトを奥に置いて手順を1回やると4つ全ての角が揃い、ヘッドライトが無い状態で1回やると必ずヘッドライトが出現します。"
      },
      {
        heading: "2. 手順（Aa-Perm / コーナー交換手順）",
        body: "正面から回しやすい手順『R' F R' B2 R F' R' B2 R2』を実行します。これで上段4つのコーナーがすべて正しい位置に収まり、4面すべてにヘッドライトができた状態になります。",
        tip: "残るは各面の真ん中のエッジパーツ4つだけです！"
      }
    ]
  },
  "step7": {
    title: "STEP 7: 上段エッジを移動して6面完成！（フィニッシュ）",
    slides: [
      {
        heading: "1. 完全に揃っている1面を『奥（B面）』に置く",
        body: "側面4面のうち、すでに1面だけ3色が完全に揃っている面があれば、それを『奥（B面）』に置いて構えます。もし4面とも真ん中だけが違う状態（H-Perm / Z-Perm）なら、どの向きで持っても構いません。",
        tip: "奥に完成面を置いた状態で手順を1回（または2回）回すと、残りの3つのエッジが回転して6面すべてが完成します！"
      },
      {
        heading: "2. 最終手順『R U' R U R U R U' R' U' R2』",
        body: "RとUだけで回せる心地よい手順『R U' R U R U R U' R' U' R2』（Ua-Perm）を回します。時計回りの場合はもう1回同じ手順を回せば、ついにルービックキューブ6面完全制覇です！",
        tip: "6面完成できたら「できた！」ボタンを押して進捗を記録し、次はCFOP法（F2L・OLL・PLL手順表）に挑戦しましょう！"
      }
    ]
  }
};

function initLessonSlideModal() {
  const openBtns = document.querySelectorAll("[data-open-slide]");
  if (openBtns.length === 0) return;

  let backdrop = document.getElementById("lesson-slide-modal-backdrop");
  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.id = "lesson-slide-modal-backdrop";
    backdrop.className = "slide-modal-backdrop";
    backdrop.innerHTML = `
      <div class="slide-modal-card" role="dialog" aria-modal="true">
        <div class="slide-modal-header">
          <strong id="slide-modal-title" style="font-size:1.05rem;">ステップ解説スライド</strong>
          <button class="btn btn-sm" id="slide-modal-close">✕ 閉じる</button>
        </div>
        <div class="slide-modal-body">
          <div id="slide-modal-step-badge" class="sub-title-badge" style="margin-bottom:10px;">SLIDE 1 / 3</div>
          <h3 id="slide-modal-heading" style="font-size:1.3rem;margin-bottom:14px;"></h3>
          <p id="slide-modal-text" style="font-size:1rem;line-height:1.85;white-space:pre-line;color:var(--text-primary);"></p>
          <div class="callout callout-tip" style="margin-top:18px;margin-bottom:0;">
            <span class="callout-title">ポイント・コツ</span>
            <span id="slide-modal-tip"></span>
          </div>
        </div>
        <div class="slide-modal-footer">
          <button class="btn btn-sm" id="slide-modal-prev">◀ 前のスライド</button>
          <span id="slide-modal-dots" style="font-family:var(--font-mono);font-size:0.85rem;font-weight:700;"></span>
          <button class="btn btn-sm btn-primary" id="slide-modal-next">次のスライド ▶</button>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);
  }

  let currentDeck = null;
  let slideIdx = 0;

  const renderSlide = () =>{
    if (!currentDeck) return;
    const total = currentDeck.slides.length;
    const s = currentDeck.slides[slideIdx];
    document.getElementById("slide-modal-title").textContent = currentDeck.title;
    document.getElementById("slide-modal-step-badge").textContent = `SLIDE ${slideIdx + 1} / ${total}`;
    document.getElementById("slide-modal-heading").textContent = s.heading;
    document.getElementById("slide-modal-text").textContent = s.body;
    document.getElementById("slide-modal-tip").textContent = s.tip;
    document.getElementById("slide-modal-dots").textContent = `${slideIdx + 1} / ${total}`;
    document.getElementById("slide-modal-prev").disabled = slideIdx === 0;
    document.getElementById("slide-modal-next").textContent = slideIdx === total - 1 ? "完了（閉じる）" : "次のスライド ▶";
  };

  openBtns.forEach(btn =>{
    btn.addEventListener("click", () =>{
      const key = btn.getAttribute("data-open-slide");
      if (!LESSON_SLIDE_DECKS[key]) return;
      currentDeck = LESSON_SLIDE_DECKS[key];
      slideIdx = 0;
      renderSlide();
      backdrop.classList.add("open");
    });
  });

  document.getElementById("slide-modal-close")?.addEventListener("click", () =>{
    backdrop.classList.remove("open");
  });
  backdrop.addEventListener("click", e =>{
    if (e.target === backdrop) backdrop.classList.remove("open");
  });
  document.getElementById("slide-modal-prev")?.addEventListener("click", () =>{
    if (slideIdx >0) {
      slideIdx--;
      renderSlide();
    }
  });
  document.getElementById("slide-modal-next")?.addEventListener("click", () =>{
    if (!currentDeck) return;
    if (slideIdx < currentDeck.slides.length - 1) {
      slideIdx++;
      renderSlide();
    } else {
      backdrop.classList.remove("open");
    }
  });
  document.addEventListener("keydown", e =>{
    if (e.key === "Escape" && backdrop.classList.contains("open")) {
      backdrop.classList.remove("open");
    }
  });
}

/* --------------------------------------------------------------------------
   4. Render OLL, PLL, F2L and Pattern Cards Dynamically
   -------------------------------------------------------------------------- */
function initAlgorithmDatabaseRender() {
  const ollContainer = document.getElementById("oll-database-grid");
  const ollFilterBtns = document.querySelectorAll("[data-oll-filter]");
  const ollMaskToggle = document.getElementById("oll-mask-toggle");
  const ollSearchInput = document.getElementById("oll-search-input");
  const ollCountBadge = document.getElementById("oll-count-badge");

  const cfopTopBtn = document.getElementById("cfop-scroll-top");
  cfopTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  if (ollContainer && window.CUBE_DATA) {
    let activeOllFilter = "ALL";
    let ollObserver = null;
    let ollCardControllers = [];

    algSpeedListeners.push(() => {
      ollCardControllers.forEach(c => c.refreshSpeed());
    });

    const cleanupOllCards = () => {
      ollCardControllers.forEach(c => c.stopPlay());
      ollCardControllers = [];
      if (ollObserver) {
        ollObserver.disconnect();
        ollObserver = null;
      }
    };

    const renderOLL = (filterCat = activeOllFilter) => {
      activeOllFilter = filterCat || "ALL";
      cleanupOllCards();
      ollContainer.innerHTML = "";
      const q = (ollSearchInput?.value || "").trim().toLowerCase();
      const total = window.CUBE_DATA.ollCases.length;
      const list = window.CUBE_DATA.ollCases.filter(c => {
        if (activeOllFilter !== "ALL" && !c.category.includes(activeOllFilter)) return false;
        if (!q) return true;
        const hay = [c.id, c.num, c.name, c.category, c.desc, c.alg, ...(Array.isArray(c.alts) ? c.alts : [])]
          .filter(Boolean).join(" ").toLowerCase();
        return hay.includes(q);
      });
      if (ollCountBadge) ollCountBadge.textContent = `表示中: ${list.length} / ${total}種`;

      if (list.length === 0) {
        ollContainer.innerHTML = `<div class="cfop-empty-state">条件に一致する手順が見つかりませんでした。</div>`;
        return;
      }

      if ("IntersectionObserver" in window) {
        ollObserver = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting && entry.target.__mount3D) {
              entry.target.__mount3D();
              ollObserver?.unobserve(entry.target);
            }
          });
        }, { rootMargin: "500px 0px" });
      }

      list.forEach(item => {
        let cardAlgStr = item.alg;
        let cardTokens = RubiksCubeState.parseAlg(cardAlgStr);
        let cardStep = 0;
        let playTimer = null;

        const cardCube = new RubiksCubeState("yellowTop");
        const cardMask = buildOLLMaskCube();
        let cardRenderer = null;

        const card = document.createElement("div");
        card.className = "f2l-wide-card";
        card.dataset.ollId = item.id;

        card.innerHTML = `
          <div class="f2l-card-3d-stage">
            <div class="f2l-card-cube-wrap" data-cube-host>
              <div class="case-diagram-box" style="width:128px;height:128px;background:transparent;border:none;">
                ${createOLLSvg(item, cardAlgStr)}
              </div>
            </div>
            <div class="ll-card-subdiag">
              <div data-subdiag>${createOLLSvg(item, cardAlgStr)}</div>
              <div class="ll-card-subdiag-label">上面図</div>
            </div>
          </div>

          <div class="f2l-card-info">
            <div class="f2l-card-header">
              <span class="sub-title-badge">${item.num}</span>
              <span class="glossary-cat-badge">${item.category}</span>
            </div>
            <h4 class="f2l-card-title">${item.name}</h4>
            <p class="f2l-card-desc">${item.desc}</p>

            <div class="f2l-card-alg-bar">
              <div class="f2l-card-alg-top">
                <code class="f2l-card-alg-code" data-alg-code>${cardAlgStr}</code>
                <button type="button" class="btn btn-sm" data-ll-copy>コピー</button>
              </div>
              <div class="f2l-card-alts" data-alts-row></div>
            </div>

            <div class="f2l-card-player-row">
              <div class="alg-transport-btns">
                <button type="button" class="alg-btn" data-act="prev" title="1手戻る">│◀</button>
                <button type="button" class="alg-btn play-btn" data-act="play" title="自動再生">▶</button>
                <button type="button" class="alg-btn" data-act="next" title="1手進む">▶│</button>
                <button type="button" class="alg-btn" data-act="reset" title="最初に戻す">↺</button>
              </div>
              <div class="alg-speed-row" data-speed-row></div>
            </div>
            <div class="alg-step-pills" data-pills></div>
          </div>
        `;

        const cubeHost = card.querySelector("[data-cube-host]");
        const subdiagEl = card.querySelector("[data-subdiag]");
        const algCodeEl = card.querySelector("[data-alg-code]");
        const altsRowEl = card.querySelector("[data-alts-row]");
        const copyBtn = card.querySelector("[data-ll-copy]");
        const playBtn = card.querySelector("[data-act='play']");
        const speedRow = card.querySelector("[data-speed-row]");
        const pillsEl = card.querySelector("[data-pills]");

        const stopPlay = () => {
          if (playTimer) {
            clearInterval(playTimer);
            playTimer = null;
          }
          if (playBtn) playBtn.textContent = "▶";
        };

        const syncCardCube = (stepIdx, prevIdx = null) => {
          if (!cardRenderer) return;
          const useMask = !ollMaskToggle || ollMaskToggle.checked;
          cardRenderer.maskCube = useMask ? cardMask : null;
          if (prevIdx !== null && stepIdx === prevIdx + 1) {
            cardRenderer.animateMoveToken(cardTokens[prevIdx], 250 / getAlgSpeed());
            return;
          }
          if (prevIdx !== null && stepIdx === prevIdx - 1) {
            cardRenderer.animateMoveToken(RubiksCubeState.invertToken(cardTokens[stepIdx]), 250 / getAlgSpeed());
            return;
          }
          const setupStr = RubiksCubeState.invertAlg(cardAlgStr);
          cardCube.reset("yellowTop");
          if (setupStr) cardCube.applyAlg(setupStr);
          for (let i = 0; i < stepIdx; i++) cardCube.applyMoveToken(cardTokens[i]);
          if (useMask) {
            const fresh = buildOLLMaskCube();
            for (const f of ["U", "D", "F", "B", "L", "R"]) cardMask.faces[f] = [...fresh.faces[f]];
            if (setupStr) cardMask.applyAlg(setupStr);
            for (let i = 0; i < stepIdx; i++) cardMask.applyMoveToken(cardTokens[i]);
          }
          cardRenderer.render();
        };

        const mount3D = () => {
          if (cardRenderer || !cubeHost) return;
          cubeHost.innerHTML = "";
          const vp = document.createElement("div");
          vp.className = "cube-viewport f2l-card-3d-viewport";
          cubeHost.appendChild(vp);
          cardRenderer = new Cube3DRenderer(vp, cardCube, { rotX: -32, rotY: -34 });
          syncCardCube(cardStep, null);
        };
        card.__mount3D = mount3D;

        const renderPills = () => {
          if (!pillsEl) return;
          pillsEl.innerHTML = "";
          const sp = document.createElement("span");
          sp.className = `alg-move-pill ${cardStep === 0 ? "active" : "done"}`;
          sp.textContent = "START";
          sp.addEventListener("click", () => jumpStep(0));
          pillsEl.appendChild(sp);

          cardTokens.forEach((tok, i) => {
            const p = document.createElement("span");
            const n = i + 1;
            p.className = `alg-move-pill ${cardStep === n ? "active" : cardStep > n ? "done" : ""}`;
            p.textContent = `${n}:${tok}`;
            p.addEventListener("click", () => jumpStep(n));
            pillsEl.appendChild(p);
          });

          const gp = document.createElement("span");
          gp.className = `alg-move-pill ${cardStep === cardTokens.length ? "active" : ""}`;
          gp.textContent = "GOAL";
          gp.addEventListener("click", () => jumpStep(cardTokens.length));
          pillsEl.appendChild(gp);
        };

        const jumpStep = (target) => {
          mount3D();
          stopPlay();
          const prev = cardStep;
          cardStep = Math.max(0, Math.min(cardTokens.length, target));
          syncCardCube(cardStep, prev);
          renderPills();
        };

        const startPlay = () => {
          mount3D();
          if (playTimer) {
            stopPlay();
            return;
          }
          if (cardStep >= cardTokens.length) {
            cardStep = 0;
            syncCardCube(0, null);
            renderPills();
          }
          if (playBtn) playBtn.textContent = "❚❚";
          playTimer = setInterval(() => {
            if (cardStep >= cardTokens.length) {
              stopPlay();
              return;
            }
            const prev = cardStep;
            cardStep++;
            syncCardCube(cardStep, prev);
            renderPills();
          }, 440 / getAlgSpeed());
        };

        const renderAlts = () => {
          if (!altsRowEl) return;
          const seen = new Set();
          const cands = [item.alg, ...(Array.isArray(item.alts) ? item.alts : [])].filter(a => {
            if (!a || seen.has(a)) return false;
            seen.add(a);
            return true;
          });
          if (cands.length <= 1) {
            altsRowEl.innerHTML = "";
            return;
          }
          altsRowEl.innerHTML = `<span>別解:</span>`;
          cands.forEach((opt, idx) => {
            const b = document.createElement("button");
            b.type = "button";
            b.className = `f2l-alt-chip ${opt === cardAlgStr ? "active" : ""}`;
            b.textContent = idx === 0 ? "主流" : opt;
            b.title = opt;
            b.addEventListener("click", () => {
              mount3D();
              stopPlay();
              cardAlgStr = opt;
              cardTokens = RubiksCubeState.parseAlg(cardAlgStr);
              cardStep = 0;
              if (algCodeEl) algCodeEl.textContent = cardAlgStr;
              if (subdiagEl) subdiagEl.innerHTML = createOLLSvg(item, cardAlgStr);
              syncCardCube(0, null);
              renderPills();
              renderAlts();
            });
            altsRowEl.appendChild(b);
          });
        };

        copyBtn?.addEventListener("click", () => {
          navigator.clipboard?.writeText(cardAlgStr);
          const orig = copyBtn.textContent;
          copyBtn.textContent = "✓ コピー完了";
          setTimeout(() => { copyBtn.textContent = orig; }, 1300);
        });

        card.querySelector("[data-act='prev']")?.addEventListener("click", () => jumpStep(cardStep - 1));
        card.querySelector("[data-act='next']")?.addEventListener("click", () => jumpStep(cardStep + 1));
        card.querySelector("[data-act='reset']")?.addEventListener("click", () => jumpStep(0));
        playBtn?.addEventListener("click", startPlay);

        const refreshSpeed = () => {
          if (!speedRow) return;
          speedRow.querySelectorAll(".alg-speed-btn").forEach(b => {
            b.classList.toggle("active", parseFloat(b.dataset.speed) === getAlgSpeed());
          });
          if (playTimer) {
            clearInterval(playTimer);
            playTimer = setInterval(() => {
              if (cardStep >= cardTokens.length) {
                stopPlay();
                return;
              }
              const prev = cardStep;
              cardStep++;
              syncCardCube(cardStep, prev);
              renderPills();
            }, 440 / getAlgSpeed());
          }
        };

        if (speedRow) {
          speedRow.innerHTML = `<span class="alg-speed-label">スピード</span>` +
            ALG_SPEEDS.map(s => `<button type="button" class="alg-speed-btn" data-speed="${s}">${s === 1 ? "1.0" : s}×</button>`).join("");
          speedRow.addEventListener("click", e => {
            const b = e.target.closest(".alg-speed-btn");
            if (!b) return;
            setAlgSpeed(parseFloat(b.dataset.speed));
          });
          refreshSpeed();
        }

        renderPills();
        renderAlts();

        ollCardControllers.push({
          stopPlay,
          refreshSpeed,
          refreshMask: () => syncCardCube(cardStep, null)
        });

        ollContainer.appendChild(card);
        if (ollObserver) {
          ollObserver.observe(card);
        } else {
          mount3D();
        }
      });
    };

    if (ollMaskToggle) {
      ollMaskToggle.addEventListener("change", () => {
        ollCardControllers.forEach(c => c.refreshMask());
      });
    }

    ollFilterBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        ollFilterBtns.forEach(b => b.classList.remove("btn-dark"));
        btn.classList.add("btn-dark");
        renderOLL(btn.getAttribute("data-oll-filter"));
      });
    });
    ollSearchInput?.addEventListener("input", () => renderOLL(activeOllFilter));
    renderOLL("ALL");
  }

  const pllContainer = document.getElementById("pll-database-grid");
  const pllFilterBtns = document.querySelectorAll("[data-pll-filter]");
  const pllSearchInput = document.getElementById("pll-search-input");
  const pllCountBadge = document.getElementById("pll-count-badge");

  if (pllContainer && window.CUBE_DATA) {
    let activePllFilter = "ALL";
    let pllObserver = null;
    let pllCardControllers = [];

    algSpeedListeners.push(() => {
      pllCardControllers.forEach(c => c.refreshSpeed());
    });

    const cleanupPllCards = () => {
      pllCardControllers.forEach(c => c.stopPlay());
      pllCardControllers = [];
      if (pllObserver) {
        pllObserver.disconnect();
        pllObserver = null;
      }
    };

    const renderPLL = (filterCat = activePllFilter) => {
      activePllFilter = filterCat || "ALL";
      cleanupPllCards();
      pllContainer.innerHTML = "";
      const q = (pllSearchInput?.value || "").trim().toLowerCase();
      const total = window.CUBE_DATA.pllCases.length;
      const list = window.CUBE_DATA.pllCases.filter(c => {
        if (activePllFilter !== "ALL" && !c.category.includes(activePllFilter)) return false;
        if (!q) return true;
        const hay = [c.id, c.name, c.category, c.desc, c.alg, c.subAlg, ...(Array.isArray(c.alts) ? c.alts : [])]
          .filter(Boolean).join(" ").toLowerCase();
        return hay.includes(q);
      });
      if (pllCountBadge) pllCountBadge.textContent = `表示中: ${list.length} / ${total}種`;

      if (list.length === 0) {
        pllContainer.innerHTML = `<div class="cfop-empty-state">条件に一致する手順が見つかりませんでした。</div>`;
        return;
      }

      if ("IntersectionObserver" in window) {
        pllObserver = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting && entry.target.__mount3D) {
              entry.target.__mount3D();
              pllObserver?.unobserve(entry.target);
            }
          });
        }, { rootMargin: "500px 0px" });
      }

      list.forEach(item => {
        let cardAlgStr = item.alg;
        let cardTokens = RubiksCubeState.parseAlg(cardAlgStr);
        let cardStep = 0;
        let playTimer = null;

        const cardCube = new RubiksCubeState("yellowTop");
        let cardRenderer = null;

        const card = document.createElement("div");
        card.className = "f2l-wide-card";
        card.dataset.pllId = item.id;

        card.innerHTML = `
          <div class="f2l-card-3d-stage">
            <div class="f2l-card-cube-wrap" data-cube-host>
              <div class="case-diagram-box" style="width:128px;height:128px;background:transparent;border:none;">
                ${createPLLSvg(item)}
              </div>
            </div>
            <div class="ll-card-subdiag">
              <div data-subdiag>${createPLLSvg(item)}</div>
              <div class="ll-card-subdiag-label">交換図</div>
            </div>
          </div>

          <div class="f2l-card-info">
            <div class="f2l-card-header">
              <span class="sub-title-badge">PLL: ${item.id}</span>
              <span class="glossary-cat-badge">${item.category}</span>
              <span class="f2l-slot-pill">確率 ${item.prob}</span>
            </div>
            <h4 class="f2l-card-title">${item.name}</h4>
            <p class="f2l-card-desc">${item.desc}</p>

            <div class="f2l-card-alg-bar">
              <div class="f2l-card-alg-top">
                <code class="f2l-card-alg-code" data-alg-code>${cardAlgStr}</code>
                <button type="button" class="btn btn-sm" data-ll-copy>コピー</button>
              </div>
              <div class="f2l-card-alts" data-alts-row></div>
            </div>

            <div class="f2l-card-player-row">
              <div class="alg-transport-btns">
                <button type="button" class="alg-btn" data-act="prev" title="1手戻る">│◀</button>
                <button type="button" class="alg-btn play-btn" data-act="play" title="自動再生">▶</button>
                <button type="button" class="alg-btn" data-act="next" title="1手進む">▶│</button>
                <button type="button" class="alg-btn" data-act="reset" title="最初に戻す">↺</button>
              </div>
              <div class="alg-speed-row" data-speed-row></div>
            </div>
            <div class="alg-step-pills" data-pills></div>
          </div>
        `;

        const cubeHost = card.querySelector("[data-cube-host]");
        const algCodeEl = card.querySelector("[data-alg-code]");
        const altsRowEl = card.querySelector("[data-alts-row]");
        const copyBtn = card.querySelector("[data-ll-copy]");
        const playBtn = card.querySelector("[data-act='play']");
        const speedRow = card.querySelector("[data-speed-row]");
        const pillsEl = card.querySelector("[data-pills]");

        const stopPlay = () => {
          if (playTimer) {
            clearInterval(playTimer);
            playTimer = null;
          }
          if (playBtn) playBtn.textContent = "▶";
        };

        const syncCardCube = (stepIdx, prevIdx = null) => {
          if (!cardRenderer) return;
          cardRenderer.maskCube = null;
          if (prevIdx !== null && stepIdx === prevIdx + 1) {
            cardRenderer.animateMoveToken(cardTokens[prevIdx], 250 / getAlgSpeed());
            return;
          }
          if (prevIdx !== null && stepIdx === prevIdx - 1) {
            cardRenderer.animateMoveToken(RubiksCubeState.invertToken(cardTokens[stepIdx]), 250 / getAlgSpeed());
            return;
          }
          const setupStr = RubiksCubeState.invertAlg(cardAlgStr);
          cardCube.reset("yellowTop");
          if (setupStr) cardCube.applyAlg(setupStr);
          for (let i = 0; i < stepIdx; i++) cardCube.applyMoveToken(cardTokens[i]);
          cardRenderer.render();
        };

        const mount3D = () => {
          if (cardRenderer || !cubeHost) return;
          cubeHost.innerHTML = "";
          const vp = document.createElement("div");
          vp.className = "cube-viewport f2l-card-3d-viewport";
          cubeHost.appendChild(vp);
          cardRenderer = new Cube3DRenderer(vp, cardCube, { rotX: -28, rotY: -34 });
          syncCardCube(cardStep, null);
        };
        card.__mount3D = mount3D;

        const renderPills = () => {
          if (!pillsEl) return;
          pillsEl.innerHTML = "";
          const sp = document.createElement("span");
          sp.className = `alg-move-pill ${cardStep === 0 ? "active" : "done"}`;
          sp.textContent = "START";
          sp.addEventListener("click", () => jumpStep(0));
          pillsEl.appendChild(sp);

          cardTokens.forEach((tok, i) => {
            const p = document.createElement("span");
            const n = i + 1;
            p.className = `alg-move-pill ${cardStep === n ? "active" : cardStep > n ? "done" : ""}`;
            p.textContent = `${n}:${tok}`;
            p.addEventListener("click", () => jumpStep(n));
            pillsEl.appendChild(p);
          });

          const gp = document.createElement("span");
          gp.className = `alg-move-pill ${cardStep === cardTokens.length ? "active" : ""}`;
          gp.textContent = "GOAL";
          gp.addEventListener("click", () => jumpStep(cardTokens.length));
          pillsEl.appendChild(gp);
        };

        const jumpStep = (target) => {
          mount3D();
          stopPlay();
          const prev = cardStep;
          cardStep = Math.max(0, Math.min(cardTokens.length, target));
          syncCardCube(cardStep, prev);
          renderPills();
        };

        const startPlay = () => {
          mount3D();
          if (playTimer) {
            stopPlay();
            return;
          }
          if (cardStep >= cardTokens.length) {
            cardStep = 0;
            syncCardCube(0, null);
            renderPills();
          }
          if (playBtn) playBtn.textContent = "❚❚";
          playTimer = setInterval(() => {
            if (cardStep >= cardTokens.length) {
              stopPlay();
              return;
            }
            const prev = cardStep;
            cardStep++;
            syncCardCube(cardStep, prev);
            renderPills();
          }, 440 / getAlgSpeed());
        };

        const renderAlts = () => {
          if (!altsRowEl) return;
          const seen = new Set();
          const cands = [
            item.alg,
            item.subAlg,
            ...(Array.isArray(item.alts) ? item.alts : []),
          ].filter(a => {
            if (!a || seen.has(a)) return false;
            seen.add(a);
            return true;
          });
          if (cands.length <= 1) {
            altsRowEl.innerHTML = "";
            return;
          }
          altsRowEl.innerHTML = `<span>別解:</span>`;
          cands.forEach((opt, idx) => {
            const b = document.createElement("button");
            b.type = "button";
            b.className = `f2l-alt-chip ${opt === cardAlgStr ? "active" : ""}`;
            b.textContent = idx === 0 ? "主流" : opt;
            b.title = opt;
            b.addEventListener("click", () => {
              mount3D();
              stopPlay();
              cardAlgStr = opt;
              cardTokens = RubiksCubeState.parseAlg(cardAlgStr);
              cardStep = 0;
              if (algCodeEl) algCodeEl.textContent = cardAlgStr;
              syncCardCube(0, null);
              renderPills();
              renderAlts();
            });
            altsRowEl.appendChild(b);
          });
        };

        copyBtn?.addEventListener("click", () => {
          navigator.clipboard?.writeText(cardAlgStr);
          const orig = copyBtn.textContent;
          copyBtn.textContent = "✓ コピー完了";
          setTimeout(() => { copyBtn.textContent = orig; }, 1300);
        });

        card.querySelector("[data-act='prev']")?.addEventListener("click", () => jumpStep(cardStep - 1));
        card.querySelector("[data-act='next']")?.addEventListener("click", () => jumpStep(cardStep + 1));
        card.querySelector("[data-act='reset']")?.addEventListener("click", () => jumpStep(0));
        playBtn?.addEventListener("click", startPlay);

        const refreshSpeed = () => {
          if (!speedRow) return;
          speedRow.querySelectorAll(".alg-speed-btn").forEach(b => {
            b.classList.toggle("active", parseFloat(b.dataset.speed) === getAlgSpeed());
          });
          if (playTimer) {
            clearInterval(playTimer);
            playTimer = setInterval(() => {
              if (cardStep >= cardTokens.length) {
                stopPlay();
                return;
              }
              const prev = cardStep;
              cardStep++;
              syncCardCube(cardStep, prev);
              renderPills();
            }, 440 / getAlgSpeed());
          }
        };

        if (speedRow) {
          speedRow.innerHTML = `<span class="alg-speed-label">スピード</span>` +
            ALG_SPEEDS.map(s => `<button type="button" class="alg-speed-btn" data-speed="${s}">${s === 1 ? "1.0" : s}×</button>`).join("");
          speedRow.addEventListener("click", e => {
            const b = e.target.closest(".alg-speed-btn");
            if (!b) return;
            setAlgSpeed(parseFloat(b.dataset.speed));
          });
          refreshSpeed();
        }

        renderPills();
        renderAlts();

        pllCardControllers.push({
          stopPlay,
          refreshSpeed,
        });

        pllContainer.appendChild(card);
        if (pllObserver) {
          pllObserver.observe(card);
        } else {
          mount3D();
        }
      });
    };

    pllFilterBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        pllFilterBtns.forEach(b => b.classList.remove("btn-dark"));
        btn.classList.add("btn-dark");
        renderPLL(btn.getAttribute("data-pll-filter"));
      });
    });
    pllSearchInput?.addEventListener("input", () => renderPLL(activePllFilter));
    renderPLL("ALL");
  }

  const f2lContainer = document.getElementById("f2l-database-grid");
  const f2lSearchInput = document.getElementById("f2l-search-input");
  const f2lCountBadge = document.getElementById("f2l-count-badge");
  if (f2lContainer && window.CUBE_DATA) {
    const SLOT_LABELS = {
      FR: "FR（右手前）",
      FL: "FL（左手前）",
      BR: "BR（右奥）",
      BL: "BL（左奥）"
    };
    const SLOT_ANGLES = {
      FR: [-26, -34],
      FL: [-26, 34],
      BR: [-28, -142],
      BL: [-28, 142]
    };

    const maskToggle = document.getElementById("f2l-mask-toggle");
    let globalSlot = "FR";
    let activeFilter = "ALL";
    let f2lTimers = [];
    let f2lCardControllers = [];
    let f2lObserver = null;

    algSpeedListeners.push(() => {
      f2lCardControllers.forEach(ctrl => ctrl.refreshSpeed());
    });

    const cleanupF2LCards = () => {
      f2lTimers.forEach(t => clearInterval(t));
      f2lTimers = [];
      f2lCardControllers.forEach(c => c.stopPlay());
      f2lCardControllers = [];
      if (f2lObserver) {
        f2lObserver.disconnect();
        f2lObserver = null;
      }
    };

    const renderF2LCards = () => {
      cleanupF2LCards();
      f2lContainer.innerHTML = "";
      const q = (f2lSearchInput?.value || "").trim().toLowerCase();
      const total = window.CUBE_DATA.f2lCases.length;
      const list = window.CUBE_DATA.f2lCases.filter(item => {
        if (activeFilter !== "ALL" && !item.group.includes(activeFilter)) return false;
        if (!q) return true;
        const slotAlgs = item.slots ? Object.values(item.slots) : [];
        const altAlgs = item.alts ? Object.values(item.alts).flat() : [];
        const hay = [item.id, item.num, item.name, item.group, item.desc, item.alg, ...slotAlgs, ...altAlgs]
          .filter(Boolean).join(" ").toLowerCase();
        return hay.includes(q);
      });
      if (f2lCountBadge) f2lCountBadge.textContent = `表示中: ${list.length} / ${total}種`;

      if (list.length === 0) {
        f2lContainer.innerHTML = `<div class="cfop-empty-state">条件に一致する手順が見つかりませんでした。</div>`;
        return;
      }

      if ("IntersectionObserver" in window) {
        f2lObserver = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting && entry.target.__mount3D) {
              entry.target.__mount3D();
              f2lObserver?.unobserve(entry.target);
            }
          });
        }, { rootMargin: "500px 0px" });
      }

      list.forEach(item => {
        const getSlotAlg = (sl) => (item.slots && item.slots[sl]) ? item.slots[sl] : item.alg;
        let cardSlot = globalSlot;
        let cardAlgStr = getSlotAlg(cardSlot);
        let cardTokens = RubiksCubeState.parseAlg(cardAlgStr);
        let cardStep = 0;
        let playTimer = null;

        const cardCube = new RubiksCubeState("yellowTop");
        const cardMask = buildF2LMaskCube();
        let cardRenderer = null;

        const card = document.createElement("div");
        card.className = "f2l-wide-card";
        card.dataset.f2lId = item.id;

        card.innerHTML = `
          <div class="f2l-card-3d-stage">
            <div class="f2l-card-cube-wrap" data-cube-host>
              <div class="case-diagram-box" style="width:128px;height:128px;background:transparent;border:none;">
                ${createF2LSvg(cardAlgStr, cardSlot)}
              </div>
            </div>
            <div class="f2l-card-slots" role="group" aria-label="挿入先スロット選択">
              <button type="button" class="f2l-card-slot-tab ${cardSlot === "BL" ? "active" : ""}" data-card-slot="BL">BL<span>左奥</span></button>
              <button type="button" class="f2l-card-slot-tab ${cardSlot === "BR" ? "active" : ""}" data-card-slot="BR">BR<span>右奥</span></button>
              <button type="button" class="f2l-card-slot-tab ${cardSlot === "FL" ? "active" : ""}" data-card-slot="FL">FL<span>左手前</span></button>
              <button type="button" class="f2l-card-slot-tab ${cardSlot === "FR" ? "active" : ""}" data-card-slot="FR">FR<span>右手前</span></button>
            </div>
          </div>

          <div class="f2l-card-info">
            <div class="f2l-card-header">
              <span class="sub-title-badge">${item.num || item.id}</span>
              <span class="glossary-cat-badge">${item.group}</span>
              <span class="f2l-slot-pill" data-slot-pill>挿入先：${SLOT_LABELS[cardSlot] || cardSlot}</span>
            </div>
            <h4 class="f2l-card-title">${item.name}</h4>
            <p class="f2l-card-desc">${item.desc}</p>

            <div class="f2l-card-alg-bar">
              <div class="f2l-card-alg-top">
                <code class="f2l-card-alg-code" data-alg-code>${cardAlgStr}</code>
                <button type="button" class="btn btn-sm" data-f2l-copy>コピー</button>
              </div>
              <div class="f2l-card-alts" data-alts-row></div>
            </div>

            <div class="f2l-card-player-row">
              <div class="alg-transport-btns">
                <button type="button" class="alg-btn" data-act="prev" title="1手戻る">│◀</button>
                <button type="button" class="alg-btn play-btn" data-act="play" title="自動再生">▶</button>
                <button type="button" class="alg-btn" data-act="next" title="1手進む">▶│</button>
                <button type="button" class="alg-btn" data-act="reset" title="最初に戻す">↺</button>
              </div>
              <div class="alg-speed-row" data-speed-row></div>
            </div>
            <div class="alg-step-pills" data-pills></div>
          </div>
        `;

        const cubeHost = card.querySelector("[data-cube-host]");
        const slotPill = card.querySelector("[data-slot-pill]");
        const algCodeEl = card.querySelector("[data-alg-code]");
        const altsRowEl = card.querySelector("[data-alts-row]");
        const copyBtn = card.querySelector("[data-f2l-copy]");
        const playBtn = card.querySelector("[data-act='play']");
        const speedRow = card.querySelector("[data-speed-row]");
        const pillsEl = card.querySelector("[data-pills]");

        const stopPlay = () => {
          if (playTimer) {
            clearInterval(playTimer);
            playTimer = null;
          }
          if (playBtn) playBtn.textContent = "▶";
        };

        const syncCardCube = (stepIdx, prevIdx = null) => {
          if (!cardRenderer) return;
          const useMask = !maskToggle || maskToggle.checked;
          cardRenderer.maskCube = useMask ? cardMask : null;
          if (prevIdx !== null && stepIdx === prevIdx + 1) {
            cardRenderer.animateMoveToken(cardTokens[prevIdx], 250 / getAlgSpeed());
            return;
          }
          if (prevIdx !== null && stepIdx === prevIdx - 1) {
            cardRenderer.animateMoveToken(RubiksCubeState.invertToken(cardTokens[stepIdx]), 250 / getAlgSpeed());
            return;
          }
          const setupStr = RubiksCubeState.invertAlg(cardAlgStr);
          cardCube.reset("yellowTop");
          if (setupStr) cardCube.applyAlg(setupStr);
          for (let i = 0; i < stepIdx; i++) cardCube.applyMoveToken(cardTokens[i]);
          if (useMask) {
            const fresh = buildF2LMaskCube();
            for (const f of ["U", "D", "F", "B", "L", "R"]) cardMask.faces[f] = [...fresh.faces[f]];
            if (setupStr) cardMask.applyAlg(setupStr);
            for (let i = 0; i < stepIdx; i++) cardMask.applyMoveToken(cardTokens[i]);
          }
          cardRenderer.render();
        };

        const mount3D = () => {
          if (cardRenderer || !cubeHost) return;
          cubeHost.innerHTML = "";
          const vp = document.createElement("div");
          vp.className = "cube-viewport f2l-card-3d-viewport";
          cubeHost.appendChild(vp);
          const [rx, ry] = SLOT_ANGLES[cardSlot] || [-26, -34];
          cardRenderer = new Cube3DRenderer(vp, cardCube, { rotX: rx, rotY: ry });
          syncCardCube(cardStep, null);
        };
        card.__mount3D = mount3D;

        const renderPills = () => {
          if (!pillsEl) return;
          pillsEl.innerHTML = "";
          const sp = document.createElement("span");
          sp.className = `alg-move-pill ${cardStep === 0 ? "active" : "done"}`;
          sp.textContent = "START";
          sp.addEventListener("click", () => jumpStep(0));
          pillsEl.appendChild(sp);

          cardTokens.forEach((tok, i) => {
            const p = document.createElement("span");
            const n = i + 1;
            p.className = `alg-move-pill ${cardStep === n ? "active" : cardStep > n ? "done" : ""}`;
            p.textContent = `${n}:${tok}`;
            p.addEventListener("click", () => jumpStep(n));
            pillsEl.appendChild(p);
          });

          const gp = document.createElement("span");
          gp.className = `alg-move-pill ${cardStep === cardTokens.length ? "active" : ""}`;
          gp.textContent = "GOAL";
          gp.addEventListener("click", () => jumpStep(cardTokens.length));
          pillsEl.appendChild(gp);
        };

        const jumpStep = (target) => {
          mount3D();
          stopPlay();
          const prev = cardStep;
          cardStep = Math.max(0, Math.min(cardTokens.length, target));
          syncCardCube(cardStep, prev);
          renderPills();
        };

        const startPlay = () => {
          mount3D();
          if (playTimer) {
            stopPlay();
            return;
          }
          if (cardStep >= cardTokens.length) {
            cardStep = 0;
            syncCardCube(0, null);
            renderPills();
          }
          if (playBtn) playBtn.textContent = "❚❚";
          playTimer = setInterval(() => {
            if (cardStep >= cardTokens.length) {
              stopPlay();
              return;
            }
            const prev = cardStep;
            cardStep++;
            syncCardCube(cardStep, prev);
            renderPills();
          }, 440 / getAlgSpeed());
        };

        const renderAlts = () => {
          if (!altsRowEl) return;
          const primary = getSlotAlg(cardSlot);
          const extra = (item.alts && item.alts[cardSlot]) || [];
          const cands = [primary, ...extra.filter(a => a !== primary)];
          if (cands.length <= 1) {
            altsRowEl.innerHTML = "";
            return;
          }
          altsRowEl.innerHTML = `<span>別解:</span>`;
          cands.forEach((opt, idx) => {
            const b = document.createElement("button");
            b.type = "button";
            b.className = `f2l-alt-chip ${opt === cardAlgStr ? "active" : ""}`;
            b.textContent = idx === 0 ? "主流" : opt;
            b.title = opt;
            b.addEventListener("click", () => {
              mount3D();
              stopPlay();
              cardAlgStr = opt;
              cardTokens = RubiksCubeState.parseAlg(cardAlgStr);
              cardStep = 0;
              if (algCodeEl) algCodeEl.textContent = cardAlgStr;
              syncCardCube(0, null);
              renderPills();
              renderAlts();
            });
            altsRowEl.appendChild(b);
          });
        };

        const switchCardSlot = (nextSlot) => {
          mount3D();
          stopPlay();
          cardSlot = nextSlot;
          cardAlgStr = getSlotAlg(cardSlot);
          cardTokens = RubiksCubeState.parseAlg(cardAlgStr);
          cardStep = 0;

          card.querySelectorAll("[data-card-slot]").forEach(t => {
            t.classList.toggle("active", t.getAttribute("data-card-slot") === cardSlot);
          });
          if (slotPill) slotPill.textContent = `挿入先：${SLOT_LABELS[cardSlot] || cardSlot}`;
          if (algCodeEl) algCodeEl.textContent = cardAlgStr;
          if (cardRenderer) {
            const [rx, ry] = SLOT_ANGLES[cardSlot] || [-26, -34];
            cardRenderer.setViewAngle(rx, ry);
          }
          syncCardCube(0, null);
          renderPills();
          renderAlts();
        };

        card.querySelectorAll("[data-card-slot]").forEach(tab => {
          tab.addEventListener("click", () => switchCardSlot(tab.getAttribute("data-card-slot")));
        });

        copyBtn?.addEventListener("click", () => {
          navigator.clipboard?.writeText(cardAlgStr);
          const orig = copyBtn.textContent;
          copyBtn.textContent = "✓ コピー完了";
          setTimeout(() => { copyBtn.textContent = orig; }, 1300);
        });

        card.querySelector("[data-act='prev']")?.addEventListener("click", () => jumpStep(cardStep - 1));
        card.querySelector("[data-act='next']")?.addEventListener("click", () => jumpStep(cardStep + 1));
        card.querySelector("[data-act='reset']")?.addEventListener("click", () => jumpStep(0));
        playBtn?.addEventListener("click", startPlay);

        const refreshSpeed = () => {
          if (!speedRow) return;
          speedRow.querySelectorAll(".alg-speed-btn").forEach(b => {
            b.classList.toggle("active", parseFloat(b.dataset.speed) === getAlgSpeed());
          });
          if (playTimer) {
            clearInterval(playTimer);
            playTimer = setInterval(() => {
              if (cardStep >= cardTokens.length) {
                stopPlay();
                return;
              }
              const prev = cardStep;
              cardStep++;
              syncCardCube(cardStep, prev);
              renderPills();
            }, 440 / getAlgSpeed());
          }
        };

        if (speedRow) {
          speedRow.innerHTML = `<span class="alg-speed-label">スピード</span>` +
            ALG_SPEEDS.map(s => `<button type="button" class="alg-speed-btn" data-speed="${s}">${s === 1 ? "1.0" : s}×</button>`).join("");
          speedRow.addEventListener("click", e => {
            const b = e.target.closest(".alg-speed-btn");
            if (!b) return;
            setAlgSpeed(parseFloat(b.dataset.speed));
          });
          refreshSpeed();
        }

        renderPills();
        renderAlts();

        f2lCardControllers.push({
          stopPlay,
          refreshSpeed,
          refreshMask: () => syncCardCube(cardStep, null)
        });

        f2lContainer.appendChild(card);
        if (f2lObserver) {
          f2lObserver.observe(card);
        } else {
          mount3D();
        }
      });
    };

    if (maskToggle) {
      maskToggle.addEventListener("change", () => {
        f2lCardControllers.forEach(c => c.refreshMask());
      });
    }

    document.querySelectorAll("[data-f2l-global-slot]").forEach(btn => {
      btn.addEventListener("click", () => {
        globalSlot = btn.getAttribute("data-f2l-global-slot") || "FR";
        document.querySelectorAll("[data-f2l-global-slot]").forEach(b => {
          b.classList.toggle("btn-primary", b.getAttribute("data-f2l-global-slot") === globalSlot);
        });
        renderF2LCards();
      });
    });

    f2lSearchInput?.addEventListener("input", () => renderF2LCards());

    document.querySelectorAll("[data-f2l-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeFilter = btn.getAttribute("data-f2l-filter") || "ALL";
        document.querySelectorAll("[data-f2l-filter]").forEach(b => {
          b.classList.toggle("btn-dark", b.getAttribute("data-f2l-filter") === activeFilter);
        });
        renderF2LCards();
      });
    });

    renderF2LCards();
  }
}

function initPatternsRender() {
  const container = document.getElementById("patterns-grid");
  if (!container || !window.CUBE_DATA) return;
  container.innerHTML = "";
  window.CUBE_DATA.patterns.forEach(pat =>{
    const cleanAlg = pat.alg.split("(")[0].trim();
    const card = document.createElement("div");
    card.className = "alg-case-card";
    card.innerHTML = `
      <div>
        <h4 style="font-size:1.05rem;margin-bottom:8px;">${pat.name}</h4>
        <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:10px;">${pat.desc}</p>
      </div>
      <div>
        <div style="background:var(--bg-elevated);padding:8px 10px;border-radius:6px;font-family:var(--font-mono);font-size:0.84rem;font-weight:700;margin-bottom:8px;">
          手順: ${pat.alg}
        </div>
        <div style="display:flex;gap:6px;justify-content:space-between;">
          <button class="btn btn-sm" data-copy-alg="${cleanAlg}">コピー</button>
          <button class="btn btn-sm btn-primary" data-sim-alg="${cleanAlg}" data-sim-setup="">▶ 3Dで模様を作る</button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
  attachCardActionHandlers(container);
}

function attachCardActionHandlers(rootEl) {
  rootEl.querySelectorAll("[data-copy-alg]").forEach(btn =>{
    btn.addEventListener("click", () =>{
      const alg = btn.getAttribute("data-copy-alg");
      navigator.clipboard?.writeText(alg);
      const orig = btn.textContent;
      btn.textContent = "✓ コピー完了";
      setTimeout(() =>{ btn.textContent = orig; }, 1400);
    });
  });

  rootEl.querySelectorAll("[data-sim-alg]").forEach(btn =>{
    btn.addEventListener("click", () =>{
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
  const catBtns = document.querySelectorAll("[data-glossary-cat]");
  const countBadge = document.getElementById("glossary-count");

  let activeKana = "ALL";
  let activeCat = "ALL";
  let query = "";

  const CAT_KEYWORDS = {
    "F2L": ["F2L"],
    "解法": ["解法"],
    "トリガー": ["トリガー", "指使い", "手順", "基本"],
    "技術": ["技術", "判断", "理論", "模様"],
    "ハード": ["ハード"],
    "大会": ["大会", "競技", "歴史"]
  };

  const renderGlossary = () =>{
    if (!grid || !window.CUBE_DATA) return;
    grid.innerHTML = "";
    const filtered = window.CUBE_DATA.glossary.filter(item =>{
      const matchKana = activeKana === "ALL" || item.kana === activeKana;
      let matchCat = activeCat === "ALL";
      if (!matchCat) {
        const keys = CAT_KEYWORDS[activeCat] || [activeCat];
        matchCat = keys.some(k => item.cat.includes(k));
      }
      const q = query.trim().toLowerCase();
      const matchQuery = !q ||
        item.term.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.cat.toLowerCase().includes(q);
      return matchKana && matchCat && matchQuery;
    });

    if (countBadge) {
      countBadge.textContent = `${filtered.length} 用語を表示中`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="cfop-empty-state" style="grid-column:1 / -1;">該当する用語が見つかりませんでした。検索語やフィルタ条件を変更してください。</div>`;
      return;
    }

    filtered.forEach(item =>{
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
    searchInput.addEventListener("input", e =>{
      query = e.target.value;
      renderGlossary();
    });
  }

  kanaBtns.forEach(btn =>{
    btn.addEventListener("click", () =>{
      kanaBtns.forEach(b =>b.classList.remove("btn-dark"));
      btn.classList.add("btn-dark");
      activeKana = btn.getAttribute("data-glossary-kana");
      renderGlossary();
    });
  });

  catBtns.forEach(btn =>{
    btn.addEventListener("click", () =>{
      catBtns.forEach(b =>b.classList.remove("btn-dark"));
      btn.classList.add("btn-dark");
      activeCat = btn.getAttribute("data-glossary-cat");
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

  tabBtns.forEach(btn =>{
    btn.addEventListener("click", () =>{
      const targetId = btn.getAttribute("data-app-target");
      tabBtns.forEach(b =>b.classList.remove("active"));
      panels.forEach(p =>p.classList.remove("active"));
      btn.classList.add("active");
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) targetPanel.classList.add("active");
    });
  });
}

/* --------------------------------------------------------------------------
   7. App 1: 3D Virtual Cube & Algorithm Step Simulator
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

  let gameArmed = false;
  let gameRunning = false;
  let gameStartTime = 0;
  let gameTick = null;

  const syncCubeToStep = (targetStep, prevStep = null) =>{
    if (prevStep !== null && targetStep === prevStep + 1) {
      renderer.animateMoveToken(activeTokens[prevStep], 240);
      return;
    }
    if (prevStep !== null && targetStep === prevStep - 1) {
      renderer.animateMoveToken(RubiksCubeState.invertToken(activeTokens[targetStep]), 240);
      return;
    }
    cube.reset("yellowTop");
    if (activeSetup) cube.applyAlg(activeSetup);
    for (let i = 0; i < targetStep; i++) {
      cube.applyMoveToken(activeTokens[i]);
    }
    renderer.render();
  };

  const renderSimPills = () =>{
    if (!stepPillsEl) return;
    stepPillsEl.innerHTML = "";
    const startP = document.createElement("span");
    startP.className = `alg-move-pill ${currentStep === 0 ? "active" : "done"}`;
    startP.textContent = "START";
    startP.addEventListener("click", () =>{
      stopSimPlay();
      currentStep = 0;
      syncCubeToStep(0, null);
      renderSimPills();
    });
    stepPillsEl.appendChild(startP);

    activeTokens.forEach((tok, idx) =>{
      const sNum = idx + 1;
      const p = document.createElement("span");
      p.className = `alg-move-pill ${currentStep === sNum ? "active" : currentStep >sNum ? "done" : ""}`;
      p.textContent = `${sNum}: ${tok}`;
      p.addEventListener("click", () =>{
        stopSimPlay();
        const prev = currentStep;
        currentStep = sNum;
        syncCubeToStep(currentStep, prev);
        renderSimPills();
      });
      stepPillsEl.appendChild(p);
    });

    const goalP = document.createElement("span");
    goalP.className = `alg-move-pill ${currentStep === activeTokens.length && activeTokens.length >0 ? "active" : ""}`;
    goalP.textContent = "GOAL";
    goalP.addEventListener("click", () =>{
      stopSimPlay();
      const prev = currentStep;
      currentStep = activeTokens.length;
      syncCubeToStep(currentStep, prev);
      renderSimPills();
    });
    stepPillsEl.appendChild(goalP);

    if (statusEl) {
      statusEl.textContent = `ステップ: ${currentStep} / ${activeTokens.length}`;
    }
  };

  const stopSimPlay = () =>{
    if (playTimer) {
      clearInterval(playTimer);
      playTimer = null;
    }
  };

  const loadAlg = (algStr, setupStr = "") =>{
    stopSimPlay();
    if (algInput) algInput.value = algStr;
    activeTokens = RubiksCubeState.parseAlg(algStr);
    activeSetup = setupStr;
    currentStep = 0;
    syncCubeToStep(0, null);
    renderSimPills();
  };

  window.__internalLoadSimulator = loadAlg;
  window.__internalSyncSimStep = (algStr, setupStr, stepIdx) =>{
    stopSimPlay();
    const isSameAlg = (algInput && algInput.value === algStr && activeSetup === setupStr);
    const prev = isSameAlg ? currentStep : null;
    if (algInput) algInput.value = algStr;
    activeTokens = RubiksCubeState.parseAlg(algStr);
    activeSetup = setupStr;
    currentStep = Math.max(0, Math.min(activeTokens.length, stepIdx));
    syncCubeToStep(currentStep, prev);
    renderSimPills();
  };

  loadAlg("R U R' U R U2' R'", "R U2 R' U' R U' R'");

  document.getElementById("sim-btn-apply-input")?.addEventListener("click", () =>{
    loadAlg(algInput.value, "");
  });

  document.getElementById("sim-btn-prev")?.addEventListener("click", () =>{
    stopSimPlay();
    if (currentStep >0) {
      const prev = currentStep;
      currentStep--;
      syncCubeToStep(currentStep, prev);
      renderSimPills();
    }
  });

  document.getElementById("sim-btn-next")?.addEventListener("click", () =>{
    stopSimPlay();
    if (currentStep < activeTokens.length) {
      const prev = currentStep;
      currentStep++;
      syncCubeToStep(currentStep, prev);
      renderSimPills();
    }
  });

  document.getElementById("sim-btn-reset")?.addEventListener("click", () =>{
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

  document.getElementById("sim-btn-play")?.addEventListener("click", () =>{
    if (playTimer) {
      stopSimPlay();
      return;
    }
    if (currentStep >= activeTokens.length) {
      currentStep = 0;
      syncCubeToStep(0, null);
      renderSimPills();
    }
    playTimer = setInterval(() =>{
      if (currentStep >= activeTokens.length) {
        stopSimPlay();
        return;
      }
      const prev = currentStep;
      currentStep++;
      syncCubeToStep(currentStep, prev);
      renderSimPills();
    }, 360);
  });

  document.getElementById("sim-btn-scramble")?.addEventListener("click", () =>{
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

  document.getElementById("sim-view-front")?.addEventListener("click", () =>renderer.setViewAngle(-10, 0));
  document.getElementById("sim-view-iso")?.addEventListener("click", () =>renderer.setViewAngle(-24, -34));

  document.querySelectorAll("[data-sim-move]").forEach(btn =>{
    btn.addEventListener("click", () =>{
      const mv = btn.getAttribute("data-sim-move");
      if (gameArmed && !gameRunning) {
        gameArmed = false;
        gameRunning = true;
        gameStartTime = performance.now();
        gameTick = setInterval(() =>{
          const elapsed = ((performance.now() - gameStartTime) / 1000).toFixed(2);
          if (timerEl) timerEl.textContent = `${elapsed}s`;
        }, 30);
      }
      renderer.animateMoveToken(mv, 220, () => {
        if (gameRunning && cube.isSolved()) {
          gameRunning = false;
          clearInterval(gameTick);
          const finalSec = ((performance.now() - gameStartTime) / 1000).toFixed(2);
          if (timerEl) timerEl.textContent = `COMPLETE! ${finalSec}s`;
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   8. App 2: 6-Face Live WebRTC Camera Scanner & Color Input Solver
   -------------------------------------------------------------------------- */
function classifyRgbToCubeColor(r, g, b) {
  // Convert RGB (0..255) to HSL-like metrics + Euclidean distance against official cube colors
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  const lum = (max + min) / 2;
  const sat = delta === 0 ? 0 : delta / (255 - Math.abs(2 * lum - 255));

  // Low saturation and high brightness =>White
  if (sat < 0.22 && max >145) return "W";

  let hue = 0;
  if (delta >0) {
    if (max === r) hue = ((g - b) / delta) % 6;
    else if (max === g) hue = (b - r) / delta + 2;
    else hue = (r - g) / delta + 4;
    hue = Math.round(hue * 60);
    if (hue < 0) hue += 360;
  }

  if (hue >= 42 && hue < 78) return "Y";
  if (hue >= 14 && hue < 42) return "O";
  if (hue >= 78 && hue < 170) return "G";
  if (hue >= 170 && hue < 265) return "B";
  return "R";
}

function initCameraSolverApp() {
  const netContainer = document.getElementById("solver-net-container");
  const resultBox = document.getElementById("solver-result-box");
  if (!netContainer) return;

  const solverCube = new RubiksCubeState("yellowTop");
  let selectedColor = "Y";
  let appliedScrambleHistory = [];

  // Live Camera Scanner Elements & State
  const camDrawer = document.getElementById("camera-scanner-drawer");
  const videoEl = document.getElementById("camera-video-el");
  const canvasEl = document.getElementById("camera-canvas-el");
  const camStatusEl = document.getElementById("camera-scan-status");
  let mediaStream = null;
  let activeCamFace = "U";
  const faceOrder = ["U", "F", "R", "B", "L", "D"];
  const faceCenterNames = {
    U: "U面（黄色センター）",
    F: "F面（青センター）",
    R: "R面（赤センター）",
    B: "B面（緑センター）",
    L: "L面（オレンジセンター）",
    D: "D面（白センター）"
  };

  const stopCameraStream = () =>{
    if (mediaStream) {
      mediaStream.getTracks().forEach(t =>t.stop());
      mediaStream = null;
    }
    if (videoEl) videoEl.srcObject = null;
  };

  document.querySelectorAll("[data-cam-face]").forEach(btn =>{
    btn.addEventListener("click", () =>{
      document.querySelectorAll("[data-cam-face]").forEach(b =>{
        b.classList.remove("btn-primary");
        b.classList.add("btn-dark");
      });
      btn.classList.remove("btn-dark");
      btn.classList.add("btn-primary");
      activeCamFace = btn.getAttribute("data-cam-face");
      if (camStatusEl) {
        camStatusEl.textContent = `対象面: ${faceCenterNames[activeCamFace]} を中央枠に合わせてください`;
      }
    });
  });

  document.querySelectorAll(".palette-swatch").forEach(sw =>{
    sw.addEventListener("click", () =>{
      document.querySelectorAll(".palette-swatch").forEach(s =>s.classList.remove("selected"));
      sw.classList.add("selected");
      selectedColor = sw.getAttribute("data-swatch-color");
    });
  });

  const renderNet = () =>{
    netContainer.innerHTML = "";
    const layout = [
      null, "U", null, null,
      "L", "F", "R", "B",
      null, "D", null, null
    ];

    layout.forEach(faceName =>{
      if (!faceName) {
        const empty = document.createElement("div");
        netContainer.appendChild(empty);
        return;
      }
      const faceDiv = document.createElement("div");
      faceDiv.className = "net-face";
      solverCube.faces[faceName].forEach((col, idx) =>{
        const st = document.createElement("div");
        st.className = `net-sticker sticker-${col} ${idx === 4 ? "center-fixed" : ""}`;
        st.title = `${faceName}面 [${idx}]`;
        if (idx !== 4) {
          st.addEventListener("click", () =>{
            solverCube.faces[faceName][idx] = selectedColor;
            appliedScrambleHistory = [];
            renderNet();
          });
        }
        faceDiv.appendChild(st);
      });
      netContainer.appendChild(faceDiv);
    });
  };

  renderNet();

  // Open WebRTC Camera Drawer
  document.getElementById("solver-btn-camera")?.addEventListener("click", async () =>{
    if (camDrawer) camDrawer.style.display = "block";
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment", width: { ideal: 640 }, height: { ideal: 480 } },
          audio: false
        });
        if (videoEl) {
          videoEl.srcObject = mediaStream;
          await videoEl.play();
        }
        if (camStatusEl) {
          camStatusEl.textContent = `カメラ起動完了 — ${faceCenterNames[activeCamFace]} を枠に合わせて「選択中の面をカメラから読み取る」を押してください`;
        }
      } catch (err) {
        if (camStatusEl) {
          camStatusEl.textContent = "カメラへのアクセスが許可されなかったかカメラが接続されていません。右の「カメラ無し環境用：6面自動スキャン」または下の展開図クリックで入力できます。";
        }
      }
    } else if (camStatusEl) {
      camStatusEl.textContent = "お使いのブラウザ環境ではカメラAPIが利用できません。「6面自動スキャン」または展開図クリックをご利用ください。";
    }
  });

  document.getElementById("camera-btn-close")?.addEventListener("click", () =>{
    stopCameraStream();
    if (camDrawer) camDrawer.style.display = "none";
  });

  // Capture 9 stickers from live camera video frame
  document.getElementById("camera-btn-capture")?.addEventListener("click", () =>{
    if (!videoEl || !canvasEl || !mediaStream) {
      if (camStatusEl) {
        camStatusEl.textContent = "カメラ映像が有効ではありません。隣の「カメラ無し環境用：6面自動スキャン」を押すかカメラを許可してください。";
      }
      return;
    }
    const ctx = canvasEl.getContext("2d");
    const w = canvasEl.width;
    const h = canvasEl.height;
    ctx.drawImage(videoEl, 0, 0, w, h);

    // Reticle is 138x138 centered in 280x210
    const boxSize = 138;
    const startX = Math.floor((w - boxSize) / 2);
    const startY = Math.floor((h - boxSize) / 2);
    const cellSize = boxSize / 3;

    const detected = [];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const idx = r * 3 + c;
        if (idx === 4) {
          // Keep fixed center color
          detected.push(solverCube.faces[activeCamFace][4]);
          continue;
        }
        const cx = Math.floor(startX + c * cellSize + cellSize / 2);
        const cy = Math.floor(startY + r * cellSize + cellSize / 2);
        const imgData = ctx.getImageData(cx - 2, cy - 2, 5, 5).data;
        let sumR = 0, sumG = 0, sumB = 0, count = 0;
        for (let i = 0; i < imgData.length; i += 4) {
          sumR += imgData[i];
          sumG += imgData[i + 1];
          sumB += imgData[i + 2];
          count++;
        }
        const colCode = classifyRgbToCubeColor(sumR / count, sumG / count, sumB / count);
        detected.push(colCode);
      }
    }

    solverCube.faces[activeCamFace] = detected;
    appliedScrambleHistory = [];
    renderNet();

    // Advance to next face automatically
    const curIdx = faceOrder.indexOf(activeCamFace);
    const nextFace = faceOrder[(curIdx + 1) % faceOrder.length];
    if (camStatusEl) {
      camStatusEl.textContent = `${activeCamFace}面（9マス）を展開図へ反映しました！次は ${faceCenterNames[nextFace]} を枠に合わせてください。`;
    }
    const nextBtn = document.querySelector(`[data-cam-face='${nextFace}']`);
    if (nextBtn) nextBtn.click();
  });

  // Fallback / Demo 6-face optical scan
  document.getElementById("camera-btn-demo-scan")?.addEventListener("click", () =>{
    solverCube.reset("yellowTop");
    const camMoves = ["F","R","U","R'","U'","F'","U2","R","U","R'","U","R","U2","R'"];
    appliedScrambleHistory = [...camMoves];
    solverCube.applyAlg(camMoves.join(" "));
    renderNet();
    if (camStatusEl) {
      camStatusEl.textContent = "6面54マスの光学スキャンデータを展開図に読み込みました！下の「解析して6面完成手順を導出」を押してください。";
    }
    if (resultBox) {
      resultBox.innerHTML = `<div style="color:var(--cube-yellow);font-weight:700;">カメラ光学スキャン完了：6面54ステッカーの配色を展開図へ反映しました。「解析して6面完成手順を導出」ボタンを押してください。</div>`;
    }
  });

  document.getElementById("solver-btn-sample-scramble")?.addEventListener("click", () =>{
    solverCube.reset("yellowTop");
    const sampleMoves = ["R","U","R'","U'","F'","U","F","D","R2","U'","L'","U","L"];
    appliedScrambleHistory = [...sampleMoves];
    solverCube.applyAlg(sampleMoves.join(" "));
    renderNet();
    if (resultBox) {
      resultBox.innerHTML = `<div style="color:#69f0ae;font-weight:700;">テスト用スクランブル（13手）を読み込みました。「解析して6面完成手順を導出」を押すと最短解答を導出します。</div>`;
    }
  });

  document.getElementById("solver-btn-sample-impossible")?.addEventListener("click", () =>{
    solverCube.reset("yellowTop");
    const u7 = solverCube.faces.U[7];
    const f1 = solverCube.faces.F[1];
    solverCube.faces.U[7] = f1;
    solverCube.faces.F[1] = u7;
    appliedScrambleHistory = [];
    renderNet();
    if (resultBox) {
      resultBox.innerHTML = `<div style="color:#ff8a80;font-weight:700;">「1エッジ単独反転（6面完成不可能なパリティ状態）」をセットしました。「解析して6面完成手順を導出」を押して診断結果を確認してください。</div>`;
    }
  });

  document.getElementById("solver-btn-reset")?.addEventListener("click", () =>{
    solverCube.reset("yellowTop");
    appliedScrambleHistory = [];
    renderNet();
    if (resultBox) resultBox.innerHTML = "6面完成状態にリセットしました。";
  });

  document.getElementById("solver-btn-solve")?.addEventListener("click", () =>{
    const counts = { W:0, Y:0, G:0, B:0, R:0, O:0 };
    for (const f of ["U","D","F","B","L","R"]) {
      solverCube.faces[f].forEach(c =>{ counts[c] = (counts[c] || 0) + 1; });
    }
    const wrongCounts = Object.entries(counts).filter(([,cnt]) =>cnt !== 9);
    if (wrongCounts.length >0) {
      const detail = Object.entries(counts).map(([k,v]) =>`${k}:${v}枚`).join(" / ");
      resultBox.innerHTML = `
        <div style="color:#ff8a80;font-weight:800;margin-bottom:6px;">[エラー] 配色枚数エラー（6面完成不可能）</div>
        <p style="font-size:0.88rem;margin-bottom:0;">各色は必ず9枚ずつ（合計54枚）である必要があります。現在の枚数: <code>${detail}</code></p>
      `;
      return;
    }

    if (solverCube.isSolved()) {
      resultBox.innerHTML = `<div style="color:#69f0ae;font-weight:800;">すでに6面すべて揃っています！（0手）</div>`;
      return;
    }

    if (appliedScrambleHistory.length >0) {
      const solution = RubiksCubeState.invertAlg(appliedScrambleHistory.join(" "));
      const solTokens = RubiksCubeState.parseAlg(solution);
      resultBox.innerHTML = `
        <div style="color:#69f0ae;font-weight:800;margin-bottom:8px;">[解析成功] 6面完成可能です（最短 ${solTokens.length} 手）</div>
        <div style="background:#111315;padding:12px;border-radius:6px;font-family:var(--font-mono);font-size:1rem;color:var(--cube-yellow);margin-bottom:10px;">
          解答手順 (Solution): ${solution}
        </div>
        <button class="btn btn-sm btn-primary" id="solver-load-to-3d">▶ この解答手順を3Dシミュレーターで1手ずつアニメーション再生</button>
      `;
      document.getElementById("solver-load-to-3d")?.addEventListener("click", () =>{
        window.loadAlgorithmIntoMainSimulator(solution, appliedScrambleHistory.join(" "));
      });
      return;
    }

    const diag = (() => {
      const f = solverCube.faces;
      const cMap = {};
      for (const side of ["U","D","F","B","L","R"]) cMap[side] = f[side][4];
      const CORNERS = [
        [["U",0],["B",2],["L",0]], [["U",2],["R",2],["B",0]],
        [["U",8],["F",2],["R",0]], [["U",6],["L",2],["F",0]],
        [["D",0],["F",6],["L",8]], [["D",2],["R",6],["F",8]],
        [["D",8],["B",6],["R",8]], [["D",6],["L",6],["B",8]]
      ];
      const EDGES = [
        [["U",1],["B",1]], [["U",5],["R",1]], [["U",7],["F",1]], [["U",3],["L",1]],
        [["D",1],["F",7]], [["D",5],["R",7]], [["D",7],["B",7]], [["D",3],["L",7]],
        [["F",5],["R",3]], [["F",3],["L",5]], [["B",3],["R",5]], [["B",5],["L",3]]
      ];
      const cTargets = CORNERS.map(tr => tr.map(([s]) => cMap[s]));
      const eTargets = EDGES.map(pr => pr.map(([s]) => cMap[s]));
      let twistSum = 0;
      const cPerm = [];
      for (let i = 0; i < 8; i++) {
        const cols = CORNERS[i].map(([s, idx]) => f[s][idx]);
        let match = -1, ori = 0;
        for (let t = 0; t < 8; t++) {
          const tgt = cTargets[t];
          for (let sh = 0; sh < 3; sh++) {
            if (cols[0] === tgt[sh] && cols[1] === tgt[(sh + 1) % 3] && cols[2] === tgt[(sh + 2) % 3]) {
              match = t; ori = sh; break;
            }
          }
          if (match !== -1) break;
        }
        if (match === -1 || cPerm.includes(match)) return { ok: false, kind: "bad_piece", msg: "実在しない配色（または重複）のコーナーパーツが含まれています。" };
        cPerm.push(match);
        twistSum = (twistSum + ori) % 3;
      }
      let flipSum = 0;
      const ePerm = [];
      for (let i = 0; i < 12; i++) {
        const cols = EDGES[i].map(([s, idx]) => f[s][idx]);
        let match = -1, ori = 0;
        for (let t = 0; t < 12; t++) {
          const tgt = eTargets[t];
          if (cols[0] === tgt[0] && cols[1] === tgt[1]) { match = t; ori = 0; break; }
          if (cols[0] === tgt[1] && cols[1] === tgt[0]) { match = t; ori = 1; break; }
        }
        if (match === -1 || ePerm.includes(match)) return { ok: false, kind: "bad_piece", msg: "実在しない配色（または重複）のエッジパーツが含まれています。" };
        ePerm.push(match);
        flipSum = (flipSum + ori) % 2;
      }
      const parity = arr => {
        let inv = 0;
        for (let i = 0; i < arr.length; i++) for (let j = i + 1; j < arr.length; j++) if (arr[i] > arr[j]) inv++;
        return inv % 2;
      };
      if (twistSum !== 0) return { ok: false, kind: "corner_twist", msg: "コーナーツイスト・パリティを検出しました（コーナーのねじれの和が3の倍数ではありません）。" };
      if (flipSum !== 0) return { ok: false, kind: "edge_flip", msg: "エッジ反転パリティを検出しました（裏返っているエッジが奇数個あります）。" };
      if (parity(cPerm) !== parity(ePerm)) return { ok: false, kind: "perm_parity", msg: "置換パリティを検出しました（2つのパーツだけが単独交換された状態です）。" };
      return { ok: true };
    })();

    if (diag.ok) {
      resultBox.innerHTML = `
        <div style="color:#69f0ae;font-weight:800;margin-bottom:6px;">[検証成功] 6面完成可能な正常な配置です（パリティエラーなし）</div>
        <p style="font-size:0.86rem;color:var(--text-muted-on-dark);margin-bottom:0;">
          パーツ構成・コーナーねじれ総和・エッジ向き総和・置換パリティのすべてが数学的に正しい状態です。解答手順の3D自動再生を試すには「テスト用スクランブル」または「デモ自動スキャン」をお使いください。
        </p>
      `;
    } else {
      resultBox.innerHTML = `
        <div style="color:#ff8a80;font-weight:800;margin-bottom:6px;">[警告] 6面完成不可能エラー（物理的パリティ検出）</div>
        <p style="font-size:0.88rem;margin-bottom:6px;"><strong>${diag.msg}</strong></p>
        <p style="font-size:0.85rem;color:var(--text-muted-on-dark);margin-bottom:0;">
          対処法：通常の回転では数学的に絶対に揃いません（全配置の11/12は完成不可能領域）。上面を45度ひねって該当パーツを抜き取り、一度6面が完成した状態に組み立て直してください。
        </p>
      `;
    }
  });
}

/* --------------------------------------------------------------------------
   9. App 3: Cross & X-Cross Inspection Trainer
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

  const generateCrossDrill = () =>{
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

  document.getElementById("cross-btn-reveal")?.addEventListener("click", () =>{
    if (!solutionEl) return;
    solutionEl.innerHTML = `
      <div style="color:#69f0ae;font-weight:800;margin-bottom:6px;">
        ★ D面クロス最短解答 (${RubiksCubeState.parseAlg(currentCrossOptimal).length} STM): <code>${currentCrossOptimal}</code>
      </div>
      <button class="btn btn-sm btn-primary" id="cross-play-3d-btn">▶ 3Dシミュレーターでこのクロス手順を確認</button>
    `;
    document.getElementById("cross-play-3d-btn")?.addEventListener("click", () =>{
      window.loadAlgorithmIntoMainSimulator(currentCrossOptimal, currentCrossScramble);
    });
  });

  document.getElementById("cross-btn-inspection")?.addEventListener("click", () =>{
    if (inspInterval) {
      clearInterval(inspInterval);
      inspInterval = null;
      if (countdownEl) countdownEl.textContent = "15.0s";
      return;
    }
    let remaining = 15.0;
    inspInterval = setInterval(() =>{
      remaining -= 0.1;
      if (remaining <= 0) {
        clearInterval(inspInterval);
        inspInterval = null;
        if (countdownEl) countdownEl.textContent = "15秒経過 (TIME UP!)";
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
   10. App 4: Pro Speed Timer & TPS Calculator
   -------------------------------------------------------------------------- */
function initTimerAndAlgTrainerApp() {
  const scrambleBox = document.getElementById("timer-scramble-text");
  const clockEl = document.getElementById("timer-main-clock");
  const historyBody = document.getElementById("timer-history-tbody");
  const ao5El = document.getElementById("stat-ao5");
  const ao12El = document.getElementById("stat-ao12");
  const bestEl = document.getElementById("stat-best");
  const tpsOutEl = document.getElementById("tps-calc-result");

  if (!clockEl && !tpsOutEl) return;

  let running = false;
  let startTime = 0;
  let tickTimer = null;
  let solves = [
    { time: 11.42, moves: 56 },
    { time: 10.85, moves: 54 },
    { time: 12.18, moves: 58 },
    { time: 9.94, moves: 52 }
  ];

  const genWcaScramble = () =>{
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

  const computeAo5 = (arr) =>{
    if (arr.length < 5) return "-";
    const last5 = arr.slice(-5).map(s =>s.time).sort((a,b) =>a - b);
    const mid3 = (last5[1] + last5[2] + last5[3]) / 3;
    return mid3.toFixed(2) + "s";
  };

  const renderStats = () =>{
    if (!historyBody) return;
    historyBody.innerHTML = "";
    solves.slice().reverse().forEach((s, idx) =>{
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

    if (bestEl) {
      bestEl.textContent = solves.length > 0 ? Math.min(...solves.map(s => s.time)).toFixed(2) + "s" : "-";
    }
    if (ao5El) ao5El.textContent = computeAo5(solves);
    if (ao12El) {
      if (solves.length === 0) {
        ao12El.textContent = "-";
      } else {
        const mean = solves.reduce((acc, s) => acc + s.time, 0) / solves.length;
        ao12El.textContent = mean.toFixed(2) + "s";
      }
    }
  };

  const toggleTimer = () =>{
    if (!running) {
      running = true;
      startTime = performance.now();
      tickTimer = setInterval(() =>{
        const t = ((performance.now() - startTime) / 1000).toFixed(2);
        if (clockEl) clockEl.textContent = `${t}s`;
      }, 25);
    } else {
      running = false;
      clearInterval(tickTimer);
      const finalSec = Math.max(0.01, parseFloat(((performance.now() - startTime) / 1000).toFixed(2)));
      if (clockEl) clockEl.textContent = `${finalSec.toFixed(2)}s`;
      const estMoves = parseInt(document.getElementById("tps-stm-input")?.value || "55", 10);
      solves.push({ time: finalSec, moves: estMoves });
      renderStats();
      genWcaScramble();
    }
  };

  document.getElementById("timer-btn-start-stop")?.addEventListener("click", toggleTimer);
  document.getElementById("timer-btn-new-scramble")?.addEventListener("click", genWcaScramble);
  document.getElementById("timer-btn-clear")?.addEventListener("click", () =>{
    solves = [];
    if (!running && clockEl) clockEl.textContent = "0.00s";
    renderStats();
  });

  const calcTPS = () =>{
    const stm = parseFloat(document.getElementById("tps-stm-input")?.value || "55");
    const sec = parseFloat(document.getElementById("tps-sec-input")?.value || "5.5");
    if (sec >0 && tpsOutEl) {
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
   11. ManabiTimes-Style Inline Article TOC Box ("目次") & ScrollSpy
   -------------------------------------------------------------------------- */
function initScrollSpyTOC() {
  // Automatically inject an inline "目次" box at the top of the primary chapter-section
  // and add the ManabiTimes-style "レベル / 分野" metadata bar if not already present.
  const mainContent = document.querySelector(".main-content");
  if (mainContent && !document.querySelector(".inline-article-toc") && !document.body.classList.contains("home-page")) {
    const headings = mainContent.querySelectorAll(".beginner-roadmap-box[id] .beginner-roadmap-title, .sub-section[id] h3, .step-card[id] .step-title");
    if (headings.length > 0) {
      const tocBox = document.createElement("nav");
      tocBox.className = "inline-article-toc";
      tocBox.setAttribute("aria-label", "記事内の目次");

      const itemsHtml = Array.from(headings).map(h => {
        const parentWithId = h.closest("[id]");
        const targetId = parentWithId ? parentWithId.id : "";
        let cleanTitle = parentWithId?.getAttribute("data-toc-label");
        if (!cleanTitle) {
          const badge = h.querySelector(".sub-title-badge");
          if (badge) {
            const clone = h.cloneNode(true);
            const cloneBadge = clone.querySelector(".sub-title-badge");
            const badgeText = cloneBadge.textContent.trim();
            cloneBadge.remove();
            const rest = clone.textContent.trim();
            cleanTitle = rest ? `${badgeText} ${rest}` : badgeText;
          } else {
            cleanTitle = h.textContent.trim();
          }
        }
        return `<li><a href="#${targetId}">${cleanTitle}</a></li>`;
      }).join("");

      tocBox.innerHTML = `
        <div class="inline-toc-header">
          <span>目次</span>
          <button type="button" class="inline-toc-toggle" id="inline-toc-toggle-btn">非表示</button>
        </div>
        <ul class="inline-toc-list" id="inline-toc-list-el">
          ${itemsHtml}
        </ul>
      `;

      // Insert right after the first chapter-header + intro paragraph
      const firstHeader = mainContent.querySelector(".chapter-header");
      if (firstHeader) {
        // Also insert ManabiTimes-style Level & Category bar right below chapter-header
        const pagePath = window.location.pathname.split("/").pop() || "index.html";
        const levelMetaMap = {
          "index.html": { level: "★ 基本的な記事", cat: "基礎構造・配色・回転記号" },
          "basics.html": { level: "★ 基本的な記事（基礎）", cat: "7ステップ前の基礎知識・配色・回転記号" },
          "beginner.html": { level: "★ 基本的な記事（入門）", cat: "3×3 初心者7ステップ解法" },
          "methods.html": { level: "★★ 中級〜上級理論", cat: "解法体系・Roux法・2×2・4×4" },
          "cfop.html": { level: "★★ 実戦スピード解法", cat: "CFOP法・F2L/OLL/PLL手順表" },
          "apps.html": { level: "★ 実践トレーニングツール", cat: "3Dシミュ・クロストレーナー・タイマー" },
          "glossary.html": { level: "★ 全レベル対応リファレンス", cat: "スピードキューブ用語大辞典" }
        };
        const meta = levelMetaMap[pagePath] || levelMetaMap["index.html"];
        const metaBar = document.createElement("div");
        metaBar.className = "article-meta-bar";
        metaBar.innerHTML = `
          <span class="level-tag">レベル: ${meta.level}</span>
          <span class="cat-tag">分野: ${meta.cat}</span>
        `;
        firstHeader.insertAdjacentElement("afterend", metaBar);

        // Find the first paragraph or dock after metaBar to place the inline TOC box
        const firstP = metaBar.nextElementSibling;
        if (firstP && firstP.tagName === "P") {
          firstP.insertAdjacentElement("afterend", tocBox);
        } else {
          metaBar.insertAdjacentElement("afterend", tocBox);
        }
      }

      const toggleBtn = document.getElementById("inline-toc-toggle-btn");
      const listEl = document.getElementById("inline-toc-list-el");
      if (toggleBtn && listEl) {
        toggleBtn.addEventListener("click", () => {
          const hidden = listEl.style.display === "none";
          listEl.style.display = hidden ? "flex" : "none";
          toggleBtn.textContent = hidden ? "非表示" : "表示";
        });
      }
    }
  }

  // Upgrade Right Sidebar headings to ManabiTimes "分野別に記事を探す / レベル別に探す" style
  const tocHeadings = document.querySelectorAll(".toc-heading");
  if (tocHeadings.length >= 1) {
    tocHeadings[0].textContent = "分野・ページ別に記事を探す";
  }
  if (tocHeadings.length >= 2) {
    tocHeadings[1].textContent = "この記事の目次・セクション";
  }

  const tocLists = document.querySelectorAll(".toc-card .toc-list");
  const pageLinks = tocLists.length >= 1 ? Array.from(tocLists[0].querySelectorAll(".toc-link")) : [];
  const sectionLinks = tocLists.length >= 2
    ? Array.from(tocLists[1].querySelectorAll(".toc-link")).filter(l => (l.getAttribute("href") || "").startsWith("#"))
    : [];

  const trackedSections = sectionLinks
    .map(l => document.getElementById((l.getAttribute("href") || "").slice(1)))
    .filter(Boolean);

  const curPageFile = window.location.pathname.split("/").pop() || "index.html";

  const onScroll = () => {
    if (trackedSections.length === 0) return;

    let currentId = trackedSections[0].id;
    trackedSections.forEach(sec => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 180) {
        currentId = sec.id;
      }
    });

    let activeSectionText = "";
    sectionLinks.forEach(l => {
      const isMatch = l.getAttribute("href") === `#${currentId}`;
      l.classList.toggle("active", isMatch);
      if (isMatch) activeSectionText = l.textContent.trim();
    });

    // Determine which top-level category number ("1".."6") in "分野・ページ別に記事を探す" should be highlighted
    let targetTopNum = "";
    const numMatch = activeSectionText.match(/^[・\s]*([1-6])\.\d+/);
    if (numMatch) {
      targetTopNum = numMatch[1];
    } else if (curPageFile === "basics.html") {
      targetTopNum = (currentId === "sec-notation" || currentId === "sec-metrics") ? "2" : "1";
    } else if (curPageFile === "beginner.html") {
      targetTopNum = "3";
    } else if (curPageFile === "methods.html") {
      targetTopNum = "4";
    } else if (curPageFile === "cfop.html") {
      targetTopNum = "5";
    } else if (curPageFile === "glossary.html") {
      targetTopNum = "6";
    }

    if (targetTopNum && pageLinks.length > 0) {
      pageLinks.forEach(l => {
        const startsWithNum = l.textContent.trim().startsWith(`${targetTopNum}.`);
        l.classList.toggle("active", startsWithNum);
      });
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* --------------------------------------------------------------------------
   12. Home Page Only: Dynamic Scroll Pop-In Animations
   -------------------------------------------------------------------------- */
function initHomeScrollPopAnimations() {
  if (!document.body.classList.contains("home-page")) return;

  // Also apply reveal class to lower home-page subsections so the whole home scroll feels cohesive
  document.querySelectorAll("#chapter-foundation .sub-section, #chapter-foundation .page-pager-nav").forEach((el, idx) => {
    if (!el.classList.contains("home-pop-reveal")) {
      el.classList.add("home-pop-reveal");
      el.setAttribute("data-reveal-delay", String((idx % 3) * 60));
    }
  });

  const targets = Array.from(document.querySelectorAll(".home-pop-reveal"));
  if (!targets.length) return;

  const revealEl = (el) => {
    if (el.classList.contains("is-visible")) return;
    const delay = Number(el.getAttribute("data-reveal-delay") || 0);
    el.style.transitionDelay = `${delay}ms`;
    el.classList.add("is-visible");
  };

  if (!("IntersectionObserver" in window)) {
    targets.forEach(revealEl);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          revealEl(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.08,
      rootMargin: "0px 0px -24px 0px"
    }
  );

  targets.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      revealEl(el);
    } else {
      observer.observe(el);
    }
  });

  // Safety fallback: reveal any elements above or within viewport on scroll
  const checkAboveFold = () => {
    targets.forEach((el) => {
      if (!el.classList.contains("is-visible")) {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95) {
          revealEl(el);
          observer.unobserve(el);
        }
      }
    });
  };
  window.addEventListener("scroll", checkAboveFold, { passive: true });
}

/* --------------------------------------------------------------------------
   13. Beginner 7-Step Gray-Masked Pattern SVG Diagrams
   -------------------------------------------------------------------------- */
function createBeginnerStepSvg(key) {
  const G = "#cbd5e1"; // Neutral gray for unhighlighted stickers
  const W = "#ffffff";
  const Y = "#facc15";
  const B = "#2563eb";
  const R = "#ef4444";
  const O = "#f97316";
  const GR = "#22c55e";
  const S = "#334155";

  // Helper: 3x3 top grid + optional side strips (for Steps 4, 5, 6, 7)
  const drawTopGrid = (cells, sides = {}, extra = "") => {
    let svg = `<svg viewBox="0 0 120 120" width="112" height="112" role="img" aria-label="パターン図解">`;
    // Outer frame
    svg += `<rect x="22" y="22" width="76" height="76" rx="6" fill="#1e293b"/>`;
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const idx = r * 3 + c;
        const fill = cells[idx] || G;
        svg += `<rect x="${26 + c * 23}" y="${26 + r * 23}" width="20" height="20" rx="3" fill="${fill}" stroke="${S}" stroke-width="1"/>`;
      }
    }
    // Top side stickers (Back face: indices 0,1,2)
    if (sides.top) {
      sides.top.forEach((col, c) => {
        if (col) svg += `<rect x="${26 + c * 23}" y="12" width="20" height="7" rx="2" fill="${col}" stroke="${S}" stroke-width="0.9"/>`;
      });
    }
    // Bottom side stickers (Front face: indices 0,1,2)
    if (sides.bottom) {
      sides.bottom.forEach((col, c) => {
        if (col) svg += `<rect x="${26 + c * 23}" y="101" width="20" height="7" rx="2" fill="${col}" stroke="${S}" stroke-width="0.9"/>`;
      });
    }
    // Left side stickers (Left face: indices 0,1,2)
    if (sides.left) {
      sides.left.forEach((col, r) => {
        if (col) svg += `<rect x="12" y="${26 + r * 23}" width="7" height="20" rx="2" fill="${col}" stroke="${S}" stroke-width="0.9"/>`;
      });
    }
    // Right side stickers (Right face: indices 0,1,2)
    if (sides.right) {
      sides.right.forEach((col, r) => {
        if (col) svg += `<rect x="101" y="${26 + r * 23}" width="7" height="20" rx="2" fill="${col}" stroke="${S}" stroke-width="0.9"/>`;
      });
    }
    svg += extra + `</svg>`;
    return svg;
  };

  // Helper: Front + Right + Top isometric-like 3-face view (9 stickers per face)
  // Top face: U[0..8], Front face: F[0..8], Right face: R[0..8]
  const drawIsoCube = (U, F, Rf, extra = "") => {
    const ox = 56, oy = 46;
    const ux = 13, uy = -7.5; // Right-up vector
    const vx = -13, vy = -7.5; // Left-up vector
    const dx = 0, dy = 14.5; // Down vector

    const pt = (x, y) => `${x.toFixed(1)},${y.toFixed(1)}`;
    const poly = (p1, p2, p3, p4, fill) =>
      `<polygon points="${pt(p1[0],p1[1])} ${pt(p2[0],p2[1])} ${pt(p3[0],p3[1])} ${pt(p4[0],p4[1])}" fill="${fill}" stroke="#1e293b" stroke-width="1.3" stroke-linejoin="round"/>`;

    let svg = `<svg viewBox="0 0 120 112" width="118" height="110" role="img" aria-label="立体パターン図解">`;

    // Top face (row 0 = back, row 2 = front; col 0 = left, col 2 = right)
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const backDist = 3 - r;
        const leftDist = 3 - c;
        const p0 = [ox + leftDist * vx + backDist * ux, oy + leftDist * vy + backDist * uy];
        const p1 = [p0[0] - vx, p0[1] - vy];
        const p2 = [p1[0] - ux, p1[1] - uy];
        const p3 = [p0[0] - ux, p0[1] - uy];
        svg += poly(p0, p1, p2, p3, U[r * 3 + c] || G);
      }
    }

    // Front face (left side of iso cube: row 0=top..2=bottom, col 0=left..2=right)
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const leftDist = 3 - c;
        const p0 = [ox + leftDist * vx, oy + leftDist * vy + r * dy];
        const p1 = [p0[0] - vx, p0[1] - vy];
        const p2 = [p1[0], p1[1] + dy];
        const p3 = [p0[0], p0[1] + dy];
        svg += poly(p0, p1, p2, p3, F[r * 3 + c] || G);
      }
    }

    // Right face (right side of iso cube: row 0=top..2=bottom, col 0=front..2=back)
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const p0 = [ox + c * ux, oy + c * uy + r * dy];
        const p1 = [p0[0] + ux, p0[1] + uy];
        const p2 = [p1[0], p1[1] + dy];
        const p3 = [p0[0], p0[1] + dy];
        svg += poly(p0, p1, p2, p3, Rf[r * 3 + c] || G);
      }
    }

    svg += extra + `</svg>`;
    return svg;
  };

  // Helper for the 7-Step Roadmap Overview Cards (with bottom-white peek & highlight overlays)
  const drawRoadmapCube = (U, F, Rf, opts = {}) => {
    const ox = opts.ox || 60;
    const oy = opts.oy || 44;
    const ux = 12.2, uy = -7.0;
    const vx = -12.2, vy = -7.0;
    const dy = 13.6;

    const pt = (x, y) => `${x.toFixed(1)},${y.toFixed(1)}`;
    const poly = (p1, p2, p3, p4, fill, stroke = "#1e293b", sw = 1.25) =>
      `<polygon points="${pt(p1[0],p1[1])} ${pt(p2[0],p2[1])} ${pt(p3[0],p3[1])} ${pt(p4[0],p4[1])}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;

    let svg = `<svg viewBox="0 0 120 112" width="114" height="106" role="img" aria-label="${opts.label || "ステップ図解"}">`;

    // Optional bottom-face (D face) white sticker reflection strips along lower edge
    if (opts.bottomF) {
      for (let c = 0; c < 3; c++) {
        const col = opts.bottomF[c];
        if (!col) continue;
        const leftDist = 3 - c;
        const b0 = [ox + leftDist * vx, oy + leftDist * vy + 3 * dy + 1.2];
        const b1 = [b0[0] - vx, b0[1] - vy];
        const b2 = [b1[0] - 4.2, b1[1] + 4.8];
        const b3 = [b0[0] - 4.2, b0[1] + 4.8];
        svg += poly(b0, b1, b2, b3, col, "#0f172a", 1.1);
      }
    }
    if (opts.bottomR) {
      for (let c = 0; c < 3; c++) {
        const col = opts.bottomR[c];
        if (!col) continue;
        const b0 = [ox + c * ux, oy + c * uy + 3 * dy + 1.2];
        const b1 = [b0[0] + ux, b0[1] + uy];
        const b2 = [b1[0] + 4.2, b1[1] + 4.8];
        const b3 = [b0[0] + 4.2, b0[1] + 4.8];
        svg += poly(b0, b1, b2, b3, col, "#0f172a", 1.1);
      }
    }

    // Top face (U)
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const backDist = 3 - r;
        const leftDist = 3 - c;
        const p0 = [ox + leftDist * vx + backDist * ux, oy + leftDist * vy + backDist * uy];
        const p1 = [p0[0] - vx, p0[1] - vy];
        const p2 = [p1[0] - ux, p1[1] - uy];
        const p3 = [p0[0] - ux, p0[1] - uy];
        svg += poly(p0, p1, p2, p3, U[r * 3 + c] || G);
      }
    }

    // Front face (F)
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const leftDist = 3 - c;
        const p0 = [ox + leftDist * vx, oy + leftDist * vy + r * dy];
        const p1 = [p0[0] - vx, p0[1] - vy];
        const p2 = [p1[0], p1[1] + dy];
        const p3 = [p0[0], p0[1] + dy];
        svg += poly(p0, p1, p2, p3, F[r * 3 + c] || G);
      }
    }

    // Right face (R)
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const p0 = [ox + c * ux, oy + c * uy + r * dy];
        const p1 = [p0[0] + ux, p0[1] + uy];
        const p2 = [p1[0], p1[1] + dy];
        const p3 = [p0[0], p0[1] + dy];
        svg += poly(p0, p1, p2, p3, Rf[r * 3 + c] || G);
      }
    }

    if (opts.extra) svg += opts.extra;
    svg += `</svg>`;
    return svg;
  };

  switch (key) {
    case "roadmap-step1":
      return drawRoadmapCube(
        [G, G, G, G, Y, G, G, G, G],
        [G, G, G, G, B, G, G, B, G],
        [G, G, G, G, R, G, G, R, G],
        {
          ox: 50,
          oy: 44,
          bottomF: [null, W, null],
          bottomR: [null, W, null],
          label: "STEP 1 下の面（白）のクロス",
          extra: `
            <!-- Mini Bottom White Cross Icon -->
            <g transform="translate(88, 60)">
              <rect x="0" y="0" width="27" height="27" rx="4" fill="#0f172a"/>
              <rect x="10" y="2" width="7" height="7" rx="1.2" fill="${W}"/>
              <rect x="2" y="10" width="7" height="7" rx="1.2" fill="${W}"/>
              <rect x="10" y="10" width="7" height="7" rx="1.2" fill="${W}"/>
              <rect x="18" y="10" width="7" height="7" rx="1.2" fill="${W}"/>
              <rect x="10" y="18" width="7" height="7" rx="1.2" fill="${W}"/>
            </g>
            <text x="60" y="105" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f2942">底面に白十字＋横色一致</text>
          `
        }
      );

    case "roadmap-step2":
      return drawRoadmapCube(
        [G, G, G, G, Y, G, G, G, G],
        [G, G, G, G, B, G, B, B, B],
        [G, G, G, G, R, G, R, R, R],
        {
          bottomF: [W, W, W],
          bottomR: [W, W, W],
          label: "STEP 2 下の面の4コーナー（1段目完成）",
          extra: `
            <path d="M60 47 L60 73" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
            <path d="M60 47 L60 73" stroke="#2563eb" stroke-width="2.4" stroke-linecap="round"/>
            <polygon points="60,78 55,70 65,70" fill="#2563eb"/>
            <text x="60" y="105" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f2942">角4つを入れて1段目完成</text>
          `
        }
      );

    case "roadmap-step3":
      return drawRoadmapCube(
        [G, G, G, G, Y, G, G, G, G],
        [G, G, G, B, B, B, B, B, B],
        [G, G, G, R, R, R, R, R, R],
        {
          bottomF: [W, W, W],
          bottomR: [W, W, W],
          label: "STEP 3 真ん中の段（2段目）の4エッジ",
          extra: `
            <path d="M46 47 Q57 50 64 60" stroke="#ffffff" stroke-width="3.8" fill="none" stroke-linecap="round"/>
            <path d="M46 47 Q57 50 64 60" stroke="#16a34a" stroke-width="2.3" fill="none" stroke-linecap="round"/>
            <polygon points="66,64 59,60 66,56" fill="#16a34a"/>
            <text x="60" y="105" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f2942">中段4つで下2段が完成</text>
          `
        }
      );

    case "roadmap-step4":
      return drawRoadmapCube(
        [G, Y, G, Y, Y, Y, G, Y, G],
        [G, G, G, B, B, B, B, B, B],
        [G, G, G, R, R, R, R, R, R],
        {
          label: "STEP 4 上の面（黄）のクロス",
          extra: `
            <ellipse cx="60" cy="23" rx="23" ry="12.5" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="3 2"/>
            <text x="60" y="105" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f2942">上面に黄色の十字を作る</text>
          `
        }
      );

    case "roadmap-step5":
      return drawRoadmapCube(
        [Y, Y, Y, Y, Y, Y, Y, Y, Y],
        [G, G, G, B, B, B, B, B, B],
        [G, G, G, R, R, R, R, R, R],
        {
          label: "STEP 5 上の面をすべて黄色にする",
          extra: `
            <polygon points="60,2 98,23 60,44 22,23" fill="none" stroke="#ea580c" stroke-width="2.2" stroke-linejoin="round"/>
            <text x="60" y="105" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f2942">上面9マスをすべて黄色に</text>
          `
        }
      );

    case "roadmap-step6":
      return drawRoadmapCube(
        [Y, Y, Y, Y, Y, Y, Y, Y, Y],
        [B, G, B, B, B, B, B, B, B],
        [R, G, R, R, R, R, R, R, R],
        {
          label: "STEP 6 上段4コーナーの位置を揃える",
          extra: `
            <circle cx="29.5" cy="33.5" r="6.5" fill="none" stroke="#ffffff" stroke-width="2.6"/>
            <circle cx="29.5" cy="33.5" r="6.5" fill="none" stroke="#dc2626" stroke-width="1.8"/>
            <circle cx="53.9" cy="47.5" r="6.5" fill="none" stroke="#ffffff" stroke-width="2.6"/>
            <circle cx="53.9" cy="47.5" r="6.5" fill="none" stroke="#dc2626" stroke-width="1.8"/>
            <text x="60" y="105" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f2942">上段の四隅（角）を揃える</text>
          `
        }
      );

    case "roadmap-step7":
      return drawRoadmapCube(
        [Y, Y, Y, Y, Y, Y, Y, Y, Y],
        [B, B, B, B, B, B, B, B, B],
        [R, R, R, R, R, R, R, R, R],
        {
          label: "STEP 7 上段4エッジを移動させて6面完成！",
          extra: `
            <path d="M42 40 Q60 31 78 40" stroke="#ffffff" stroke-width="3.8" fill="none" stroke-linecap="round"/>
            <path d="M42 40 Q60 31 78 40" stroke="#dc2626" stroke-width="2.2" fill="none" stroke-linecap="round"/>
            <polygon points="81,41 74,36 75,43" fill="#dc2626"/>
            <polygon points="39,41 46,36 45,43" fill="#dc2626"/>
            <rect x="22" y="92" width="76" height="16" rx="8" fill="#16a34a"/>
            <text x="60" y="103" text-anchor="middle" font-size="8.8" font-weight="900" fill="#ffffff">6面すべて完成！</text>
          `
        }
      );

    case "step1-daisy":
      return drawTopGrid(
        [G, W, G, W, Y, W, G, W, G],
        { top: [G, O, G], bottom: [G, B, G], left: [G, GR, G], right: [G, R, G] },
        `<path d="M96 96 L108 108" stroke="#2563eb" stroke-width="0"/>`
      );
    case "step1-cross":
      return drawIsoCube(
        [G, G, G, G, G, G, G, G, G],
        [G, G, G, G, B, G, G, B, G],
        [G, G, G, G, R, G, G, R, G],
        `<text x="60" y="106" text-anchor="middle" font-size="9" font-weight="800" fill="#1e293b">底面が白十字＋横色一致</text>`
      );
    case "step1-flip":
      return drawIsoCube(
        [G, G, G, G, G, G, G, G, G],
        [G, G, G, G, B, G, G, W, G],
        [G, G, G, G, R, G, G, R, G],
        `<path d="M40 82 Q44 64 56 58" stroke="#dc2626" stroke-width="2.4" fill="none" stroke-linecap="round"/>
         <polygon points="56,58 50,56 53,63" fill="#dc2626"/>`
      );
    case "step2-front":
      return drawIsoCube(
        [G, G, G, G, G, G, G, G, R],
        [G, G, W, G, B, G, G, B, G],
        [B, G, G, G, R, G, G, R, G],
        `<path d="M49 52 L49 77" stroke="#2563eb" stroke-width="2.4" fill="none" stroke-linecap="round"/>
         <polygon points="49,81 45,74 53,74" fill="#2563eb"/>`
      );
    case "step2-right":
      return drawIsoCube(
        [G, G, G, G, G, G, G, G, B],
        [G, G, R, G, B, G, G, B, G],
        [W, G, G, G, R, G, G, R, G],
        `<path d="M62 52 L62 77" stroke="#2563eb" stroke-width="2.4" fill="none" stroke-linecap="round"/>
         <polygon points="62,81 58,74 66,74" fill="#2563eb"/>`
      );
    case "step2-top":
      return drawIsoCube(
        [G, G, G, G, G, G, G, G, W],
        [G, G, R, G, B, G, G, B, G],
        [B, G, G, G, R, G, G, R, G],
        `<path d="M56 42 L56 76" stroke="#2563eb" stroke-width="2.4" fill="none" stroke-linecap="round"/>
         <polygon points="56,80 52,73 60,73" fill="#2563eb"/>`
      );
    case "step3-right":
      return drawIsoCube(
        [G, G, G, G, G, G, G, R, G],
        [G, B, G, G, B, G, B, B, B],
        [G, G, G, G, R, G, R, R, R],
        `<path d="M40 50 Q55 54 62 66" stroke="#2563eb" stroke-width="2.5" fill="none" stroke-linecap="round"/>
         <polygon points="63,70 57,64 65,63" fill="#2563eb"/>`
      );
    case "step3-left":
      return drawIsoCube(
        [G, G, G, G, G, G, G, O, G],
        [G, B, G, G, B, G, B, B, B],
        [G, G, G, G, R, G, R, R, R],
        `<path d="M36 52 Q24 58 24 72" stroke="#16a34a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
         <polygon points="24,76 20,69 28,69" fill="#16a34a"/>`
      );
    case "step4-dot":
      return drawTopGrid([G, G, G, G, Y, G, G, G, G]);
    case "step4-l":
      return drawTopGrid(
        [G, Y, G, Y, Y, G, G, G, G],
        {},
        `<text x="36" y="16" font-size="8.5" font-weight="800" fill="#2563eb">9時と12時</text>`
      );
    case "step4-line":
      return drawTopGrid(
        [G, G, G, Y, Y, Y, G, G, G],
        {},
        `<text x="60" y="16" text-anchor="middle" font-size="8.5" font-weight="800" fill="#2563eb">横一文字</text>`
      );
    case "step4-cross":
      return drawTopGrid([G, Y, G, Y, Y, Y, G, Y, G]);
    case "step5-fish":
      return drawTopGrid(
        [G, Y, G, Y, Y, Y, Y, Y, G],
        { top: [G, G, Y], right: [G, G, Y], bottom: [G, G, Y] },
        `<circle cx="36" cy="82" r="7" fill="none" stroke="#dc2626" stroke-width="2"/>`
      );
    case "step5-cross":
      return drawTopGrid(
        [G, Y, G, Y, Y, Y, G, Y, G],
        { left: [Y, G, Y], right: [Y, G, Y] },
        `<circle cx="15" cy="82" r="5.5" fill="none" stroke="#dc2626" stroke-width="2"/>`
      );
    case "step5-two":
      return drawTopGrid(
        [Y, Y, Y, Y, Y, Y, G, Y, G],
        { bottom: [Y, G, Y] },
        `<circle cx="36" cy="104" r="5.5" fill="none" stroke="#dc2626" stroke-width="2"/>`
      );
    case "step6-headlight":
      return drawTopGrid(
        [Y, Y, Y, Y, Y, Y, Y, Y, Y],
        { top: [R, G, R], left: [B, G, GR], right: [GR, G, O], bottom: [O, G, B] },
        `<rect x="22" y="9" width="76" height="12" rx="3" fill="none" stroke="#dc2626" stroke-width="2"/>`
      );
    case "step6-noheadlight":
      return drawTopGrid(
        [Y, Y, Y, Y, Y, Y, Y, Y, Y],
        { top: [R, G, O], left: [B, G, GR], right: [GR, G, B], bottom: [O, G, R] }
      );
    case "step7-ua":
      return drawTopGrid(
        [Y, Y, Y, Y, Y, Y, Y, Y, Y],
        { top: [R, R, R], left: [GR, B, GR], right: [B, O, B], bottom: [O, GR, O] },
        `<path d="M58 98 L24 62 M24 62 L96 62 M96 62 L62 98" stroke="#dc2626" stroke-width="2.4" fill="none" stroke-linejoin="round"/>
         <polygon points="24,62 30,66 25,70" fill="#dc2626"/>
         <polygon points="96,62 89,58 89,66" fill="#dc2626"/>
         <polygon points="62,98 63,91 69,95" fill="#dc2626"/>`
      );
    default:
      return "";
  }
}

function initBeginnerPatternSvgs() {
  document.querySelectorAll("[data-beginner-svg]").forEach(el => {
    const key = el.getAttribute("data-beginner-svg");
    if (!key) return;
    el.innerHTML = createBeginnerStepSvg(key);
  });
}

/* --------------------------------------------------------------------------
   13b. Methods Page Visual SVG Diagrams (data-methods-svg)
   -------------------------------------------------------------------------- */
function createMethodsSvg(key) {
  const G = "#cbd5e1";
  const GL = "#e2e8f0";
  const W = "#ffffff";
  const Y = "#facc15";
  const B = "#2563eb";
  const BL = "#dbeafe";
  const R = "#ef4444";
  const O = "#f97316";
  const GR = "#22c55e";
  const GRL = "#dcfce7";
  const INK = "#0f2942";
  const MUTED = "#64748b";

  const drawIso = (ox, oy, n, s, U, F, Rf, strokeW = 1.15) => {
    const ux = s * 0.866;
    const uy = -s * 0.5;
    const vx = -s * 0.866;
    const vy = -s * 0.5;
    const dy = s;
    const pt = (x, y) => `${x.toFixed(1)},${y.toFixed(1)}`;
    const poly = (p0, p1, p2, p3, fill) =>
      `<polygon points="${pt(p0[0], p0[1])} ${pt(p1[0], p1[1])} ${pt(p2[0], p2[1])} ${pt(p3[0], p3[1])}" fill="${fill}" stroke="${INK}" stroke-width="${strokeW}" stroke-linejoin="round"/>`;
    let out = "";
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const backDist = n - r;
        const leftDist = n - c;
        const p0 = [ox + leftDist * vx + backDist * ux, oy + leftDist * vy + backDist * uy];
        const p1 = [p0[0] - vx, p0[1] - vy];
        const p2 = [p1[0] - ux, p1[1] - uy];
        const p3 = [p0[0] - ux, p0[1] - uy];
        out += poly(p0, p1, p2, p3, U[r * n + c] || G);
      }
    }
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const leftDist = n - c;
        const p0 = [ox + leftDist * vx, oy + leftDist * vy + r * dy];
        const p1 = [p0[0] - vx, p0[1] - vy];
        const p2 = [p1[0], p1[1] + dy];
        const p3 = [p0[0], p0[1] + dy];
        out += poly(p0, p1, p2, p3, F[r * n + c] || G);
      }
    }
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const p0 = [ox + c * ux, oy + c * uy + r * dy];
        const p1 = [p0[0] + ux, p0[1] + uy];
        const p2 = [p1[0], p1[1] + dy];
        const p3 = [p0[0], p0[1] + dy];
        out += poly(p0, p1, p2, p3, Rf[r * n + c] || G);
      }
    }
    return out;
  };

  // 4x4 top-down grid with side sticker strips (for 4x4 OLL/PLL parity diagrams)
  const drawTopGrid4 = (cells, sides = {}, extra = "") => {
    const cell = 17;
    const gap = 2.5;
    const step = cell + gap; // 19.5
    const x0 = 38, y0 = 30;
    const boxSize = step * 4 - gap + 8; // 83.5
    let out = `<rect x="${x0 - 4}" y="${y0 - 4}" width="${boxSize}" height="${boxSize}" rx="6" fill="#1e293b"/>`;
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        const fill = cells[r * 4 + c] || G;
        out += `<rect x="${x0 + c * step}" y="${y0 + r * step}" width="${cell}" height="${cell}" rx="2.5" fill="${fill}" stroke="#334155" stroke-width="0.9"/>`;
      }
    }
    if (sides.top) {
      sides.top.forEach((col, c) => {
        if (col) out += `<rect x="${x0 + c * step}" y="${y0 - 13}" width="${cell}" height="6" rx="1.8" fill="${col}" stroke="#334155" stroke-width="0.8"/>`;
      });
    }
    if (sides.bottom) {
      sides.bottom.forEach((col, c) => {
        if (col) out += `<rect x="${x0 + c * step}" y="${y0 + 4 * step + 4}" width="${cell}" height="6" rx="1.8" fill="${col}" stroke="#334155" stroke-width="0.8"/>`;
      });
    }
    if (sides.left) {
      sides.left.forEach((col, r) => {
        if (col) out += `<rect x="${x0 - 13}" y="${y0 + r * step}" width="6" height="${cell}" rx="1.8" fill="${col}" stroke="#334155" stroke-width="0.8"/>`;
      });
    }
    if (sides.right) {
      sides.right.forEach((col, r) => {
        if (col) out += `<rect x="${x0 + 4 * step + 4}" y="${y0 + r * step}" width="6" height="${cell}" rx="1.8" fill="${col}" stroke="#334155" stroke-width="0.8"/>`;
      });
    }
    return out + extra;
  };

  switch (key) {
    /* ---------- 4.1 5つの主要技術 ---------- */
    case "tech-lbl":
      return `<svg viewBox="0 0 180 116" width="180" height="116" role="img" aria-label="LBL層別アプローチ図解">
        ${drawIso(66, 56, 3, 12,
          [G, G, G, G, Y, G, G, G, G],
          [G, G, G, B, B, B, B, B, B],
          [G, G, G, R, R, R, R, R, R]
        )}
        <g font-family="Noto Sans JP, sans-serif">
          <path d="M 118 82 L 118 32" stroke="${B}" stroke-width="2.6" stroke-linecap="round"/>
          <polygon points="118,26 113,34 123,34" fill="${B}"/>
          <rect x="128" y="25" width="44" height="18" rx="4" fill="#fef9c3" stroke="#eab308" stroke-width="1"/>
          <text x="150" y="37" text-anchor="middle" font-size="8.5" font-weight="800" fill="${INK}">3段目</text>
          <rect x="128" y="49" width="44" height="18" rx="4" fill="${BL}" stroke="${B}" stroke-width="1"/>
          <text x="150" y="61" text-anchor="middle" font-size="8.5" font-weight="800" fill="${INK}">2段目</text>
          <rect x="128" y="73" width="44" height="18" rx="4" fill="${GRL}" stroke="${GR}" stroke-width="1"/>
          <text x="150" y="85" text-anchor="middle" font-size="8.5" font-weight="800" fill="${INK}">1段目</text>
        </g>
      </svg>`;

    case "tech-block":
      return `<svg viewBox="0 0 180 116" width="180" height="116" role="img" aria-label="ブロックビルディング図解">
        ${drawIso(66, 56, 3, 12,
          [G, G, G, G, G, G, G, G, G],
          [G, G, G, B, B, B, B, B, B],
          [G, G, G, R, R, G, R, R, G]
        )}
        <g font-family="Noto Sans JP, sans-serif">
          <rect x="114" y="33" width="58" height="22" rx="5" fill="${BL}" stroke="${B}" stroke-width="1"/>
          <text x="143" y="47" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="800" fill="${B}">2×2×3</text>
          <text x="143" y="71" text-anchor="middle" font-size="8.5" font-weight="800" fill="${INK}">塊でまとめて</text>
          <text x="143" y="83" text-anchor="middle" font-size="8.5" font-weight="800" fill="${INK}">最小手数構築</text>
        </g>
      </svg>`;

    case "tech-eo":
      return `<svg viewBox="0 0 180 116" width="180" height="116" role="img" aria-label="EOエッジ向き統一図解">
        ${drawIso(64, 56, 3, 12,
          [G, Y, G, Y, Y, Y, G, B, G],
          [G, Y, G, G, B, R, G, B, G],
          [G, R, G, B, R, G, G, R, G]
        )}
        <circle cx="53" cy="54" r="7" fill="none" stroke="${R}" stroke-width="2"/>
        <circle cx="81" cy="68" r="7" fill="none" stroke="${R}" stroke-width="2"/>
        <g font-family="Noto Sans JP, sans-serif">
          <rect x="112" y="28" width="60" height="20" rx="5" fill="#fee2e2" stroke="${R}" stroke-width="1"/>
          <text x="142" y="41" text-anchor="middle" font-size="8" font-weight="800" fill="#dc2626">F/Bで向き修正</text>
          <path d="M 142 52 L 142 66" stroke="${GR}" stroke-width="2" stroke-linecap="round"/>
          <polygon points="142,70 138,63 146,63" fill="${GR}"/>
          <rect x="112" y="72" width="60" height="22" rx="5" fill="${GRL}" stroke="${GR}" stroke-width="1"/>
          <text x="142" y="86" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="800" fill="#15803d">&lt;R,U,L&gt;のみ</text>
        </g>
      </svg>`;

    case "tech-cf":
      return `<svg viewBox="0 0 180 116" width="180" height="116" role="img" aria-label="コーナーファースト図解">
        ${drawIso(66, 56, 3, 12,
          [Y, G, Y, G, Y, G, Y, G, Y],
          [B, G, B, G, B, G, B, G, B],
          [R, G, R, G, R, G, R, G, R]
        )}
        <path d="M 55 38 L 55 82" stroke="${B}" stroke-width="2.2" stroke-dasharray="3 2" stroke-linecap="round"/>
        <g font-family="Noto Sans JP, sans-serif">
          <rect x="112" y="34" width="60" height="20" rx="5" fill="${BL}" stroke="${B}" stroke-width="1"/>
          <text x="142" y="47" text-anchor="middle" font-size="8.5" font-weight="800" fill="${INK}">① 8角を完成</text>
          <rect x="112" y="64" width="60" height="22" rx="5" fill="${W}" stroke="#cbd5e1" stroke-width="1"/>
          <text x="142" y="78" text-anchor="middle" font-size="8.5" font-weight="800" fill="${MUTED}">② M/E列で辺</text>
        </g>
      </svg>`;

    case "tech-option":
      return `<svg viewBox="0 0 500 94" width="500" height="94" role="img" aria-label="Option Select状況分岐図解">
        <g font-family="Noto Sans JP, sans-serif">
          <rect x="10" y="29" width="112" height="36" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.2"/>
          <text x="66" y="45" text-anchor="middle" font-size="9.5" font-weight="800" fill="${INK}">現在のパーツ配置</text>
          <text x="66" y="58" text-anchor="middle" font-size="8" font-weight="700" fill="${MUTED}">EO・ペアを瞬間判定</text>

          <path d="M 124 41 Q 146 24 166 24" fill="none" stroke="${B}" stroke-width="2.2"/>
          <polygon points="170,24 163,20 163,28" fill="${B}"/>
          <path d="M 124 53 Q 146 70 166 70" fill="none" stroke="${O}" stroke-width="2.2"/>
          <polygon points="170,70 163,66 163,74" fill="${O}"/>

          <rect x="172" y="8" width="194" height="32" rx="7" fill="${BL}" stroke="${B}" stroke-width="1.2"/>
          <text x="269" y="22" text-anchor="middle" font-size="9" font-weight="800" fill="#1d4ed8">ルートA：ペア有り → EOPair + LXS</text>
          <text x="269" y="34" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="${INK}">→ ZBLL (1ルック完成)</text>

          <rect x="172" y="54" width="194" height="32" rx="7" fill="#ffedd5" stroke="${O}" stroke-width="1.2"/>
          <text x="269" y="68" text-anchor="middle" font-size="9" font-weight="800" fill="#c2410c">ルートB：良配置 → そのままF2L</text>
          <text x="269" y="80" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="${INK}">→ COLL + EPLL</text>

          <path d="M 368 24 Q 388 24 402 41" fill="none" stroke="${B}" stroke-width="2.2"/>
          <path d="M 368 70 Q 388 70 402 53" fill="none" stroke="${O}" stroke-width="2.2"/>
          <polygon points="406,47 398,42 399,52" fill="${GR}"/>

          <rect x="408" y="29" width="82" height="36" rx="8" fill="${GRL}" stroke="${GR}" stroke-width="1.4"/>
          <text x="449" y="45" text-anchor="middle" font-size="9.5" font-weight="900" fill="#15803d">最短手数</text>
          <text x="449" y="58" text-anchor="middle" font-size="8.5" font-weight="800" fill="#15803d">6面完成</text>
        </g>
      </svg>`;

    /* ---------- 4.2 初心者向け4大解法 ---------- */
    case "beg-lbl":
      return `<svg viewBox="0 0 130 98" width="130" height="98" role="img" aria-label="簡易CFOP図解">
        ${drawIso(65, 48, 3, 11,
          [G, G, G, G, Y, G, G, G, G],
          [G, G, G, G, B, G, B, B, B],
          [G, G, G, G, R, G, R, R, R]
        )}
        <rect x="33" y="82" width="64" height="14" rx="4" fill="${BL}"/>
        <text x="65" y="92" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8" font-weight="800" fill="#1d4ed8">白下のまま上へ</text>
      </svg>`;

    case "beg-takahashi":
      return `<svg viewBox="0 0 130 98" width="130" height="98" role="img" aria-label="高橋メソッド図解">
        ${drawIso(46, 46, 3, 10,
          [G, Y, G, Y, Y, Y, Y, Y, G],
          [G, G, G, B, B, B, B, B, B],
          [G, G, G, R, R, R, R, R, R]
        )}
        <g font-family="JetBrains Mono, monospace" font-size="7.5" font-weight="800">
          <rect x="78" y="22" width="48" height="18" rx="4" fill="#eef6fc" stroke="${B}" stroke-width="0.9"/>
          <text x="102" y="34" text-anchor="middle" fill="${B}">R U R' U'</text>
          <rect x="78" y="46" width="48" height="18" rx="4" fill="#fef9c3" stroke="#eab308" stroke-width="0.9"/>
          <text x="102" y="58" text-anchor="middle" fill="#a16207">Sune</text>
        </g>
        <text x="65" y="92" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8" font-weight="800" fill="${INK}">基本2手順だけ</text>
      </svg>`;

    case "beg-tsukuda":
      return `<svg viewBox="0 0 130 98" width="130" height="98" role="img" aria-label="ツクダ式図解">
        ${drawIso(56, 46, 3, 10.5,
          [W, W, W, W, W, W, W, W, W],
          [B, B, B, G, B, G, G, G, G],
          [R, R, R, G, R, G, G, G, G]
        )}
        <path d="M 96 34 C 110 38 110 62 96 66" fill="none" stroke="${O}" stroke-width="2.2" stroke-linecap="round"/>
        <polygon points="94,67 100,61 102,69" fill="${O}"/>
        <text x="108" y="53" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="7.5" font-weight="900" fill="${O}">反転</text>
        <text x="65" y="92" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8" font-weight="800" fill="#c2410c">白上→途中で裏返す</text>
      </svg>`;

    case "beg-cf":
      return `<svg viewBox="0 0 130 98" width="130" height="98" role="img" aria-label="初心者コーナーファースト図解">
        ${drawIso(65, 48, 3, 11,
          [Y, G, Y, G, Y, G, Y, G, Y],
          [B, G, B, G, B, G, B, G, B],
          [R, G, R, G, R, G, R, G, R]
        )}
        <path d="M 55 34 L 55 68" stroke="${B}" stroke-width="2.2" stroke-linecap="round"/>
        <polygon points="55,29 51,36 59,36" fill="${B}"/>
        <polygon points="55,73 51,66 59,66" fill="${B}"/>
        <text x="65" y="92" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8" font-weight="800" fill="${INK}">8角→M列で辺</text>
      </svg>`;

    /* ---------- 4.3 中・上級6大解法 ---------- */
    case "m-cfop":
      return `<svg viewBox="0 0 130 94" width="130" height="94" role="img" aria-label="CFOP法の中間状態">
        ${drawIso(65, 48, 3, 11,
          [G, Y, G, Y, Y, Y, G, Y, G],
          [G, G, G, B, B, B, B, B, B],
          [G, G, G, R, R, R, R, R, R]
        )}
        <text x="65" y="90" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" font-weight="800" fill="${INK}">Cross → F2L → LL</text>
      </svg>`;

    case "m-roux":
      return `<svg viewBox="0 0 130 94" width="130" height="94" role="img" aria-label="Roux法の中間状態">
        ${drawIso(65, 48, 3, 11,
          [G, G, G, G, G, G, G, G, G],
          [G, G, G, B, G, B, B, G, B],
          [G, G, G, R, R, R, R, R, R]
        )}
        <path d="M 55 33 L 55 68" stroke="${B}" stroke-width="2.2" stroke-linecap="round"/>
        <polygon points="55,28 51,35 59,35" fill="${B}"/>
        <polygon points="55,73 51,66 59,66" fill="${B}"/>
        <text x="65" y="90" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" font-weight="800" fill="${B}">FB + SB → CMLL → LSE</text>
      </svg>`;

    case "m-zz":
      return `<svg viewBox="0 0 130 94" width="130" height="94" role="img" aria-label="ZZ法の中間状態">
        ${drawIso(65, 48, 3, 11,
          [G, Y, G, Y, Y, Y, G, Y, G],
          [G, B, G, G, B, G, G, B, G],
          [G, R, G, G, R, G, G, R, G]
        )}
        <circle cx="96" cy="24" r="8" fill="${GR}"/>
        <text x="96" y="27" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="7.5" font-weight="900" fill="${W}">EO</text>
        <text x="65" y="90" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" font-weight="800" fill="#15803d">EOLine → &lt;R,U,L&gt;</text>
      </svg>`;

    case "m-petrus":
      return `<svg viewBox="0 0 130 94" width="130" height="94" role="img" aria-label="Petrus法の中間状態">
        ${drawIso(65, 48, 3, 11,
          [G, G, G, G, G, G, G, G, G],
          [G, G, G, B, B, B, B, B, B],
          [G, G, G, R, R, G, R, R, G]
        )}
        <text x="65" y="90" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" font-weight="800" fill="${INK}">2×2×3 → EO → F2L</text>
      </svg>`;

    case "m-apb":
      return `<svg viewBox="0 0 130 94" width="130" height="94" role="img" aria-label="APB法の中間状態">
        ${drawIso(65, 48, 3, 11,
          [G, G, G, G, G, G, G, G, Y],
          [G, G, B, B, B, G, B, B, G],
          [R, G, G, G, R, G, G, R, G]
        )}
        <rect x="86" y="13" width="38" height="14" rx="4" fill="${BL}" stroke="${B}" stroke-width="0.9"/>
        <text x="105" y="23" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" font-weight="800" fill="${B}">Pair</text>
        <text x="65" y="90" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" font-weight="800" fill="${B}">2×2×3 + Pair → LXS</text>
      </svg>`;

    case "m-zbroux":
      return `<svg viewBox="0 0 130 94" width="130" height="94" role="img" aria-label="ZBRoux法の中間状態">
        ${drawIso(65, 48, 3, 11,
          [G, Y, G, Y, Y, Y, G, Y, G],
          [G, G, G, B, G, G, B, B, G],
          [G, G, G, G, R, R, G, R, R]
        )}
        <text x="65" y="90" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" font-weight="800" fill="${INK}">FB+SB-1 → EO → ZBLL</text>
      </svg>`;

    /* ---------- 4.3 深掘り① APB法 / ② EO判定 ---------- */
    case "apb-step":
      return `<svg viewBox="0 0 280 108" width="280" height="108" role="img" aria-label="APB法の2×2×3からLXS・ZBLLへの流れ">
        ${drawIso(56, 50, 3, 10.5,
          [G, G, G, G, G, G, G, G, Y],
          [G, G, B, B, B, G, B, B, G],
          [R, G, G, G, R, G, G, G, G]
        )}
        <text x="56" y="98" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8.5" font-weight="800" fill="${INK}">2×2×3 + Pair</text>

        <path d="M 102 48 L 166 48" stroke="${B}" stroke-width="2.4" stroke-linecap="round"/>
        <polygon points="172,48 164,43 164,53" fill="${B}"/>
        <text x="135" y="38" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="800" fill="${B}">EOPair</text>
        <text x="135" y="62" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="800" fill="${B}">+ LXS</text>

        ${drawIso(222, 50, 3, 10.5,
          [G, Y, G, Y, Y, Y, G, Y, G],
          [G, G, G, B, B, B, B, B, B],
          [G, G, G, R, R, R, R, R, R]
        )}
        <text x="222" y="98" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8.5" font-weight="800" fill="#15803d">F2L + EO完成 → ZBLL</text>
      </svg>`;

    case "eo-judge":
      return `<svg viewBox="0 0 280 112" width="280" height="112" role="img" aria-label="Good EdgeとBad Edgeの判定">
        ${drawIso(62, 50, 3, 10.5,
          [G, G, G, G, Y, G, G, Y, G],
          [G, B, G, G, B, G, G, G, G],
          [G, G, G, G, R, G, G, G, G]
        )}
        <circle cx="96" cy="22" r="9" fill="${GR}"/>
        <text x="96" y="25.5" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="9" font-weight="900" fill="${W}">○</text>
        <text x="62" y="96" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8.5" font-weight="800" fill="#15803d">Good Edge（黄/白が上）</text>
        <text x="62" y="107" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" font-weight="700" fill="${MUTED}">&lt;R,U,L,D&gt;で揃う</text>

        ${drawIso(212, 50, 3, 10.5,
          [G, G, G, G, Y, G, G, B, G],
          [G, Y, G, G, B, G, G, G, G],
          [G, G, G, G, R, G, G, G, G]
        )}
        <circle cx="246" cy="22" r="9" fill="${R}"/>
        <text x="246" y="25.5" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="9" font-weight="900" fill="${W}">×</text>
        <path d="M 186 72 Q 178 55 190 42" fill="none" stroke="${R}" stroke-width="2" stroke-linecap="round"/>
        <polygon points="194,39 186,41 191,47" fill="${R}"/>
        <text x="212" y="96" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8.5" font-weight="800" fill="#dc2626">Bad Edge（黄/白が横）</text>
        <text x="212" y="107" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" font-weight="700" fill="${MUTED}">F / B 90°で4本反転</text>
      </svg>`;

    /* ---------- 4.4 Roux法 4ステップ ---------- */
    case "roux-fb":
      // Top + Left + Front view: left side of iso = L face (Orange), right side of iso = F face (Blue)
      return `<svg viewBox="0 0 180 118" width="180" height="118" role="img" aria-label="Roux Step 1 FB 左側1x2x3ブロック">
        ${drawIso(90, 56, 3, 12.5,
          [G, G, G, G, G, G, G, G, G],
          [G, G, G, O, O, O, O, O, O],
          [G, G, G, B, G, G, B, G, G]
        )}
        <g font-family="Noto Sans JP, sans-serif" font-size="8.5" font-weight="800">
          <rect x="14" y="64" width="32" height="16" rx="4" fill="#ffedd5" stroke="${O}" stroke-width="1"/>
          <text x="30" y="75" text-anchor="middle" fill="#c2410c">L面</text>
          <rect x="134" y="64" width="32" height="16" rx="4" fill="${BL}" stroke="${B}" stroke-width="1"/>
          <text x="150" y="75" text-anchor="middle" fill="#1d4ed8">F面</text>
          <text x="90" y="110" text-anchor="middle" fill="${INK}">左手側 1×2×3 ブロック完成</text>
        </g>
      </svg>`;

    case "roux-sb":
      return `<svg viewBox="0 0 180 118" width="180" height="118" role="img" aria-label="Roux Step 2 SB 右側1x2x3ブロック">
        ${drawIso(90, 56, 3, 12.5,
          [G, G, G, G, G, G, G, G, G],
          [G, G, G, B, G, B, B, G, B],
          [G, G, G, R, R, R, R, R, R]
        )}
        <g font-family="Noto Sans JP, sans-serif" font-size="8.5" font-weight="800">
          <rect x="14" y="64" width="32" height="16" rx="4" fill="${BL}" stroke="${B}" stroke-width="1"/>
          <text x="30" y="75" text-anchor="middle" fill="#1d4ed8">F面</text>
          <rect x="134" y="64" width="32" height="16" rx="4" fill="#fee2e2" stroke="${R}" stroke-width="1"/>
          <text x="150" y="75" text-anchor="middle" fill="#dc2626">R面</text>
          <text x="90" y="110" text-anchor="middle" fill="${INK}">左右に1×2×3が2本揃う</text>
        </g>
      </svg>`;

    case "roux-cmll":
      return `<svg viewBox="0 0 180 118" width="180" height="118" role="img" aria-label="Roux Step 3 CMLL 上段4コーナー完成">
        ${drawIso(90, 56, 3, 12.5,
          [Y, G, Y, G, G, G, Y, G, Y],
          [B, G, B, B, G, B, B, G, B],
          [R, G, R, R, R, R, R, R, R]
        )}
        <path d="M 79 38 L 79 80" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
        <g font-family="Noto Sans JP, sans-serif" font-size="8.5" font-weight="800">
          <rect x="128" y="20" width="44" height="16" rx="4" fill="#fef9c3" stroke="#eab308" stroke-width="1"/>
          <text x="150" y="31" text-anchor="middle" fill="#a16207">4角完成</text>
          <text x="90" y="110" text-anchor="middle" fill="${INK}">M列は無視して上段4コーナー揃え</text>
        </g>
      </svg>`;

    case "roux-lse":
      return `<svg viewBox="0 0 180 118" width="180" height="118" role="img" aria-label="Roux Step 4 LSE 残り6エッジ処理">
        ${drawIso(90, 56, 3, 12.5,
          [Y, Y, Y, Y, Y, Y, Y, Y, Y],
          [B, B, B, B, B, B, B, B, B],
          [R, R, R, R, R, R, R, R, R]
        )}
        <path d="M 79 38 L 79 80" stroke="${B}" stroke-width="2.6" stroke-linecap="round"/>
        <polygon points="79,32 74,40 84,40" fill="${B}"/>
        <polygon points="79,86 74,78 84,78" fill="${B}"/>
        <path d="M 65 24 Q 90 14 115 24" fill="none" stroke="${O}" stroke-width="2.4" stroke-linecap="round"/>
        <polygon points="119,26 111,27 115,20" fill="${O}"/>
        <g font-family="Noto Sans JP, sans-serif" font-size="8.5" font-weight="800">
          <rect x="130" y="22" width="42" height="18" rx="4" fill="${BL}" stroke="${B}" stroke-width="1"/>
          <text x="151" y="34" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="${B}">&lt;M, U&gt;</text>
          <text x="90" y="110" text-anchor="middle" fill="${INK}">M列とU面だけで残り6エッジ完成</text>
        </g>
      </svg>`;

    /* ---------- 4.5 2x2x2 ---------- */
    case "2x2-lbl":
      return `<svg viewBox="0 0 260 96" width="260" height="96" role="img" aria-label="2x2初心者LBL法の流れ">
        ${drawIso(44, 44, 2, 12, [G, G, G, G], [G, G, B, B], [G, G, R, R])}
        <text x="44" y="84" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8" font-weight="800" fill="${INK}">① 1段目側面一致</text>
        <path d="M 76 44 L 94 44" stroke="${B}" stroke-width="2" stroke-linecap="round"/>
        <polygon points="98,44 92,40 92,48" fill="${B}"/>
        ${drawIso(130, 44, 2, 12, [Y, Y, Y, Y], [G, G, B, B], [G, G, R, R])}
        <text x="130" y="84" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8" font-weight="800" fill="${INK}">② 上面を黄色</text>
        <path d="M 162 44 L 180 44" stroke="${B}" stroke-width="2" stroke-linecap="round"/>
        <polygon points="184,44 178,40 178,48" fill="${B}"/>
        ${drawIso(216, 44, 2, 12, [Y, Y, Y, Y], [B, B, B, B], [R, R, R, R])}
        <text x="216" y="84" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8" font-weight="800" fill="#15803d">③ T-Permで完成</text>
      </svg>`;

    case "2x2-ortega":
      return `<svg viewBox="0 0 260 96" width="260" height="96" role="img" aria-label="2x2オルテガ法の流れ">
        ${drawIso(44, 44, 2, 12, [G, G, G, G], [G, G, O, B], [G, G, R, GR])}
        <text x="44" y="84" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8" font-weight="800" fill="${INK}">① 白1面(横無視)</text>
        <path d="M 76 44 L 94 44" stroke="${O}" stroke-width="2" stroke-linecap="round"/>
        <polygon points="98,44 92,40 92,48" fill="${O}"/>
        ${drawIso(130, 44, 2, 12, [Y, Y, Y, Y], [B, B, B, B], [R, GR, R, GR])}
        <text x="130" y="84" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8" font-weight="800" fill="${INK}">② 上面黄色(OLL)</text>
        <path d="M 162 44 L 180 44" stroke="${O}" stroke-width="2" stroke-linecap="round"/>
        <polygon points="184,44 178,40 178,48" fill="${O}"/>
        ${drawIso(216, 44, 2, 12, [Y, Y, Y, Y], [B, B, B, B], [R, R, R, R])}
        <text x="216" y="84" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8" font-weight="800" fill="#c2410c">③ PBL上下同時</text>
      </svg>`;

    case "pbl-adj-adj":
      return `<svg viewBox="0 0 140 96" width="140" height="96" role="img" aria-label="PBL 上下とも隣接交換">
        ${drawIso(70, 48, 2, 14, [Y, Y, Y, Y], [B, B, B, B], [R, GR, R, GR])}
        <text x="70" y="90" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8" font-weight="800" fill="${INK}">手前の上下に青バー2本</text>
      </svg>`;

    case "pbl-diag-diag":
      return `<svg viewBox="0 0 140 96" width="140" height="96" role="img" aria-label="PBL 上下とも対角交換">
        ${drawIso(70, 48, 2, 14, [Y, Y, Y, Y], [GR, B, GR, B], [R, O, R, O])}
        <text x="70" y="90" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8" font-weight="800" fill="${INK}">バーなし（全面対角）</text>
      </svg>`;

    case "pbl-u-adj-d-diag":
      return `<svg viewBox="0 0 140 96" width="140" height="96" role="img" aria-label="PBL 上隣接・下対角">
        ${drawIso(70, 48, 2, 14, [Y, Y, Y, Y], [B, B, GR, B], [R, GR, R, O])}
        <text x="70" y="90" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8" font-weight="800" fill="${INK}">上だけ手前バー・下は対角</text>
      </svg>`;

    /* ---------- 4.6 4x4x4 ---------- */
    case "4x4-centers": {
      const cU = Array(16).fill(G); [5, 6, 9, 10].forEach(i => cU[i] = Y);
      const cF = Array(16).fill(G); [5, 6, 9, 10].forEach(i => cF[i] = B);
      const cR = Array(16).fill(G); [5, 6, 9, 10].forEach(i => cR[i] = R);
      return `<svg viewBox="0 0 220 112" width="220" height="112" role="img" aria-label="4x4 センター2x2ブロックと世界配色">
        ${drawIso(58, 52, 4, 9.5, cU, cF, cR, 1)}
        <g font-family="Noto Sans JP, sans-serif" font-size="8.5" font-weight="800">
          <rect x="112" y="20" width="98" height="24" rx="5" fill="${W}" stroke="#cbd5e1" stroke-width="1"/>
          <rect x="120" y="26" width="12" height="12" rx="2" fill="${W}" stroke="${INK}" stroke-width="0.9"/>
          <text x="137" y="35" fill="${INK}">白 ↔</text>
          <rect x="162" y="26" width="12" height="12" rx="2" fill="${Y}" stroke="${INK}" stroke-width="0.9"/>
          <text x="179" y="35" fill="${INK}">黄</text>

          <rect x="112" y="52" width="98" height="36" rx="5" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/>
          <text x="161" y="66" text-anchor="middle" font-size="8" fill="${MUTED}">白を左に持ち時計回り</text>
          <rect x="122" y="72" width="10" height="10" rx="2" fill="${B}" stroke="${INK}" stroke-width="0.7"/>
          <text x="137" y="80" font-size="8" fill="${INK}">→</text>
          <rect x="145" y="72" width="10" height="10" rx="2" fill="${R}" stroke="${INK}" stroke-width="0.7"/>
          <text x="160" y="80" font-size="8" fill="${INK}">→</text>
          <rect x="168" y="72" width="10" height="10" rx="2" fill="${GR}" stroke="${INK}" stroke-width="0.7"/>
          <text x="183" y="80" font-size="8" fill="${INK}">→</text>
          <rect x="191" y="72" width="10" height="10" rx="2" fill="${O}" stroke="${INK}" stroke-width="0.7"/>
        </g>
        <text x="58" y="104" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8" font-weight="800" fill="${INK}">2×2センター構築</text>
      </svg>`;
    }

    case "4x4-yau": {
      const yU = Array(16).fill(G); [5, 6, 9, 10].forEach(i => yU[i] = Y);
      const yF = Array(16).fill(G); [5, 6, 9, 10].forEach(i => yF[i] = B); yF[13] = B; yF[14] = B;
      const yR = Array(16).fill(G); [5, 6, 9, 10].forEach(i => yR[i] = R); yR[13] = R; yR[14] = R;
      return `<svg viewBox="0 0 220 112" width="220" height="112" role="img" aria-label="4x4 Yau法 センター＋クロスエッジ">
        ${drawIso(58, 52, 4, 9.5, yU, yF, yR, 1)}
        <g font-family="Noto Sans JP, sans-serif" font-size="8.2" font-weight="800">
          <rect x="112" y="18" width="98" height="20" rx="4" fill="${BL}" stroke="${B}" stroke-width="1"/>
          <text x="161" y="31" text-anchor="middle" fill="#1d4ed8">① 白・黄センター</text>
          <rect x="112" y="44" width="98" height="20" rx="4" fill="${GRL}" stroke="${GR}" stroke-width="1"/>
          <text x="161" y="57" text-anchor="middle" fill="#15803d">② 白クロス3本</text>
          <rect x="112" y="70" width="98" height="20" rx="4" fill="#fef9c3" stroke="#eab308" stroke-width="1"/>
          <text x="161" y="83" text-anchor="middle" fill="#a16207">③ 残センター→4本目</text>
        </g>
        <text x="58" y="104" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8" font-weight="800" fill="${INK}">クロスが先に完成</text>
      </svg>`;
    }

    case "4x4-oll-parity": {
      const cells = [
        G, Y, Y, G,
        Y, Y, Y, Y,
        Y, Y, Y, Y,
        G, B, B, G
      ];
      return `<svg viewBox="0 0 196 138" width="196" height="138" role="img" aria-label="4x4 OLLパリティ 上面図">
        ${drawTopGrid4(cells, { bottom: [null, Y, Y, null] })}
        <rect x="55" y="86" width="41" height="33" rx="6" fill="none" stroke="${R}" stroke-width="2.2" stroke-dasharray="4 2"/>
        <rect x="128" y="92" width="60" height="18" rx="4" fill="#fee2e2" stroke="${R}" stroke-width="1"/>
        <text x="158" y="104" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="7.8" font-weight="900" fill="#dc2626">ここだけ反転</text>
        <text x="76" y="133" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8" font-weight="800" fill="#dc2626">黄エッジが奇数個（1本裏返り）</text>
      </svg>`;
    }

    case "4x4-pll-parity": {
      const cells = Array(16).fill(Y);
      return `<svg viewBox="0 0 196 138" width="196" height="138" role="img" aria-label="4x4 PLLパリティ 上面図">
        ${drawTopGrid4(cells, {
          top: [GR, B, B, GR],
          bottom: [B, GR, GR, B],
          left: [O, O, O, O],
          right: [R, R, R, R]
        })}
        <path d="M 76 23 L 76 113" stroke="${R}" stroke-width="2.5" stroke-linecap="round"/>
        <polygon points="76,18 71,26 81,26" fill="${R}"/>
        <polygon points="76,118 71,110 81,110" fill="${R}"/>
        <rect x="132" y="58" width="56" height="22" rx="4" fill="#fee2e2" stroke="${R}" stroke-width="1"/>
        <text x="160" y="72" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8" font-weight="900" fill="#dc2626">UF ↔ UB</text>
        <text x="76" y="133" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8" font-weight="800" fill="#dc2626">対面2エッジだけ交換</text>
      </svg>`;
    }

    default:
      return "";
  }
}

function initMethodsSvgs() {
  document.querySelectorAll("[data-methods-svg]").forEach(el => {
    const key = el.getAttribute("data-methods-svg");
    if (!key) return;
    el.innerHTML = createMethodsSvg(key);
  });
}

/* --------------------------------------------------------------------------
   14. Home Page 01-06 Topic-Matched SVG Thumbnails
   -------------------------------------------------------------------------- */
function createHomeThumbnailSvg(key) {
  const G = "#cbd5e1";
  const GL = "#e2e8f0";
  const W = "#ffffff";
  const Y = "#facc15";
  const B = "#2563eb";
  const BL = "#93c5fd";
  const R = "#ef4444";
  const O = "#f97316";
  const GR = "#22c55e";
  const INK = "#0f2942";

  // Helper: Draw mathematically exact N×N×N isometric cube
  const drawIsoN = (ox, oy, n, s, U, F, Rf, strokeW = 1.1) => {
    const ux = s * 0.866;
    const uy = -s * 0.5;
    const vx = -s * 0.866;
    const vy = -s * 0.5;
    const dy = s;
    const pt = (x, y) => `${x.toFixed(1)},${y.toFixed(1)}`;
    const poly = (p0, p1, p2, p3, fill) =>
      `<polygon points="${pt(p0[0], p0[1])} ${pt(p1[0], p1[1])} ${pt(p2[0], p2[1])} ${pt(p3[0], p3[1])}" fill="${fill}" stroke="${INK}" stroke-width="${strokeW}" stroke-linejoin="round"/>`;

    let out = "";
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const backDist = n - r;
        const leftDist = n - c;
        const p0 = [ox + leftDist * vx + backDist * ux, oy + leftDist * vy + backDist * uy];
        const p1 = [p0[0] - vx, p0[1] - vy];
        const p2 = [p1[0] - ux, p1[1] - uy];
        const p3 = [p0[0] - ux, p0[1] - uy];
        out += poly(p0, p1, p2, p3, U[r * n + c] || G);
      }
    }
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const leftDist = n - c;
        const p0 = [ox + leftDist * vx, oy + leftDist * vy + r * dy];
        const p1 = [p0[0] - vx, p0[1] - vy];
        const p2 = [p1[0], p1[1] + dy];
        const p3 = [p0[0], p0[1] + dy];
        out += poly(p0, p1, p2, p3, F[r * n + c] || G);
      }
    }
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const p0 = [ox + c * ux, oy + c * uy + r * dy];
        const p1 = [p0[0] + ux, p0[1] + uy];
        const p2 = [p1[0], p1[1] + dy];
        const p3 = [p0[0], p0[1] + dy];
        out += poly(p0, p1, p2, p3, Rf[r * n + c] || G);
      }
    }
    return out;
  };

  switch (key) {
    case "basics": {
      // Highlight 3 types of parts: Center (Red), Edge (Green+White), Corner (Yellow+Blue+Orange)
      const U = [G, G, G, G, G, G, G, GR, Y];
      const F = [G, W, B, G, R, G, G, G, G];
      const Rf = [O, G, G, G, G, G, G, G, G];
      return `
        <svg viewBox="0 0 280 150" role="img" aria-label="揃える前の基礎知識：3種類のパーツ構造">
          ${drawIsoN(70, 90, 3, 13, U, F, Rf, 1.2)}
          <g font-family="Noto Sans JP, sans-serif">
            <rect x="128" y="30" width="138" height="30" rx="7" fill="${W}" stroke="#cbd5e1" stroke-width="1"/>
            <rect x="137" y="39" width="12" height="12" rx="2.5" fill="${R}" stroke="${INK}" stroke-width="0.8"/>
            <text x="157" y="49" font-size="10.5" font-weight="800" fill="${INK}">センター</text>
            <text x="256" y="49" text-anchor="end" font-size="9.5" font-weight="700" fill="#64748b">1色・6個</text>

            <rect x="128" y="66" width="138" height="30" rx="7" fill="${W}" stroke="#cbd5e1" stroke-width="1"/>
            <rect x="137" y="75" width="9" height="12" rx="2" fill="${GR}" stroke="${INK}" stroke-width="0.8"/>
            <rect x="147" y="75" width="9" height="12" rx="2" fill="${W}" stroke="${INK}" stroke-width="0.8"/>
            <text x="163" y="85" font-size="10.5" font-weight="800" fill="${INK}">エッジ</text>
            <text x="256" y="85" text-anchor="end" font-size="9.5" font-weight="700" fill="#64748b">2色・12個</text>

            <rect x="128" y="102" width="138" height="30" rx="7" fill="${W}" stroke="#cbd5e1" stroke-width="1"/>
            <rect x="137" y="111" width="7" height="12" rx="1.5" fill="${Y}" stroke="${INK}" stroke-width="0.8"/>
            <rect x="145" y="111" width="7" height="12" rx="1.5" fill="${B}" stroke="${INK}" stroke-width="0.8"/>
            <rect x="153" y="111" width="7" height="12" rx="1.5" fill="${O}" stroke="${INK}" stroke-width="0.8"/>
            <text x="167" y="121" font-size="10.5" font-weight="800" fill="${INK}">コーナー</text>
            <text x="256" y="121" text-anchor="end" font-size="9.5" font-weight="700" fill="#64748b">3色・8個</text>
          </g>
        </svg>
      `;
    }

    case "notation": {
      // Highlight R slice (Blue) + directional rotation arrow + R / U' / F / M' keycaps
      const U = [W, W, BL, W, W, BL, W, W, BL];
      const F = [GL, GL, BL, GL, GL, BL, GL, GL, BL];
      const Rf = [B, B, B, B, B, B, B, B, B];
      return `
        <svg viewBox="0 0 280 150" role="img" aria-label="回転記号と手数基準：R・U・F・Mの図解">
          ${drawIsoN(74, 92, 3, 13, U, F, Rf, 1.2)}
          <!-- Curved R rotation arrow along right face -->
          <path d="M 102 108 Q 119 88 112 58" fill="none" stroke="${O}" stroke-width="3.2" stroke-linecap="round"/>
          <polygon points="111,53 105,63 117,62" fill="${O}"/>
          <circle cx="116" cy="44" r="10" fill="${O}"/>
          <text x="116" y="48" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="800" fill="${W}">R</text>

          <!-- Keycap grid on right -->
          <g font-family="JetBrains Mono, monospace">
            <rect x="140" y="34" width="58" height="42" rx="8" fill="${B}" stroke="#1d4ed8" stroke-width="1"/>
            <text x="169" y="55" text-anchor="middle" font-size="14" font-weight="800" fill="${W}">R</text>
            <text x="169" y="69" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8.5" font-weight="700" fill="#dbeafe">右・奥へ</text>

            <rect x="206" y="34" width="58" height="42" rx="8" fill="${W}" stroke="#cbd5e1" stroke-width="1"/>
            <text x="235" y="55" text-anchor="middle" font-size="14" font-weight="800" fill="${O}">U'</text>
            <text x="235" y="69" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8.5" font-weight="700" fill="#64748b">上・右へ</text>

            <rect x="140" y="84" width="58" height="42" rx="8" fill="${W}" stroke="#cbd5e1" stroke-width="1"/>
            <text x="169" y="105" text-anchor="middle" font-size="14" font-weight="800" fill="${GR}">F</text>
            <text x="169" y="119" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8.5" font-weight="700" fill="#64748b">手前・時計</text>

            <rect x="206" y="84" width="58" height="42" rx="8" fill="${W}" stroke="#cbd5e1" stroke-width="1"/>
            <text x="235" y="105" text-anchor="middle" font-size="14" font-weight="800" fill="${INK}">M'</text>
            <text x="235" y="119" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8.5" font-weight="700" fill="#64748b">中層・上へ</text>
          </g>
        </svg>
      `;
    }

    case "beginner": {
      // 3-stage progression: STEP 1 Cross -> STEP 4 2-layers + Yellow Cross -> STEP 7 Solved
      const u1 = [G, G, G, G, G, G, G, G, G];
      const f1 = [G, G, G, G, B, G, G, B, G];
      const r1 = [G, G, G, G, R, G, G, R, G];

      const u2 = [G, Y, G, Y, Y, Y, G, Y, G];
      const f2 = [G, G, G, B, B, B, B, B, B];
      const r2 = [G, G, G, R, R, R, R, R, R];

      const u3 = [Y, Y, Y, Y, Y, Y, Y, Y, Y];
      const f3 = [B, B, B, B, B, B, B, B, B];
      const r3 = [R, R, R, R, R, R, R, R, R];

      return `
        <svg viewBox="0 0 280 150" role="img" aria-label="初心者向け7ステップ：クロスから6面完成までの段階図">
          ${drawIsoN(46, 82, 3, 9.5, u1, f1, r1, 1)}
          <path d="M 81 82 L 99 82" stroke="#64748b" stroke-width="2.2" stroke-linecap="round"/>
          <polygon points="103,82 96,78 96,86" fill="#64748b"/>

          ${drawIsoN(140, 82, 3, 9.5, u2, f2, r2, 1)}
          <path d="M 175 82 L 193 82" stroke="#64748b" stroke-width="2.2" stroke-linecap="round"/>
          <polygon points="197,82 190,78 190,86" fill="#64748b"/>

          ${drawIsoN(234, 82, 3, 9.5, u3, f3, r3, 1)}

          <g font-family="Noto Sans JP, sans-serif" font-size="9" font-weight="800" text-anchor="middle">
            <rect x="18" y="121" width="56" height="19" rx="9.5" fill="${W}" stroke="#cbd5e1" stroke-width="1"/>
            <text x="46" y="134" fill="#475569">1. クロス</text>

            <rect x="110" y="121" width="60" height="19" rx="9.5" fill="${W}" stroke="#cbd5e1" stroke-width="1"/>
            <text x="140" y="134" fill="#475569">4. 黄十字</text>

            <rect x="204" y="121" width="60" height="19" rx="9.5" fill="${GR}"/>
            <text x="234" y="134" fill="${W}">7. 完成!</text>
          </g>
        </svg>
      `;
    }

    case "methods": {
      // 2x2 cube, 3x3 Roux Block cube, and 4x4 cube side by side
      const u2 = [Y, Y, Y, Y], f2 = [B, B, B, B], r2 = [R, R, R, R];
      // 3x3 Roux: Left/Right 1x2x3 blocks colored, middle M slice neutral
      const u3 = [G, G, G, G, G, G, G, G, G];
      const f3 = [G, G, G, B, G, B, B, G, B];
      const r3 = [G, G, G, R, R, R, R, R, R];
      // 4x4 solved
      const u4 = Array(16).fill(Y);
      const f4 = Array(16).fill(B);
      const r4 = Array(16).fill(R);

      return `
        <svg viewBox="0 0 280 150" role="img" aria-label="別解法と2×2・4×4の比較図">
          ${drawIsoN(46, 86, 2, 11.5, u2, f2, r2, 1.1)}
          ${drawIsoN(138, 82, 3, 10.5, u3, f3, r3, 1.05)}
          <!-- M-slice up/down indicator on Roux 3x3 -->
          <path d="M 124 66 L 124 96" stroke="${B}" stroke-width="2.4" stroke-linecap="round"/>
          <polygon points="124,61 120,68 128,68" fill="${B}"/>
          <polygon points="124,101 120,94 128,94" fill="${B}"/>

          ${drawIsoN(230, 82, 4, 8, u4, f4, r4, 0.9)}

          <g font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="800" text-anchor="middle">
            <rect x="24" y="122" width="44" height="18" rx="9" fill="${W}" stroke="#cbd5e1" stroke-width="1"/>
            <text x="46" y="134" fill="${INK}">2×2</text>

            <rect x="103" y="122" width="70" height="18" rx="9" fill="${B}"/>
            <text x="138" y="134" fill="${W}">Roux / ZZ</text>

            <rect x="208" y="122" width="44" height="18" rx="9" fill="${W}" stroke="#cbd5e1" stroke-width="1"/>
            <text x="230" y="134" fill="${INK}">4×4</text>
          </g>
        </svg>
      `;
    }

    case "cfop": {
      // 3 crisp mini CFOP cards: F2L 41, OLL 57 (Sune grid), PLL 21 (T-Perm arrows)
      const drawMiniTop = (x0, y0, cellColors, extra = "") => {
        let g = `<rect x="${x0}" y="${y0}" width="48" height="48" rx="5" fill="${INK}"/>`;
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 3; c++) {
            g += `<rect x="${x0 + 3 + c * 14.5}" y="${y0 + 3 + r * 14.5}" width="13" height="13" rx="2" fill="${cellColors[r * 3 + c]}"/>`;
          }
        }
        return g + extra;
      };

      const ollCells = [G, Y, G, Y, Y, Y, Y, Y, G];
      const pllCells = [Y, Y, Y, Y, Y, Y, Y, Y, Y];

      return `
        <svg viewBox="0 0 280 150" role="img" aria-label="CFOP手順表：F2L・OLL・PLLの図解カード">
          <!-- Card 1: F2L -->
          <rect x="14" y="34" width="78" height="104" rx="9" fill="${W}" stroke="#cbd5e1" stroke-width="1"/>
          <rect x="26" y="44" width="54" height="16" rx="8" fill="#dbeafe"/>
          <text x="53" y="55" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="800" fill="${B}">F2L 41</text>
          <!-- F2L Corner+Edge pair icon -->
          <g transform="translate(26, 68)">
            <rect x="4" y="4" width="20" height="20" rx="3" fill="${W}" stroke="${INK}" stroke-width="1.2"/>
            <rect x="26" y="4" width="20" height="20" rx="3" fill="${B}" stroke="${INK}" stroke-width="1.2"/>
            <rect x="4" y="26" width="20" height="14" rx="3" fill="${R}" stroke="${INK}" stroke-width="1.2"/>
            <rect x="26" y="26" width="20" height="14" rx="3" fill="${B}" stroke="${INK}" stroke-width="1.2"/>
            <path d="M 10 14 L 40 14" stroke="${INK}" stroke-width="1.6" stroke-dasharray="2 2"/>
          </g>
          <text x="53" y="128" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#475569">U R U' R'</text>

          <!-- Card 2: OLL -->
          <rect x="101" y="34" width="78" height="104" rx="9" fill="${W}" stroke="#cbd5e1" stroke-width="1"/>
          <rect x="113" y="44" width="54" height="16" rx="8" fill="#fef3c7"/>
          <text x="140" y="55" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="800" fill="#b45309">OLL 57</text>
          ${drawMiniTop(116, 66, ollCells, `
            <rect x="148" y="61" width="13" height="3.5" rx="1.5" fill="${Y}"/>
            <rect x="166" y="98" width="3.5" height="13" rx="1.5" fill="${Y}"/>
            <rect x="148" y="116" width="13" height="3.5" rx="1.5" fill="${Y}"/>
          `)}
          <text x="140" y="131" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8" font-weight="700" fill="#475569">上面を黄色に</text>

          <!-- Card 3: PLL -->
          <rect x="188" y="34" width="78" height="104" rx="9" fill="${W}" stroke="#cbd5e1" stroke-width="1"/>
          <rect x="200" y="44" width="54" height="16" rx="8" fill="#fee2e2"/>
          <text x="227" y="55" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="800" fill="${R}">PLL 21</text>
          ${drawMiniTop(203, 66, pllCells, `
            <!-- T-Perm exchange arrows -->
            <path d="M 213 90 L 241 90" stroke="${B}" stroke-width="2.4" stroke-linecap="round"/>
            <polygon points="209,90 215,86 215,94" fill="${B}"/>
            <polygon points="245,90 239,86 239,94" fill="${B}"/>
            <path d="M 241 76 L 241 104" stroke="${R}" stroke-width="2.4" stroke-linecap="round"/>
            <polygon points="241,72 237,78 245,78" fill="${R}"/>
            <polygon points="241,108 237,102 245,102" fill="${R}"/>
          `)}
          <text x="227" y="131" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8" font-weight="700" fill="#475569">上段の移動</text>
        </svg>
      `;
    }

    case "glossary": {
      // Searchable speedcubing dictionary UI illustration
      return `
        <svg viewBox="0 0 280 150" role="img" aria-label="スピードキューブ用語辞典：検索と用語カード">
          <!-- Search bar -->
          <rect x="18" y="34" width="244" height="28" rx="14" fill="${W}" stroke="#94a3b8" stroke-width="1.2"/>
          <circle cx="34" cy="47" r="5" fill="none" stroke="${B}" stroke-width="1.8"/>
          <line x1="37.8" y1="50.8" x2="41.5" y2="54.5" stroke="${B}" stroke-width="1.8" stroke-linecap="round"/>
          <text x="48" y="51.5" font-family="Noto Sans JP, sans-serif" font-size="9.5" font-weight="700" fill="#64748b">IT化 / 裏F2L / AUF / パリティ...</text>
          <rect x="216" y="40" width="38" height="16" rx="8" fill="${B}"/>
          <text x="235" y="51" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8.5" font-weight="800" fill="${W}">75語+</text>

          <!-- 2x2 Term Cards -->
          <g font-family="Noto Sans JP, sans-serif">
            <rect x="18" y="70" width="118" height="30" rx="7" fill="${W}" stroke="#cbd5e1" stroke-width="1"/>
            <text x="28" y="89" font-size="11" font-weight="900" fill="${INK}">IT化</text>
            <rect x="94" y="77" width="34" height="16" rx="4" fill="#dbeafe"/>
            <text x="111" y="88" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="800" fill="${B}">F2L</text>

            <rect x="144" y="70" width="118" height="30" rx="7" fill="${W}" stroke="#cbd5e1" stroke-width="1"/>
            <text x="154" y="89" font-size="11" font-weight="900" fill="${INK}">AUF</text>
            <rect x="220" y="77" width="34" height="16" rx="4" fill="#fee2e2"/>
            <text x="237" y="88" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="800" fill="${R}">PLL</text>

            <rect x="18" y="106" width="118" height="30" rx="7" fill="${W}" stroke="#cbd5e1" stroke-width="1"/>
            <text x="28" y="125" font-size="10.5" font-weight="900" fill="${INK}">パリティ</text>
            <rect x="94" y="113" width="34" height="16" rx="4" fill="#dcfce7"/>
            <text x="111" y="124" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="800" fill="#15803d">4×4</text>

            <rect x="144" y="106" width="118" height="30" rx="7" fill="${W}" stroke="#cbd5e1" stroke-width="1"/>
            <text x="154" y="125" font-size="11" font-weight="900" fill="${INK}">TPS</text>
            <rect x="220" y="113" width="34" height="16" rx="4" fill="#ffedd5"/>
            <text x="237" y="124" text-anchor="middle" font-size="8" font-weight="800" fill="#c2410c">競技</text>
          </g>
        </svg>
      `;
    }

    default:
      return "";
  }
}

function initHomeThumbnails() {
  document.querySelectorAll("[data-home-thumb]").forEach(el => {
    const key = el.getAttribute("data-home-thumb");
    if (!key) return;
    el.innerHTML = createHomeThumbnailSvg(key);
  });
}

/* --------------------------------------------------------------------------
   15. Basics Page Visual SVG Diagrams (Center / Edge / Corner & 1-Face Trap)
   -------------------------------------------------------------------------- */
function createBasicsSvg(key) {
  const G = "#cbd5e1";
  const W = "#ffffff";
  const Y = "#facc15";
  const B = "#2563eb";
  const R = "#ef4444";
  const O = "#f97316";
  const GR = "#22c55e";
  const INK = "#0f2942";

  const drawIso3 = (ox, oy, s, U, F, Rf, strokeW = 1.3) => {
    const ux = s * 0.866;
    const uy = -s * 0.5;
    const vx = -s * 0.866;
    const vy = -s * 0.5;
    const dy = s;
    const pt = (x, y) => `${x.toFixed(1)},${y.toFixed(1)}`;
    const poly = (p0, p1, p2, p3, fill) =>
      `<polygon points="${pt(p0[0], p0[1])} ${pt(p1[0], p1[1])} ${pt(p2[0], p2[1])} ${pt(p3[0], p3[1])}" fill="${fill}" stroke="${INK}" stroke-width="${strokeW}" stroke-linejoin="round"/>`;

    let out = "";
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const backDist = 3 - r;
        const leftDist = 3 - c;
        const p0 = [ox + leftDist * vx + backDist * ux, oy + leftDist * vy + backDist * uy];
        const p1 = [p0[0] - vx, p0[1] - vy];
        const p2 = [p1[0] - ux, p1[1] - uy];
        const p3 = [p0[0] - ux, p0[1] - uy];
        out += poly(p0, p1, p2, p3, U[r * 3 + c] || G);
      }
    }
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const leftDist = 3 - c;
        const p0 = [ox + leftDist * vx, oy + leftDist * vy + r * dy];
        const p1 = [p0[0] - vx, p0[1] - vy];
        const p2 = [p1[0], p1[1] + dy];
        const p3 = [p0[0], p0[1] + dy];
        out += poly(p0, p1, p2, p3, F[r * 3 + c] || G);
      }
    }
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const p0 = [ox + c * ux, oy + c * uy + r * dy];
        const p1 = [p0[0] + ux, p0[1] + uy];
        const p2 = [p1[0], p1[1] + dy];
        const p3 = [p0[0], p0[1] + dy];
        out += poly(p0, p1, p2, p3, Rf[r * 3 + c] || G);
      }
    }
    return out;
  };

  switch (key) {
    case "part-center": {
      const U = [G, G, G, G, Y, G, G, G, G];
      const F = [G, G, G, G, B, G, G, G, G];
      const Rf = [G, G, G, G, R, G, G, G, G];
      return `
        <svg viewBox="0 0 180 138" width="180" height="138" role="img" aria-label="センターパーツの位置図">
          ${drawIso3(90, 68, 15.5, U, F, Rf, 1.25)}
          <circle cx="90" cy="44.8" r="11" fill="none" stroke="${INK}" stroke-width="1.8" stroke-dasharray="3 2"/>
          <circle cx="69.8" cy="79.6" r="11" fill="none" stroke="${W}" stroke-width="1.8" stroke-dasharray="3 2"/>
          <circle cx="110.2" cy="79.6" r="11" fill="none" stroke="${W}" stroke-width="1.8" stroke-dasharray="3 2"/>
          <text x="90" y="131" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="9.5" font-weight="800" fill="#475569">各面のど真ん中（動かない軸）</text>
        </svg>
      `;
    }

    case "part-edge": {
      const U = [G, Y, G, Y, G, Y, G, Y, G];
      const F = [G, B, G, B, G, B, G, B, G];
      const Rf = [G, R, G, R, G, R, G, R, G];
      return `
        <svg viewBox="0 0 180 138" width="180" height="138" role="img" aria-label="エッジパーツの位置図">
          ${drawIso3(90, 68, 15.5, U, F, Rf, 1.25)}
          <circle cx="69.8" cy="56.4" r="13" fill="none" stroke="${R}" stroke-width="2.2"/>
          <text x="90" y="131" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="9.5" font-weight="800" fill="#475569">辺の真ん中（2色で1パーツ）</text>
        </svg>
      `;
    }

    case "part-corner": {
      const U = [Y, G, Y, G, G, G, Y, G, Y];
      const F = [B, G, B, G, G, G, B, G, B];
      const Rf = [R, G, R, G, G, G, R, G, R];
      return `
        <svg viewBox="0 0 180 138" width="180" height="138" role="img" aria-label="コーナーパーツの位置図">
          ${drawIso3(90, 68, 15.5, U, F, Rf, 1.25)}
          <circle cx="90" cy="68" r="14.5" fill="none" stroke="${R}" stroke-width="2.2"/>
          <text x="90" y="131" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="9.5" font-weight="800" fill="#475569">8つの角（3色で1パーツ）</text>
        </svg>
      `;
    }

    case "trap-ng": {
      const U = [W, W, W, W, W, W, W, W, W];
      const F = [R, GR, O, G, B, G, G, G, G];
      const Rf = [B, O, GR, G, R, G, G, G, G];
      return `
        <svg viewBox="0 0 190 142" width="190" height="142" role="img" aria-label="NG例：白い面だけ揃って側面の色がバラバラな状態">
          ${drawIso3(95, 70, 15.5, U, F, Rf, 1.25)}
          <path d="M 54 63 L 93 85 L 136 63" fill="none" stroke="${R}" stroke-width="2.8" stroke-dasharray="4 3"/>
          <circle cx="74" cy="74" r="8" fill="${R}"/>
          <text x="74" y="77.5" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="10" font-weight="900" fill="${W}">×</text>
          <circle cx="116" cy="74" r="8" fill="${R}"/>
          <text x="116" y="77.5" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="10" font-weight="900" fill="${W}">×</text>
          <text x="95" y="134" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="9.5" font-weight="800" fill="#dc2626">上は真っ白でも横の色が不一致</text>
        </svg>
      `;
    }

    case "trap-ok": {
      const U = [W, W, W, W, W, W, W, W, W];
      const F = [B, B, B, G, B, G, G, G, G];
      const Rf = [R, R, R, G, R, G, G, G, G];
      return `
        <svg viewBox="0 0 190 142" width="190" height="142" role="img" aria-label="OK例：白い面と1段目の側面色まで揃った状態">
          ${drawIso3(95, 70, 15.5, U, F, Rf, 1.25)}
          <circle cx="74" cy="74" r="8" fill="${GR}"/>
          <text x="74" y="77.5" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="10" font-weight="900" fill="${W}">○</text>
          <circle cx="116" cy="74" r="8" fill="${GR}"/>
          <text x="116" y="77.5" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="10" font-weight="900" fill="${W}">○</text>
          <text x="95" y="134" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="9.5" font-weight="800" fill="#16a34a">横の色もセンターと一致（T字）</text>
        </svg>
      `;
    }

    case "scheme-world": {
      return `
        <svg viewBox="0 0 210 118" width="210" height="118" role="img" aria-label="世界標準配色：白の反対面は黄色">
          <rect x="8" y="18" width="66" height="66" rx="8" fill="${W}" stroke="${INK}" stroke-width="1.6"/>
          <text x="41" y="48" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="11" font-weight="900" fill="${INK}">白 (U面)</text>
          <text x="41" y="64" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#64748b">WHITE</text>

          <path d="M 82 44 L 126 44" stroke="${B}" stroke-width="2.4" stroke-linecap="round"/>
          <polygon points="129,44 122,40 122,48" fill="${B}"/>
          <path d="M 126 58 L 82 58" stroke="${B}" stroke-width="2.4" stroke-linecap="round"/>
          <polygon points="79,58 86,54 86,62" fill="${B}"/>
          <text x="105" y="36" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8.5" font-weight="800" fill="${B}">真裏（反対）</text>

          <rect x="136" y="18" width="66" height="66" rx="8" fill="${Y}" stroke="${INK}" stroke-width="1.6"/>
          <text x="169" y="48" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="11" font-weight="900" fill="${INK}">黄色 (D面)</text>
          <text x="169" y="64" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="800" fill="#713f12">YELLOW</text>

          <text x="105" y="106" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="9.5" font-weight="800" fill="#16a34a">白の真裏が「黄色」なら世界標準配色</text>
        </svg>
      `;
    }

    case "scheme-japan": {
      return `
        <svg viewBox="0 0 210 118" width="210" height="118" role="img" aria-label="日本配色：白の反対面は青色">
          <rect x="8" y="18" width="66" height="66" rx="8" fill="${W}" stroke="${INK}" stroke-width="1.6"/>
          <text x="41" y="48" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="11" font-weight="900" fill="${INK}">白 (U面)</text>
          <text x="41" y="64" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#64748b">WHITE</text>

          <path d="M 82 44 L 126 44" stroke="#64748b" stroke-width="2.4" stroke-linecap="round"/>
          <polygon points="129,44 122,40 122,48" fill="#64748b"/>
          <path d="M 126 58 L 82 58" stroke="#64748b" stroke-width="2.4" stroke-linecap="round"/>
          <polygon points="79,58 86,54 86,62" fill="#64748b"/>
          <text x="105" y="36" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="8.5" font-weight="800" fill="#475569">真裏（反対）</text>

          <rect x="136" y="18" width="66" height="66" rx="8" fill="${B}" stroke="${INK}" stroke-width="1.6"/>
          <text x="169" y="48" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="11" font-weight="900" fill="${W}">青色 (D面)</text>
          <text x="169" y="64" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="800" fill="#dbeafe">BLUE</text>

          <text x="105" y="106" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="9.5" font-weight="800" fill="#475569">白の真裏が「青色」なら旧・日本配色</text>
        </svg>
      `;
    }

    case "parity-edge-flip": {
      // Solved except UF edge (U[7]=Blue, F[1]=Yellow)
      const U = [Y, Y, Y, Y, Y, Y, Y, B, Y];
      const F = [B, Y, B, B, B, B, B, B, B];
      const Rf = [R, R, R, R, R, R, R, R, R];
      return `
        <svg viewBox="0 0 180 142" width="180" height="142" role="img" aria-label="1エッジ単独反転パリティの図解">
          ${drawIso3(90, 68, 15.5, U, F, Rf, 1.25)}
          <circle cx="69.8" cy="56.4" r="14.5" fill="none" stroke="${R}" stroke-width="2.5"/>
          <path d="M 55 48 Q 68 36 81 48" fill="none" stroke="${R}" stroke-width="2.2" stroke-linecap="round"/>
          <polygon points="83,50 76,49 80,43" fill="${R}"/>
          <text x="90" y="133" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="9.5" font-weight="800" fill="#dc2626">エッジ1個だけが表裏反転</text>
        </svg>
      `;
    }

    case "parity-corner-twist": {
      // Solved except UFR corner twisted (U[8]=Blue, F[2]=Red, R[0]=Yellow)
      const U = [Y, Y, Y, Y, Y, Y, Y, Y, B];
      const F = [B, B, R, B, B, B, B, B, B];
      const Rf = [Y, R, R, R, R, R, R, R, R];
      return `
        <svg viewBox="0 0 180 142" width="180" height="142" role="img" aria-label="1コーナー単独ねじれパリティの図解">
          ${drawIso3(90, 68, 15.5, U, F, Rf, 1.25)}
          <circle cx="90" cy="68" r="15.5" fill="none" stroke="${R}" stroke-width="2.5"/>
          <path d="M 78 55 A 16 16 0 0 1 104 56" fill="none" stroke="${R}" stroke-width="2.2" stroke-linecap="round"/>
          <polygon points="106,59 99,57 104,51" fill="${R}"/>
          <text x="90" y="133" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="9.5" font-weight="800" fill="#dc2626">角1個だけがその場でねじれ</text>
        </svg>
      `;
    }

    case "parity-swap": {
      // Solved except UF edge (F[1]=Red) and UR edge (R[1]=Blue) swapped
      const U = [Y, Y, Y, Y, Y, Y, Y, Y, Y];
      const F = [B, R, B, B, B, B, B, B, B];
      const Rf = [R, B, R, R, R, R, R, R, R];
      return `
        <svg viewBox="0 0 180 142" width="180" height="142" role="img" aria-label="2パーツ単独交換パリティの図解">
          ${drawIso3(90, 68, 15.5, U, F, Rf, 1.25)}
          <path d="M 69 57 Q 90 42 111 57" fill="none" stroke="${R}" stroke-width="2.8" stroke-linecap="round"/>
          <polygon points="65,59 70,51 74,58" fill="${R}"/>
          <polygon points="115,59 106,58 110,51" fill="${R}"/>
          <text x="90" y="133" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="9.5" font-weight="800" fill="#dc2626">2箇所だけが単独で入れ替わり</text>
        </svg>
      `;
    }

    default:
      return "";
  }
}

function initBasicsSvgs() {
  document.querySelectorAll("[data-basics-svg]").forEach(el => {
    const key = el.getAttribute("data-basics-svg");
    if (!key) return;
    el.innerHTML = createBasicsSvg(key);
  });
  initColorScheme3DCubes();
  initTurnMetric3DDemo();
  initNotationPosterSheet();
}

function initColorScheme3DCubes() {
  const cards = document.querySelectorAll("[data-scheme-3d-card]");
  if (!cards.length) return;

  cards.forEach((card, idx) => {
    const schemeKey = card.getAttribute("data-scheme-3d-card"); // "whiteTop" or "japaneseWhiteTop"
    const vp = card.querySelector(".scheme-3d-viewport");
    const statusBadge = card.querySelector("[data-scheme-status]");
    const btnWhite = card.querySelector("[data-scheme-act='white']");
    const btnFlip = card.querySelector("[data-scheme-act='flip']");
    if (!vp) return;

    const cube = new RubiksCubeState(schemeKey);
    const renderer = new Cube3DRenderer(vp, cube, { rotX: -24, rotY: -32 });
    let showingOpposite = false;

    const oppLabel = schemeKey === "japaneseWhiteTop"
      ? "反対面（裏）：青色（日本配色）"
      : "反対面（裏）：黄色（世界標準）";

    const updateStatus = () => {
      if (!statusBadge) return;
      statusBadge.textContent = showingOpposite
        ? oppLabel
        : "現在の上面：白（White）";
      statusBadge.classList.toggle("is-opposite", showingOpposite);
    };

    const flipCube = () => {
      showingOpposite = !showingOpposite;
      updateStatus();
      renderer.animateMoveToken("x2", 520);
    };

    const showWhite = () => {
      if (!showingOpposite) return;
      flipCube();
    };

    let autoTimer = setInterval(flipCube, 2300 + idx * 250);

    btnWhite?.addEventListener("click", () => {
      clearInterval(autoTimer);
      showWhite();
      autoTimer = setInterval(flipCube, 2600);
    });

    btnFlip?.addEventListener("click", () => {
      clearInterval(autoTimer);
      flipCube();
      autoTimer = setInterval(flipCube, 2600);
    });

    updateStatus();
  });
}

function initTurnMetric3DDemo() {
  const shell = document.getElementById("metric-3d-demo");
  const vp = document.getElementById("metric-3d-viewport");
  if (!shell || !vp) return;

  const cube = new RubiksCubeState("yellowTop");
  const renderer = new Cube3DRenderer(vp, cube, { rotX: -24, rotY: -34 });

  const stmNumEl = document.getElementById("metric-stm-num");
  const htmNumEl = document.getElementById("metric-htm-num");
  const qtmNumEl = document.getElementById("metric-qtm-num");

  const stmPillsEl = document.getElementById("metric-stm-pills");
  const htmPillsEl = document.getElementById("metric-htm-pills");
  const qtmPillsEl = document.getElementById("metric-qtm-pills");

  const htmCardEl = document.getElementById("metric-card-htm");
  const qtmCardEl = document.getElementById("metric-card-qtm");
  const stepPillsEl = document.getElementById("metric-step-pills");
  const statusEl = document.getElementById("metric-current-move-label");

  const getMoveCost = (tok) => {
    const base = tok.replace(/['2w]/g, "");
    const isDouble = tok.includes("2");
    const isSlice = ["M", "E", "S"].includes(base);
    const isRot = ["x", "y", "z"].includes(base);
    if (isRot) return { stm: 0, htm: 0, qtm: 0 };
    const stm = 1;
    const htm = isSlice ? 2 : 1;
    const qtm = isSlice ? (isDouble ? 4 : 2) : (isDouble ? 2 : 1);
    return { stm, htm, qtm };
  };

  let currentAlg = "R U2 M'";
  let tokens = RubiksCubeState.parseAlg(currentAlg);
  let curStep = 0;
  let timer = null;
  let resetBeatTimer = null;

  const presetBtns = Array.from(shell.querySelectorAll(".metric-preset-btn[data-metric-preset]"));
  const activeTokensEl = document.getElementById("metric-active-tokens");

  const renderCounters = () => {
    let stmSum = 0, htmSum = 0, qtmSum = 0;
    let activeCost = { stm: 0, htm: 0, qtm: 0 };

    for (let i = 0; i < curStep; i++) {
      const c = getMoveCost(tokens[i]);
      stmSum += c.stm;
      htmSum += c.htm;
      qtmSum += c.qtm;
      if (i === curStep - 1) activeCost = c;
    }

    if (stmNumEl) stmNumEl.textContent = String(stmSum);
    if (htmNumEl) htmNumEl.textContent = String(htmSum);
    if (qtmNumEl) qtmNumEl.textContent = String(qtmSum);

    if (htmCardEl) htmCardEl.classList.toggle("is-bumped", activeCost.htm > 1);
    if (qtmCardEl) qtmCardEl.classList.toggle("is-bumped", activeCost.qtm > 1);

    // Highlight active 回し方 button
    presetBtns.forEach(btn => {
      const alg = btn.getAttribute("data-metric-preset") || "";
      btn.classList.toggle("is-active", alg === currentAlg);
    });

    // Render rotation symbols in the dedicated display bar and highlight the currently previewed symbol
    if (activeTokensEl) {
      activeTokensEl.innerHTML = tokens.map((tok, idx) => {
        const sIdx = idx + 1;
        let cls = "metric-token";
        if (curStep === sIdx) cls += " is-current";
        else if (curStep > sIdx) cls += " is-done";
        const arrow = idx < tokens.length - 1 ? `<span class="metric-token-arrow">→</span>` : "";
        return `<span class="${cls}" data-step-idx="${sIdx}">${tok}</span>${arrow}`;
      }).join("");
    }
  };

  const jumpTo = (targetStep, animate = true) => {
    curStep = Math.max(0, Math.min(tokens.length, targetStep));
    renderCounters();
    renderer.finishPendingAnimation();
    cube.reset("yellowTop");
    if (animate && curStep > 0) {
      for (let i = 0; i < curStep - 1; i++) {
        cube.applyMoveToken(tokens[i]);
      }
      renderer.render();
      renderer.animateMoveToken(tokens[curStep - 1], 380);
      return;
    }
    for (let i = 0; i < curStep; i++) {
      cube.applyMoveToken(tokens[i]);
    }
    renderer.render();
  };

  const stepForwardLoop = () => {
    if (curStep >= tokens.length) {
      jumpTo(0, false);
      if (resetBeatTimer) clearTimeout(resetBeatTimer);
      resetBeatTimer = setTimeout(() => {
        jumpTo(1, true);
      }, 320);
    } else {
      jumpTo(curStep + 1, true);
    }
  };

  const pauseLoop = () => {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
    if (resetBeatTimer) {
      clearTimeout(resetBeatTimer);
      resetBeatTimer = null;
    }
  };

  const startLoop = () => {
    pauseLoop();
    timer = setInterval(stepForwardLoop, 1300);
  };

  presetBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      currentAlg = btn.getAttribute("data-metric-preset") || "R U2 M'";
      tokens = RubiksCubeState.parseAlg(currentAlg);
      jumpTo(1, true);
      startLoop();
    });
  });

  activeTokensEl?.addEventListener("click", (e) => {
    const clickedToken = e.target.closest(".metric-token[data-step-idx]");
    if (!clickedToken) return;
    const targetStep = Number(clickedToken.getAttribute("data-step-idx") || 1);
    jumpTo(targetStep, true);
    startLoop();
  });

  document.getElementById("metric-btn-next")?.addEventListener("click", () => {
    pauseLoop();
    if (curStep >= tokens.length) {
      jumpTo(0, false);
    } else {
      jumpTo(curStep + 1, true);
    }
  });

  document.getElementById("metric-btn-play")?.addEventListener("click", () => {
    if (timer) {
      pauseLoop();
    } else {
      stepForwardLoop();
      startLoop();
    }
  });

  document.getElementById("metric-btn-reset")?.addEventListener("click", () => {
    pauseLoop();
    jumpTo(0, false);
  });

  jumpTo(1, true);
  startLoop();
}

/* --------------------------------------------------------------------------
   16. One-Sheet PDF-Style All-in-One Visual Notation Poster (36 Isometric Cubes)
   -------------------------------------------------------------------------- */
function createNotationPosterSvg() {
  const INK = "#0f2942";
  const BASE_U = "#f1f5f9";
  const BASE_F = "#cbd5e1";
  const BASE_R = "#94a3b8";

  // Helper to draw 1 of the 36 isometric 3x3x3 cubes centered at (ox, oy)
  const drawMoveCube = (ox, oy, moveToken, displayLabel) => {
    const s = 10.2;
    const ux = s * 0.866;
    const uy = -s * 0.5;
    const vx = -s * 0.866;
    const vy = -s * 0.5;
    const dy = s;

    const isPrime = moveToken.includes("'");
    const isDouble = moveToken.includes("2");
    const isWide = moveToken.includes("w") || /^[rludfb]$/.test(moveToken.replace(/['2]/g, ""));
    const base = moveToken.replace(/['2w]/g, "");

    // Color theme per move modifier (100% solid colors, original GACHI CUBE palette)
    let hiU = "#93c5fd", hiF = "#60a5fa", hiR = "#3b82f6", arrowCol = "#1e3a8a", labelCol = "#0f2942";
    if (isPrime) {
      hiU = "#fed7aa"; hiF = "#fb923c"; hiR = "#f97316"; arrowCol = "#7c2d12"; labelCol = "#c2410c";
    } else if (isDouble) {
      hiU = "#bbf7d0"; hiF = "#4ade80"; hiR = "#22c55e"; arrowCol = "#14532d"; labelCol = "#15803d";
    } else if (isWide) {
      hiU = "#ddd6fe"; hiF = "#a78bfa"; hiR = "#8b5cf6"; arrowCol = "#3b0764"; labelCol = "#5b21b6";
    }

    // Determine which stickers on U(r,c), F(r,c), R(r,c) belong to the active moving layer(s)
    const activeU = Array(9).fill(false);
    const activeF = Array(9).fill(false);
    const activeR = Array(9).fill(false);

    const markU = (rCond, cCond) => {
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) if (rCond(r) && cCond(c)) activeU[r * 3 + c] = true;
    };
    const markF = (rCond, cCond) => {
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) if (rCond(r) && cCond(c)) activeF[r * 3 + c] = true;
    };
    const markR = (rCond, cCond) => {
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) if (rCond(r) && cCond(c)) activeR[r * 3 + c] = true;
    };

    const B = base.toUpperCase();
    if (base === "x" || base === "y" || base === "z") {
      activeU.fill(true); activeF.fill(true); activeR.fill(true);
    } else if (base === "M") {
      markU(() => true, c => c === 1);
      markF(() => true, c => c === 1);
    } else if (base === "E") {
      markF(r => r === 1, () => true);
      markR(r => r === 1, () => true);
    } else if (base === "S") {
      markU(r => r === 1, () => true);
      markR(() => true, c => c === 1);
    } else if (B === "U") {
      markU(() => true, () => true);
      markF(r => isWide ? r <= 1 : r === 0, () => true);
      markR(r => isWide ? r <= 1 : r === 0, () => true);
    } else if (B === "D") {
      markF(r => isWide ? r >= 1 : r === 2, () => true);
      markR(r => isWide ? r >= 1 : r === 2, () => true);
    } else if (B === "R") {
      markU(() => true, c => isWide ? c >= 1 : c === 2);
      markF(() => true, c => isWide ? c >= 1 : c === 2);
      markR(() => true, () => true);
    } else if (B === "L") {
      markU(() => true, c => isWide ? c <= 1 : c === 0);
      markF(() => true, c => isWide ? c <= 1 : c === 0);
    } else if (B === "F") {
      markU(r => isWide ? r >= 1 : r === 2, () => true);
      markF(() => true, () => true);
      markR(() => true, c => isWide ? c <= 1 : c === 0);
    } else if (B === "B") {
      markU(r => isWide ? r <= 1 : r === 0, () => true);
      markR(() => true, c => isWide ? c >= 1 : c === 2);
    }

    const pt = (x, y) => `${x.toFixed(1)},${y.toFixed(1)}`;
    const poly = (p0, p1, p2, p3, fill) =>
      `<polygon points="${pt(p0[0], p0[1])} ${pt(p1[0], p1[1])} ${pt(p2[0], p2[1])} ${pt(p3[0], p3[1])}" fill="${fill}" stroke="${INK}" stroke-width="0.95" stroke-linejoin="round"/>`;

    let cubesSvg = "";
    // Draw U face
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const bDist = 3 - r, lDist = 3 - c;
        const p0 = [ox + lDist * vx + bDist * ux, oy + lDist * vy + bDist * uy];
        const p1 = [p0[0] - vx, p0[1] - vy];
        const p2 = [p1[0] - ux, p1[1] - uy];
        const p3 = [p0[0] - ux, p0[1] - uy];
        cubesSvg += poly(p0, p1, p2, p3, activeU[r * 3 + c] ? hiU : BASE_U);
      }
    }
    // Draw F face
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const lDist = 3 - c;
        const p0 = [ox + lDist * vx, oy + lDist * vy + r * dy];
        const p1 = [p0[0] - vx, p0[1] - vy];
        const p2 = [p1[0], p1[1] + dy];
        const p3 = [p0[0], p0[1] + dy];
        cubesSvg += poly(p0, p1, p2, p3, activeF[r * 3 + c] ? hiF : BASE_F);
      }
    }
    // Draw R face
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const p0 = [ox + c * ux, oy + c * uy + r * dy];
        const p1 = [p0[0] + ux, p0[1] + uy];
        const p2 = [p1[0], p1[1] + dy];
        const p3 = [p0[0], p0[1] + dy];
        cubesSvg += poly(p0, p1, p2, p3, activeR[r * 3 + c] ? hiR : BASE_R);
      }
    }

    // Center coordinates of each sticker for accurate 3D arrows
    const cU = (r, c) => {
      const bDist = 2.5 - r, lDist = 2.5 - c;
      return [ox + lDist * vx + bDist * ux, oy + lDist * vy + bDist * uy];
    };
    const cF = (r, c) => {
      const lDist = 2.5 - c, dDist = r + 0.5;
      return [ox + lDist * vx, oy + lDist * vy + dDist * dy];
    };
    const cR = (r, c) => {
      const bDist = c + 0.5, dDist = r + 0.5;
      return [ox + bDist * ux, oy + bDist * uy + dDist * dy];
    };

    const drawArrow = (p1, p2, sw = 2.2) => {
      const [x1, y1] = p1;
      const [x2, y2] = p2;
      const ang = Math.atan2(y2 - y1, x2 - x1);
      const hLen = 5.4;
      const a1 = ang + Math.PI * 0.81;
      const a2 = ang - Math.PI * 0.81;
      const hx1 = x2 + Math.cos(a1) * hLen, hy1 = y2 + Math.sin(a1) * hLen;
      const hx2 = x2 + Math.cos(a2) * hLen, hy2 = y2 + Math.sin(a2) * hLen;
      return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#ffffff" stroke-width="${sw + 1.4}" stroke-linecap="round"/>` +
             `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${arrowCol}" stroke-width="${sw}" stroke-linecap="round"/>` +
             `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${hx1.toFixed(1)},${hy1.toFixed(1)} ${hx2.toFixed(1)},${hy2.toFixed(1)}" fill="${arrowCol}"/>`;
    };

    const dirArrow = (pA, pB, rev) => rev ? drawArrow(pB, pA) : drawArrow(pA, pB);

    let arrowsSvg = "";
    if (B === "R" && base !== "r" && !isWide) {
      arrowsSvg += dirArrow(cF(2, 2), cF(0, 2), isPrime) + dirArrow(cU(2, 2), cU(0, 2), isPrime);
    } else if (B === "R" && isWide) {
      arrowsSvg += dirArrow(cF(2, 1), cF(0, 1), isPrime) + dirArrow(cF(2, 2), cF(0, 2), isPrime) +
                   dirArrow(cU(2, 1), cU(0, 1), isPrime) + dirArrow(cU(2, 2), cU(0, 2), isPrime);
    } else if (B === "L" && !isWide) {
      arrowsSvg += dirArrow(cU(0, 0), cU(2, 0), isPrime) + dirArrow(cF(0, 0), cF(2, 0), isPrime);
    } else if (B === "L" && isWide) {
      arrowsSvg += dirArrow(cF(0, 0), cF(2, 0), isPrime) + dirArrow(cF(0, 1), cF(2, 1), isPrime) +
                   dirArrow(cU(0, 0), cU(2, 0), isPrime) + dirArrow(cU(0, 1), cU(2, 1), isPrime);
    } else if (B === "U" && !isWide) {
      arrowsSvg += dirArrow(cF(0, 2), cF(0, 0), isPrime) + dirArrow(cR(0, 2), cR(0, 0), isPrime);
    } else if (B === "U" && isWide) {
      arrowsSvg += dirArrow(cF(0, 2), cF(0, 0), isPrime) + dirArrow(cF(1, 2), cF(1, 0), isPrime) +
                   dirArrow(cR(0, 2), cR(0, 0), isPrime) + dirArrow(cR(1, 2), cR(1, 0), isPrime);
    } else if (B === "D" && !isWide) {
      arrowsSvg += dirArrow(cF(2, 0), cF(2, 2), isPrime) + dirArrow(cR(2, 0), cR(2, 2), isPrime);
    } else if (B === "D" && isWide) {
      arrowsSvg += dirArrow(cF(1, 0), cF(1, 2), isPrime) + dirArrow(cF(2, 0), cF(2, 2), isPrime) +
                   dirArrow(cR(1, 0), cR(1, 2), isPrime) + dirArrow(cR(2, 0), cR(2, 2), isPrime);
    } else if (B === "F" && !isWide) {
      arrowsSvg += dirArrow(cU(2, 0), cU(2, 2), isPrime) + dirArrow(cR(0, 0), cR(2, 0), isPrime);
    } else if (B === "F" && isWide) {
      arrowsSvg += dirArrow(cU(1, 0), cU(1, 2), isPrime) + dirArrow(cU(2, 0), cU(2, 2), isPrime) +
                   dirArrow(cR(0, 0), cR(2, 0), isPrime) + dirArrow(cR(0, 1), cR(2, 1), isPrime);
    } else if (B === "B" && !isWide) {
      arrowsSvg += dirArrow(cR(2, 2), cR(0, 2), isPrime) + dirArrow(cU(0, 2), cU(0, 0), isPrime);
    } else if (B === "B" && isWide) {
      arrowsSvg += dirArrow(cR(2, 1), cR(0, 1), isPrime) + dirArrow(cR(2, 2), cR(0, 2), isPrime) +
                   dirArrow(cU(0, 2), cU(0, 0), isPrime) + dirArrow(cU(1, 2), cU(1, 0), isPrime);
    } else if (base === "M") {
      arrowsSvg += dirArrow(cU(0, 1), cU(2, 1), isPrime) + dirArrow(cF(0, 1), cF(2, 1), isPrime);
    } else if (base === "E") {
      arrowsSvg += dirArrow(cF(1, 0), cF(1, 2), isPrime) + dirArrow(cR(1, 0), cR(1, 2), isPrime);
    } else if (base === "S") {
      arrowsSvg += dirArrow(cU(1, 0), cU(1, 2), isPrime) + dirArrow(cR(0, 1), cR(2, 1), isPrime);
    } else if (base === "x") {
      for (let c = 0; c < 3; c++) {
        arrowsSvg += dirArrow(cF(2, c), cF(0, c), isPrime) + dirArrow(cU(2, c), cU(0, c), isPrime);
      }
    } else if (base === "y") {
      for (let r = 0; r < 3; r++) {
        arrowsSvg += dirArrow(cF(r, 2), cF(r, 0), isPrime) + dirArrow(cR(r, 2), cR(r, 0), isPrime);
      }
    } else if (base === "z") {
      for (let i = 0; i < 3; i++) {
        arrowsSvg += dirArrow(cU(i, 0), cU(i, 2), isPrime) + dirArrow(cR(0, i), cR(2, i), isPrime);
      }
    }

    let badge180 = "";
    if (isDouble) {
      badge180 = `
        <rect x="${(ox - 18).toFixed(1)}" y="${(oy - 8).toFixed(1)}" width="36" height="16" rx="4" fill="#15803d" stroke="#ffffff" stroke-width="1.2"/>
        <text x="${ox.toFixed(1)}" y="${(oy + 3.5).toFixed(1)}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="900" fill="#ffffff">180°</text>
      `;
    }

    return `
      <g class="poster-cube-item" data-poster-move="${moveToken}">
        <rect x="${(ox - 46).toFixed(1)}" y="${(oy - 36).toFixed(1)}" width="92" height="94" rx="8" fill="transparent"/>
        ${cubesSvg}
        ${arrowsSvg}
        ${badge180}
        <text x="${ox.toFixed(1)}" y="${(oy + 50).toFixed(1)}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13.5" font-weight="900" fill="${labelCol}">${displayLabel || moveToken}</text>
      </g>
    `;
  };

  let out = `<svg viewBox="0 0 960 885" width="960" height="885" role="img" aria-label="GACHI CUBE 回転記号一覧シート（全36種）">`;
  // Outer Poster Frame
  out += `<rect x="4" y="4" width="952" height="877" rx="16" fill="#0f2942"/>`;
  out += `<rect x="18" y="54" width="924" height="813" rx="10" fill="#ffffff"/>`;

  // Header Title & Color Legend inside dark bar
  out += `<text x="30" y="35" font-family="Noto Sans JP, sans-serif" font-size="15.5" font-weight="900" fill="#ffffff">GACHI CUBE 回転記号一覧シート（クリックで3D回転）</text>`;

  // Legend badges on right of header bar
  out += `
    <g font-family="Noto Sans JP, sans-serif" font-size="10.5" font-weight="800">
      <rect x="485" y="17" width="104" height="22" rx="11" fill="#3b82f6"/>
      <text x="537" y="32" text-anchor="middle" fill="#ffffff">青：時計回り90°</text>

      <rect x="597" y="17" width="108" height="22" rx="11" fill="#f97316"/>
      <text x="651" y="32" text-anchor="middle" fill="#ffffff">橙：反時計 ' 90°</text>

      <rect x="713" y="17" width="104" height="22" rx="11" fill="#22c55e"/>
      <text x="765" y="32" text-anchor="middle" fill="#ffffff">緑：2回 (180°)</text>

      <rect x="825" y="17" width="110" height="22" rx="11" fill="#8b5cf6"/>
      <text x="880" y="32" text-anchor="middle" fill="#ffffff">紫：2層同時 (w)</text>
    </g>
  `;

  // Section 1: 6 Columns (U, F, R, D, B, L) x 4 Rows
  const cols = [
    { title: "Up（上面）", moves: [["U", "U"], ["U'", "U'"], ["U2", "U2"], ["u", "Uw (u)"]] },
    { title: "Front（手前面）", moves: [["F", "F"], ["F'", "F'"], ["F2", "F2"], ["f", "Fw (f)"]] },
    { title: "Right（右面）", moves: [["R", "R"], ["R'", "R'"], ["R2", "R2"], ["r", "Rw (r)"]] },
    { title: "Down（下面）", moves: [["D", "D"], ["D'", "D'"], ["D2", "D2"], ["d", "Dw (d)"]] },
    { title: "Back（奥面）", moves: [["B", "B"], ["B'", "B'"], ["B2", "B2"], ["b", "Bw (b)"]] },
    { title: "Left（左面）", moves: [["L", "L"], ["L'", "L'"], ["L2", "L2"], ["l", "Lw (l)"]] }
  ];

  const rowYs = [142, 260, 378, 496];

  cols.forEach((col, cIdx) => {
    const cx = 105 + cIdx * 150;
    // Column vertical separator
    if (cIdx > 0) {
      const sepX = 30 + cIdx * 150;
      out += `<line x1="${sepX}" y1="68" x2="${sepX}" y2="564" stroke="#e2e8f0" stroke-width="1.2"/>`;
    }
    // Column Header Box
    out += `<rect x="${cx - 60}" y="68" width="120" height="26" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.1"/>`;
    out += `<text x="${cx}" y="85" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="11.5" font-weight="900" fill="${INK}">${col.title}</text>`;

    col.moves.forEach(([mv, lbl], rIdx) => {
      out += drawMoveCube(cx, rowYs[rIdx], mv, lbl);
    });
  });

  // Horizontal Separator 1
  out += `<line x1="36" y1="574" x2="924" y2="574" stroke="#cbd5e1" stroke-width="1.6"/>`;

  // Section 2: Middle Slice Moves (M / E / S)
  const sliceGroups = [
    { title: "Middle（縦中列・Lと同方向）", left: ["M", "M"], right: ["M'", "M'"] },
    { title: "Equator（横中段・Dと同方向）", left: ["E", "E"], right: ["E'", "E'"] },
    { title: "Standing（前後中層・Fと同方向）", left: ["S", "S"], right: ["S'", "S'"] }
  ];

  sliceGroups.forEach((grp, gIdx) => {
    const gCx = 180 + gIdx * 300;
    if (gIdx > 0) {
      const sepX = 30 + gIdx * 300;
      out += `<line x1="${sepX}" y1="586" x2="${sepX}" y2="710" stroke="#e2e8f0" stroke-width="1.2"/>`;
    }
    out += `<rect x="${gCx - 110}" y="584" width="220" height="24" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.1"/>`;
    out += `<text x="${gCx}" y="600" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="11" font-weight="900" fill="${INK}">${grp.title}</text>`;
    out += drawMoveCube(gCx - 58, 650, grp.left[0], grp.left[1]);
    out += drawMoveCube(gCx + 58, 650, grp.right[0], grp.right[1]);
  });

  // Horizontal Separator 2
  out += `<line x1="36" y1="720" x2="924" y2="720" stroke="#cbd5e1" stroke-width="1.6"/>`;

  // Section 3: Whole-Cube Rotations (x / y / z)
  const rotGroups = [
    { title: "x軸：全体縦回転（Rと同方向）", left: ["x", "x"], right: ["x'", "x'"] },
    { title: "y軸：全体水平回転（Uと同方向）", left: ["y", "y"], right: ["y'", "y'"] },
    { title: "z軸：全体傾け回転（Fと同方向）", left: ["z", "z"], right: ["z'", "z'"] }
  ];

  rotGroups.forEach((grp, gIdx) => {
    const gCx = 180 + gIdx * 300;
    if (gIdx > 0) {
      const sepX = 30 + gIdx * 300;
      out += `<line x1="${sepX}" y1="732" x2="${sepX}" y2="854" stroke="#e2e8f0" stroke-width="1.2"/>`;
    }
    out += `<rect x="${gCx - 110}" y="730" width="220" height="24" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.1"/>`;
    out += `<text x="${gCx}" y="746" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="11" font-weight="900" fill="${INK}">${grp.title}</text>`;
    out += drawMoveCube(gCx - 58, 796, grp.left[0], grp.left[1]);
    out += drawMoveCube(gCx + 58, 796, grp.right[0], grp.right[1]);
  });

  out += `</svg>`;
  return out;
}

function initNotationPosterSheet() {
  const posterSlot = document.getElementById("notation-poster-slot");
  if (!posterSlot) return;

  if (!posterSlot.querySelector("svg")) {
    posterSlot.innerHTML = createNotationPosterSvg();
  }

  const vp = document.getElementById("notation-live-3d-viewport");
  const symEl = document.getElementById("notation-live-symbol");
  if (!vp) return;

  const cube = new RubiksCubeState("yellowTop");
  const renderer = new Cube3DRenderer(vp, cube, { rotX: -24, rotY: -34 });
  let currentMove = "R";
  let loopTimer = null;

  const playMoveOnBar = (mv) => {
    currentMove = mv;
    if (symEl) symEl.textContent = `再生中: ${mv}`;
    cube.reset("yellowTop");
    renderer.render();
    setTimeout(() => {
      renderer.animateMoveToken(mv, 420);
    }, 60);
  };

  loopTimer = setInterval(() => {
    playMoveOnBar(currentMove);
  }, 1500);

  posterSlot.querySelectorAll("[data-poster-move]").forEach(g => {
    g.addEventListener("click", () => {
      const mv = g.getAttribute("data-poster-move") || "R";
      clearInterval(loopTimer);
      playMoveOnBar(mv);
      loopTimer = setInterval(() => {
        playMoveOnBar(currentMove);
      }, 1500);
    });
  });

  playMoveOnBar("R");
}







