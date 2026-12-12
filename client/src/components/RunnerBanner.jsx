import React, { useEffect, useRef, useState } from "react";

// Original pixel runner for the Games page. Nothing here is copied from another game:
// the character and obstacles are drawn in code (canvas), so no image files are needed.

// Sprite grid (12x12). p = purple body, c = cyan band, w = eye, k = pupil.
const COLORS = { p: "#8a4fe8", c: "#22d3ee", w: "#ffffff", k: "#0d0a14" };
const RUN_A = [
  "....pppp....",
  "..pppppppp..",
  ".pwwppppwwp.",
  ".pwkwppwkwp.",
  ".pppppppppp.",
  "pppccccccppp",
  "pppppppppppp",
  "pppppppppppp",
  ".pppppppppp.",
  "..pppppppp..",
  "..pp....pp..",
  ".ppp....ppp.",
];
const RUN_B = [
  ...RUN_A.slice(0, 10),
  "...pp..pp...",
  "...ppp..ppp.",
];

const GRAVITY = 2.6; // in screen heights per second squared
const JUMP_H = 0.36; // jump height as a share of the banner height
const GROUND = 0.8; // ground line as a share of the banner height
const PLAYER_X = 0.12; // player position as a share of the banner width
const BLOCK = 0.12; // block size as a share of the banner height
const HOLD_MS = 3000; // how long "Game over" stays before the demo returns
// Text sits on the page backdrop without a panel, so it gets a soft shadow instead.
const TEXT_SHADOW = { textShadow: "0 1px 3px rgba(0,0,0,0.95), 0 0 8px rgba(0,0,0,0.7)" };

const unit = (H) => Math.max(2, Math.round((H * 0.2) / 12));
const jumpSpeed = (H) => Math.sqrt(2 * GRAVITY * H * JUMP_H * H);
const gravity = (H) => GRAVITY * H;
const airTime = (H) => (2 * jumpSpeed(H)) / gravity(H);
const speed = (H, d) => H * 1.8 * (1 + Math.min(d / 20000, 0.6));

function makeRun(mode, W, H) {
  return {
    mode, // "still" | "auto" | "play" | "over"
    y: H * GROUND,
    vy: 0,
    d: 0,
    score: 0,
    obs: [],
    lastRight: W * 0.5,
    nextGap: speed(H, 0) * airTime(H) * 1.2,
    overAt: 0,
  };
}

