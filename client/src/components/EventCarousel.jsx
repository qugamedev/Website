// Event photos (shown on the Events page)
import event_computing_showcase from "../assets/images/events/Computing-Showcase-W2026.jpg";
import event_game_jam           from "../assets/images/events/GameJam-F2025.jpg";
import event_general_meeting    from "../assets/images/events/General-Meeting-F2025.jpg";
import event_jeopardy           from "../assets/images/events/Jeopardy-W2025.jpg";
import event_qhacks_collab      from "../assets/images/events/QHacks-Collab-F2025.jpg";



const EVENTS = [
  { src: event_computing_showcase, name: "Computing Showcase (Winter 2026)", alt: "Computing Showcase, Winter 2026" },
  { src: event_game_jam,           name: "Game Jam (Fall 2025)",             alt: "Game Jam, Fall 2025" },
  { src: event_general_meeting,    name: "General Meeting (Fall 2025)",      alt: "General Meeting, Fall 2025" },
  { src: event_jeopardy,           name: "Jeopardy Night (Winter 2025)",     alt: "Jeopardy Night, Winter 2025" },
  { src: event_qhacks_collab,      name: "QHacks Collab (Fall 2025)",        alt: "QHacks Collab, Fall 2025" },
];
const EVENT_CARD_WIDTH = 320; // px, keep in sync with the inline style below
const EVENT_CARD_GAP = 24; // px, keep in sync with the gap-6 class below
const EVENT_SCROLL_SECONDS = 30; // higher = slower drift

function EventCarousel() {
  // Track is duplicated once so the loop can reset seamlessly at -50%.
  const trackWidth = EVENTS.length * (EVENT_CARD_WIDTH + EVENT_CARD_GAP);

  return (
    <div className="relative w-full max-w-6xl mx-auto select-none overflow-hidden">
      {/* Fade edges so images drift in/out smoothly */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-[#111111] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-[#111111] to-transparent z-10" />

      <div
        className="flex gap-6 w-max"
        style={{
          animation: `event-marquee ${EVENT_SCROLL_SECONDS}s linear infinite`,
        }}
      >
        {/* Render the strip twice back-to-back for a seamless loop */}
        {[0, 1].map((copy) => (
          <div key={copy} className="flex gap-6 shrink-0">
            {EVENTS.map((event, i) => (
              <div
                key={`${copy}-${i}`}
                className="group relative h-64 sm:h-80 rounded-lg overflow-hidden shrink-0"
                style={{ width: EVENT_CARD_WIDTH }}
              >
                <img
                  src={event.src}
                  alt={event.alt}
                  className="w-full h-full object-cover"
                />
                {/* Hover overlay with event name */}
                <div className="absolute inset-0 flex items-center justify-center text-center px-4 bg-black/0 group-hover:bg-black/60 transition-colors duration-200">
                  <span className="font-archivo font-bold text-white text-base sm:text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    {event.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes event-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-${trackWidth}px); }
        }
      `}</style>
    </div>
  );
}

export default EventCarousel;
