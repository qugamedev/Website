import { useEffect } from "react";

/* A small game-style "pop" burst at every click or tap anywhere on the site.
   It does nothing when the system's reduced-motion setting is on. The cursor is untouched. */
const COLORS = ["#22d3ee", "#8a4fe8", "#ff5a64", "#FE48EC"];

export default function ClickPop() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onPointerDown = (e) => {
      if (reduce.matches) return;
      if (e.button !== 0) return; // primary button or touch only

      const x = e.clientX;
      const y = e.clientY;

      const ring = document.createElement("span");
      ring.className = "qgdc-pop-ring";
      ring.style.left = `${x}px`;
      ring.style.top = `${y}px`;
      document.body.appendChild(ring);
      setTimeout(() => ring.remove(), 400);

      for (let i = 0; i < 6; i++) {
        const dot = document.createElement("span");
        dot.className = "qgdc-pop-dot";
        const angle = (Math.PI * 2 * i) / 6 + Math.random() * 0.5;
        const dist = 26 + Math.random() * 12;
        dot.style.left = `${x}px`;
        dot.style.top = `${y}px`;
        dot.style.background = COLORS[i % COLORS.length];
        dot.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
        dot.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
        document.body.appendChild(dot);
        setTimeout(() => dot.remove(), 500);
      }
    };

    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, []);

  return null;
}
