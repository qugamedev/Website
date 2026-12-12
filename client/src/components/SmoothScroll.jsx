import { useEffect } from "react";
import Lenis from "lenis";

/* Eased, momentum-style mouse-wheel scrolling (Lenis).
   Only on wide screens with a fine pointer and hover (desktop mice). Phones and touch
   devices keep native scrolling. Off when the system's reduced-motion setting is on.
   Scrolling still moves the real window, so AOS fade-ins and in-page links keep working. */
export default function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopMouse = window.matchMedia("(min-width: 1024px) and (pointer: fine) and (hover: hover)");
    if (reduce.matches || !desktopMouse.matches) return undefined;

    const lenis = new Lenis({
      duration: 1.2, // seconds to settle after a wheel tick
      smoothWheel: true,
      syncTouch: false, // never smooth touch scrolling
    });

    let frame;
    const loop = (time) => {
      lenis.raf(time);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return null;
}