export default function RunnerBanner() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const ctxRef = useRef(null);
  const gRef = useRef(null);
  const sizeRef = useRef({ W: 0, H: 0 });
  const rafRef = useRef(0);
  const lastRef = useRef(0);
  const visibleRef = useRef(true);
  const reducedRef = useRef(false);

  const [mode, setMode] = useState("auto");
  const [score, setScore] = useState(0);
  const [hintFine, setHintFine] = useState(true);

  const resize = () => {
    const el = wrapRef.current;
    const c = canvasRef.current;
    if (!el || !c) return;
    const W = el.clientWidth;
    const H = el.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = Math.round(W * dpr);
    c.height = Math.round(H * dpr);
    const ctx = c.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctxRef.current = ctx;
    sizeRef.current = { W, H };
  };

  const draw = (g, W, H) => {
    const ctx = ctxRef.current;
    if (!ctx) return;
    const u = unit(H);
    const ground = H * GROUND;
    const px = W * PLAYER_X;
    ctx.clearRect(0, 0, W, H);

    // ground line and moving dashes
    ctx.fillStyle = "rgba(34,211,238,0.55)";
    ctx.fillRect(0, ground, W, 2);
    ctx.fillStyle = "rgba(255,90,100,0.35)";
    const off = g.d % 24;
    for (let x = -off; x < W; x += 24) ctx.fillRect(x, ground + 6, 10, 2);

    // blocks with the cyan and red glitch offset
    for (const o of g.obs) {
      const top = ground - o.h;
      ctx.fillStyle = "#ff5a64";
      ctx.fillRect(o.x - 3, top - 3, o.w, o.h);
      ctx.fillStyle = "#22d3ee";
      ctx.fillRect(o.x + 3, top + 3, o.w, o.h);
      ctx.fillStyle = "#8a4fe8";
      ctx.fillRect(o.x, top, o.w, o.h);
      ctx.fillStyle = "#c4a8ff";
      ctx.fillRect(o.x + 2, top + 2, o.w - 4, 2);
    }

    // character: legs alternate while running on the ground
    const sprite = g.y < ground ? RUN_A : Math.floor(g.d / (H * 0.35)) % 2 ? RUN_B : RUN_A;
    const top = g.y - 12 * u;
    for (let r = 0; r < 12; r++) {
      for (let c = 0; c < 12; c++) {
        const ch = sprite[r][c];
        if (ch === ".") continue;
        ctx.fillStyle = COLORS[ch];
        ctx.fillRect(px + c * u, top + r * u, u, u);
      }
    }
  };

  const drawNow = () => {
    const g = gRef.current;
    const { W, H } = sizeRef.current;
    if (g && W && H) draw(g, W, H);
  };

  const jump = (g, H) => {
    if (g.y >= H * GROUND - 0.5) g.vy = -jumpSpeed(H);
  };

  const update = (g, dt, now, W, H) => {
    const v = speed(H, g.d);
    const G = gravity(H);
    const bw = H * BLOCK;
    const ground = H * GROUND;
    const u = unit(H);
    const px = W * PLAYER_X;

    g.d += v * dt;

    // gravity
    if (g.y < ground || g.vy < 0) {
      g.vy += G * dt;
      g.y += g.vy * dt;
      if (g.y >= ground) {
        g.y = ground;
        g.vy = 0;
      }
    }

    // scroll obstacles and spawn new ones with room to land between them
    for (const o of g.obs) o.x -= v * dt;
    g.obs = g.obs.filter((o) => o.x + o.w > -10);
    g.lastRight -= v * dt;
    if (W - g.lastRight >= g.nextGap) {
      g.obs.push({ x: W, w: bw, h: bw * (Math.random() < 0.5 ? 1 : 2) });
      g.lastRight = W + bw;
      g.nextGap = v * airTime(H) * (1 + Math.random() * 0.6);
    }

    // autoplay: jump when the next block is about half a jump away
    if (g.mode === "auto" && g.y >= ground) {
      const hitRight = px + 10 * u;
      for (const o of g.obs) {
        const dist = o.x - hitRight;
        if (dist >= 0) {
          if (dist <= v * airTime(H) * 0.5) jump(g, H);
          break;
        }
      }
    }

    // collisions (hitbox is a bit smaller than the sprite)
    const hx = px + 2 * u;
    const hw = 8 * u;
    const hy = g.y - 10 * u;
    const hh = 10 * u;
    let hit = false;
    for (const o of g.obs) {
      if (hx < o.x + o.w && hx + hw > o.x && hy < ground && hy + hh > ground - o.h) {
        hit = true;
        break;
      }
    }
    if (hit) {
      if (g.mode === "auto") {
        Object.assign(g, makeRun("auto", W, H));
      } else {
        g.mode = "over";
        g.overAt = now;
        setMode("over");
        setScore(g.score);
      }
      return;
    }

    const sc = Math.floor(g.d / 60);
    if (sc !== g.score) {
      g.score = sc;
      if (g.mode === "play") setScore(sc);
    }
  };

  const runnable = () =>
    visibleRef.current && !document.hidden && !!gRef.current && gRef.current.mode !== "still";

  const loop = (now) => {
    rafRef.current = 0;
    const g = gRef.current;
    const { W, H } = sizeRef.current;
    if (!g || !W || !H || !runnable()) return;
    const dt = Math.min((now - lastRef.current) / 1000, 0.05);
    lastRef.current = now;
    if (g.mode === "over") {
      if (now - g.overAt > HOLD_MS) {
        const next = reducedRef.current ? "still" : "auto";
        gRef.current = makeRun(next, W, H);
        setMode(next);
        setScore(0);
      }
    } else {
      update(g, dt, now, W, H);
    }
    if (gRef.current) draw(gRef.current, W, H);
    if (runnable()) rafRef.current = requestAnimationFrame(loop);
  };

  const ensureLoop = () => {
    if (!rafRef.current && runnable()) {
      lastRef.current = performance.now();
      rafRef.current = requestAnimationFrame(loop);
    }
  };

  // tap, click or Space: start a run, or jump during a run
  const act = () => {
    const { W, H } = sizeRef.current;
    if (!W || !H) return;
    let g = gRef.current;
    if (!g || g.mode !== "play") {
      g = makeRun("play", W, H);
      gRef.current = g;
      setMode("play");
      setScore(0);
    }
    jump(g, H);
    ensureLoop();
    if (!rafRef.current) draw(g, W, H);
  };

  const onPointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    act();
  };

  const onKeyDown = (e) => {
    if (e.key === " " || e.code === "Space" || e.key === "Enter") {
      e.preventDefault(); // keep Space from scrolling the page while the game has focus
      if (!e.repeat) act();
    }
  };

  useEffect(() => {
    const el = wrapRef.current;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(pointer: fine)");
    reducedRef.current = mq.matches;
    setHintFine(fine.matches);

    resize();
    const { W, H } = sizeRef.current;
    gRef.current = makeRun(mq.matches ? "still" : "auto", W, H);
    setMode(gRef.current.mode);
    drawNow();
    ensureLoop();

    // pause when the banner is off-screen or the tab is hidden
    const io = new IntersectionObserver(([entry]) => {
      visibleRef.current = entry.isIntersecting;
      ensureLoop();
    });
    io.observe(el);

    const ro = new ResizeObserver(() => {
      const prevH = sizeRef.current.H;
      resize();
      const { W: nW, H: nH } = sizeRef.current;
      if (prevH !== nH) {
        const next = reducedRef.current ? "still" : "auto";
        gRef.current = makeRun(next, nW, nH);
        setMode(next);
        setScore(0);
      }
      drawNow();
      ensureLoop();
    });
    ro.observe(el);

    const onVis = () => ensureLoop();
    document.addEventListener("visibilitychange", onVis);

    const onMq = () => {
      reducedRef.current = mq.matches;
      const g = gRef.current;
      const size = sizeRef.current;
      if (!g || !size.W) return;
      if (mq.matches && g.mode === "auto") {
        gRef.current = makeRun("still", size.W, size.H);
        setMode("still");
      } else if (!mq.matches && g.mode === "still") {
        gRef.current = makeRun("auto", size.W, size.H);
        setMode("auto");
        ensureLoop();
      }
      drawNow();
    };
    mq.addEventListener("change", onMq);

    return () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      mq.removeEventListener("change", onMq);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const hint = hintFine ? "Tap or press Space to play" : "Tap to play";

  return (
    <div
      ref={wrapRef}
      role="button"
      tabIndex={0}
      aria-label="Pixel runner game. Press Space or tap to play."
      onPointerDown={onPointerDown}
      onKeyDown={onKeyDown}
      style={{ touchAction: "manipulation" }}
      className="relative h-48 sm:h-56 w-full select-none overflow-hidden outline-none rounded-sm focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer"
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />

      {/* Hint and score line up with the page's content column (max-w-5xl, same padding) */}
      <div className="pointer-events-none absolute inset-0">
        <div className="relative mx-auto h-full max-w-5xl">
          {mode === "auto" && (
            <span className="absolute left-6 top-3 sm:left-12 py-0.5 text-xs font-bold uppercase tracking-wider text-cyan-200" style={TEXT_SHADOW}>
              Demo
            </span>
          )}
          {mode === "play" && (
            <span className="absolute right-6 top-3 sm:right-12 font-archivo text-sm font-bold text-white" style={TEXT_SHADOW}>
              Score {score}
            </span>
          )}
          {(mode === "auto" || mode === "still") && (
            <span className="absolute bottom-3 left-6 sm:left-12 text-xs sm:text-sm font-bold text-neutral-100" style={TEXT_SHADOW}>
              {hint}
            </span>
          )}
        </div>
      </div>
      {mode === "still" && (
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="rounded-md bg-purple-600 px-6 py-3 font-archivo text-lg font-bold text-white shadow-[3px_3px_0_#22d3ee,-3px_-3px_0_#ff5a64]">
            ▶ Play
          </span>
        </span>
      )}
      {mode === "over" && (
        <span className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2">
          <span className="px-5 py-3 text-center font-archivo text-lg font-bold text-white" style={TEXT_SHADOW}>
            Game over, tap to retry
          </span>
          <span className="text-sm text-neutral-100" style={TEXT_SHADOW}>Score {score}</span>
        </span>
      )}
    </div>
  );
}
