import { useEffect } from "react";

/* Basketball feel for .bouncy buttons (see index.css):
   hovering lifts the button; leaving the hover or clicking drops it back with a few damped bounces.
   Reduced motion gets a small, quick settle instead (CSS). */
export default function BouncyButtons() {
  useEffect(() => {
    const btnOf = (node) => (node && node.closest ? node.closest(".bouncy") : null);

    const drop = (b) => {
      b.classList.remove("bouncy-lift");
      b.classList.remove("bouncy-drop");
      void b.offsetWidth; // restart the drop animation
      b.classList.add("bouncy-drop");
    };
    const onOver = (e) => {
      const b = btnOf(e.target);
      if (b && !b.contains(e.relatedTarget)) {
        b.classList.remove("bouncy-drop");
        b.classList.add("bouncy-lift");
      }
    };
    const onOut = (e) => {
      const b = btnOf(e.target);
      if (b && !b.contains(e.relatedTarget) && b.classList.contains("bouncy-lift")) drop(b);
    };
    const onClick = (e) => {
      const b = btnOf(e.target);
      if (b) drop(b);
    };
    const onEnd = (e) => {
      if (e.animationName !== "qgdc-drop" && e.animationName !== "qgdc-drop-soft") return;
      const b = btnOf(e.target);
      if (b) b.classList.remove("bouncy-drop");
    };

    document.addEventListener("pointerover", onOver, true);
    document.addEventListener("pointerout", onOut, true);
    document.addEventListener("click", onClick, true);
    document.addEventListener("animationend", onEnd, true);
    return () => {
      document.removeEventListener("pointerover", onOver, true);
      document.removeEventListener("pointerout", onOut, true);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("animationend", onEnd, true);
    };
  }, []);

  return null;
}
