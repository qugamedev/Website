import qgdc_logo from "../assets/images/logos/qgdc_logo.png";
import youtube_logo from "../assets/images/logos/youtube_logo.svg";

/* ─── Speaker Series (moved from the homepage to Events) ─────────────── */
export default function SpeakerSeries() {
  return (
        <section className="qgdc-ribbon qgdc-ribbon-violet relative my-24 py-24 px-6 sm:px-12">
          <div className="container mx-auto max-w-5xl">

            {/* Title */}
            <h2 className="brick-sans text-4xl sm:text-6xl font-extrabold mb-14 sm:mb-16 uppercase text-center text-white">
              Speaker Series
            </h2>

            <div className="flex flex-col md:flex-row items-center gap-14 md:gap-16">

              {/* Clickable YouTube thumbnail with chromatic-aberration border */}
              <div className="relative w-full md:w-1/2 shrink-0 mt-2 mb-2">
                {/* Cyan offset (top-right) */}
                <div className="absolute inset-0 translate-x-4 -translate-y-4 bg-[#1ECCFC] rounded-sm" />
                {/* Magenta offset (bottom-left) */}
                <div className="absolute inset-0 -translate-x-4 translate-y-4 bg-[#FE48EC] rounded-sm" />

                <a
                  href="https://www.youtube.com/watch?v=4qppaBHFzzw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative aspect-video rounded-sm overflow-hidden group block"
                >
                  <img
                    src="https://i.ytimg.com/vi/4qppaBHFzzw/maxresdefault.jpg"
                    alt="Q&A with Daniel Mullins"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fall back to hqdefault if maxresdefault isn't available
                      e.currentTarget.src = "https://i.ytimg.com/vi/4qppaBHFzzw/hqdefault.jpg";
                    }}
                  />
                  {/* Play button overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/50 transition">
                    <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <svg className="w-7 h-7 text-white translate-x-0.5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </a>
              </div>

              {/* Rounded purple info card */}
              <div className="w-full md:w-1/2 bg-[#2a1d45] border border-white/10 rounded-2xl p-8 sm:p-10 text-white">
                <p className="font-body font-medium text-base sm:text-lg leading-relaxed mb-8">
                  Watch exclusive interviews and QA sessions of leading speakers,
                  game developers and creators within the video game development
                  industry.
                </p>

                <div className="h-px bg-white/40 mb-8" />

                <p className="font-body font-medium text-base sm:text-lg mb-4">
                  Check out our Youtube channel
                </p>

                <a
                  href="https://www.youtube.com/@qugamedev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 bg-white rounded-full pl-2 pr-6 py-2 shadow-lg shadow-black/40 hover:bg-purple-100 hover:shadow-xl transition w-fit max-w-full"
                >
                  <div className="relative w-9 h-9 sm:w-10 sm:h-10 shrink-0">
                    <img
                      src={qgdc_logo}
                      alt=""
                      className="absolute inset-0 w-full h-full rounded-full object-cover transition-opacity duration-200 opacity-100 group-hover:opacity-0"
                    />
                    <img
                      src={youtube_logo}
                      alt=""
                      className="absolute inset-0 w-full h-full rounded-full object-cover transition-opacity duration-200 opacity-0 group-hover:opacity-100"
                    />
                  </div>
                  <span className="font-archivo font-bold text-purple-900 text-sm sm:text-base whitespace-nowrap overflow-hidden text-ellipsis">
                    Queen's Game Development Club
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>
  );
}
