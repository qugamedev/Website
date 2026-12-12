import heroShapesSvg from "../assets/images/home_hero_shapes.svg?raw";

// Shared links (same targets the rest of the homepage already uses).
export const MEMBER_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSfIM6bP599fRlN6ebaKe1h_lR5QGIu50TTjzRcSiRMhtoW6zQ/viewform";
export const DISCORD_URL = "https://discord.gg/P64Gpjnz3n"; // TODO: confirm current invite

/* ─── Homepage hero (design A "Polish", the club's pick) ─────────────── */
export function HeroA({ heroStyle }) {
  return (
    <section style={heroStyle} className="relative flex items-center h-screen px-6 sm:px-24 md:px-28 pt-16 sm:pt-20">
      {/* The tilted square and pentagon ring from the hero artwork, animated inside their own areas.
          Decorative only; sits behind the text. */}
      <div className="qgdc-hero-shapes" aria-hidden="true" dangerouslySetInnerHTML={{ __html: heroShapesSvg }} />
      <div className="container mx-auto relative z-10">
        <div data-aos="fade-right" data-aos-duration="1000" data-aos-delay="0" data-aos-offset="0">
          <h1 className="max-w-5xl text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl brick-sans font-extrabold leading-tight">
            <span className="block mb-2">Queen's Game</span>
            <span className="block">Development Club</span>
          </h1>
        </div>
        <div data-aos="fade-right" data-aos-duration="1000" data-aos-delay="200" data-aos-offset="0">
          <p className="max-w-2xl mt-8 text-lg sm:text-xl lg:text-2xl font-body font-medium leading-relaxed text-neutral-100 [text-shadow:0_2px_14px_rgba(0,0,0,0.85)]">
            Queen's Game Development Club is dedicated to enriching students' experience in all areas of game development.
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-6" data-aos="fade-right" data-aos-delay="400" data-aos-offset="0">
          <a href={MEMBER_FORM_URL} target="_blank" rel="noopener noreferrer"
            className="bouncy px-7 py-3 font-bold font-archivo rounded-md bg-[#8a4fe8] hover:bg-[#7a3fd8] transition shadow-[4px_4px_0_#22d3ee,-4px_-4px_0_#ff5a64]">
            Join the Club
          </a>
          <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer"
            className="bouncy px-7 py-3 font-bold font-archivo rounded-md border-2 border-[#c9b6ff] hover:bg-white/10 transition">
            Join the Discord
          </a>
        </div>
      </div>
    </section>
  );
}
