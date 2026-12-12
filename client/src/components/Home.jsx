import { HeroA } from "./Heroes.jsx";

// Assets
import top_graphic_items from "../assets/images/home_top_graphic_items_base.svg";

/* ─── Main Component ────────────────────────────────────────────────── */
function Home() {
  const heroStyle = {
    backgroundImage: `url(${top_graphic_items})`,
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "cover",
  };

  return (
    <div className="text-white bg-[#1a1a1a]">

      {/* ══════════════════════════════════════════════════
          EDGE DECORATION: magenta/purple halftone dot pattern
          Pinned to the outer left/right edges of the page,
          fading inward. Adapted from the designer's index.html.
         ══════════════════════════════════════════════════ */}
      <div className="hidden sm:block fixed top-0 left-0 h-screen w-20 md:w-24 z-40 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 halftone-dots-l" />
        <div className="absolute inset-0 halftone-dots-l2" style={{ left: '3px', top: '2px' }} />
      </div>
      <div className="hidden sm:block fixed top-0 right-0 h-screen w-20 md:w-24 z-40 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 halftone-dots-r" />
        <div className="absolute inset-0 halftone-dots-r2" style={{ right: '3px', top: '2px' }} />
      </div>

      <style>{`
        .halftone-dots-l {
          background-image: radial-gradient(circle, #ff00d4cc 4px, transparent 2px);
          background-size: 16px 16px;
          -webkit-mask-image: linear-gradient(to right, rgb(0, 0, 0) 0%, transparent 100%);
          mask-image: linear-gradient(to right, black 0%, transparent 100%);
        }
        .halftone-dots-l2 {
          background-image: radial-gradient(circle, #991cffcc 4px, transparent 2px);
          background-size: 16px 16px;
          -webkit-mask-image: linear-gradient(to right, rgb(0, 0, 0) 0%, transparent 100%);
          mask-image: linear-gradient(to right, black 0%, transparent 100%);
        }
        .halftone-dots-r {
          background-image: radial-gradient(circle, #ff00d4cc 4px, transparent 2px);
          background-size: 16px 16px;
          -webkit-mask-image: linear-gradient(to left, rgb(0, 0, 0) 0%, transparent 100%);
          mask-image: linear-gradient(to left, black 0%, transparent 100%);
        }
        .halftone-dots-r2 {
          background-image: radial-gradient(circle, #991cffcc 4px, transparent 2px);
          background-size: 16px 16px;
          -webkit-mask-image: linear-gradient(to left, rgb(0, 0, 0) 0%, transparent 100%);
          mask-image: linear-gradient(to left, black 0%, transparent 100%);
        }
      `}</style>

      {/* ══════════════════════════════════════════════════
          1. HERO / START SCREEN 
         ══════════════════════════════════════════════════ */}
      <HeroA heroStyle={heroStyle} />

    </div>
  );
}

export default Home;
