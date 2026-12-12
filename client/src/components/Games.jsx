import React, { useState } from "react";
import PageBackdrop from "./PageBackdrop.jsx";
import RunnerBanner from "./RunnerBanner.jsx";
import { fall2026, T, WinnerCard, winnersByYear, displayNames } from "./Gamejam.jsx";
import arrowDynamixWide from "../assets/images/gamejam/sponsored/arrow-dynamix-wide.png";

// Older seasons (the latest jam is the podium above)
const olderSeasons = Object.keys(winnersByYear).filter((k) => k !== "2026.75").sort((x, y) => y - x);
const seasonLabel = (y) => displayNames[y] || y;

// Sponsored games (the same card as the podium, with no place badge)
const sponsoredGames = [
  {
    title: "Arrow Dynamix",
    developer: "Kari, Froggy, Colon, and Sungpoon",
    img: arrowDynamixWide,
    link: "https://chocokari.itch.io/arrow-dynamix",
    note: "Use your bow and arrow to solve unique platforming puzzles and escape the dungeon!",
  },
];

export default function Games() {
  const [season, setSeason] = useState(olderSeasons[0]);

  return (
    <div className="min-h-screen text-white font-body [overflow-x:clip]">
      <PageBackdrop base="#120d1a" glow="rgba(138,79,232,0.18)" />

      {/* Header */}
      <section className="mx-auto max-w-5xl px-6 sm:px-12 pt-36 sm:pt-44 pb-16 text-center" data-aos="fade-down" data-aos-offset="0">
        <h1 className="brick-sans text-5xl sm:text-8xl md:text-9xl break-words font-extrabold leading-tight">Games</h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg sm:text-2xl font-body font-medium leading-relaxed text-neutral-200">
          Jam winners and games made by students here at Queen's. These were built with love, pixels,
          and way too many cups of coffee.
        </p>
      </section>

      {/* Original pixel runner banner (drawn in code) */}
      <section className="relative left-1/2 -translate-x-1/2 w-screen pb-20" aria-label="Runner game">
        <RunnerBanner />
      </section>

      {/* Fall 2026 jam podium */}
      <section className="mx-auto max-w-5xl px-6 sm:px-12 pb-24" data-aos="fade-up" data-aos-offset="0">
        <h2 className="brick-sans text-3xl sm:text-5xl mb-10 text-center">Fall 2026 Game Jam podium</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {fall2026.map((p) => (
            <WinnerCard key={p.title} project={p} t={T} />
          ))}
        </div>
      </section>

      {/* Past seasons archive */}
      <section className="mx-auto max-w-5xl px-6 sm:px-12 pb-24" aria-labelledby="past-seasons" data-aos="fade-up" data-aos-offset="0">
        <h2 id="past-seasons" className="brick-sans text-3xl sm:text-5xl mb-10 text-center">Past seasons</h2>
        <div className="-mx-6 sm:-mx-3 overflow-x-auto px-6 sm:px-3 py-4 -my-4" role="tablist" aria-label="Choose a season">
          <div className="flex w-max mx-auto gap-2">
            {olderSeasons.map((y) => (
              <button key={y} role="tab" aria-selected={y === season} onClick={() => setSeason(y)}
                className={`${T.tab} font-body ${y === season ? T.tabOn : T.tabOff}`}>
                {seasonLabel(y)}
              </button>
            ))}
          </div>
        </div>
        <div key={season} role="tabpanel" className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {winnersByYear[season].map((p) => (
            <WinnerCard key={p.title} project={p} t={T} />
          ))}
        </div>
      </section>

      {/* Sponsored games */}
      <section className="mx-auto max-w-5xl px-6 sm:px-12 pb-24" aria-labelledby="sponsored-games" data-aos="fade-up" data-aos-offset="0">
        <h2 id="sponsored-games" className="brick-sans text-3xl sm:text-5xl mb-10 text-center">Sponsored Games</h2>
        <div className="flex flex-col gap-8">
          {sponsoredGames.map((p) => (
            <article key={p.title} className={`group grid md:grid-cols-5 ${T.card}`}>
              <div className="relative md:col-span-3 aspect-video overflow-hidden bg-black/40">
                <img src={p.img} alt={`${p.title} cover`} loading="lazy" decoding="async"
                  className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-col gap-3 p-6 md:col-span-2 md:p-8">
                <span className="w-fit rounded-full bg-purple-600 px-3 py-1 font-archivo text-xs font-bold uppercase tracking-wider text-white">
                  Sponsored
                </span>
                <h3 className={`${T.title} text-3xl sm:text-4xl`}>{p.title}</h3>
                <p className="text-sm text-neutral-300">{p.developer}</p>
                {p.note && <p className="text-base leading-relaxed text-neutral-400">{p.note}</p>}
                <a href={p.link} target="_blank" rel="noopener noreferrer"
                  className={`mt-auto pt-3 text-base font-bold ${T.link}`}>
                  Play on itch.io <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Game request: a ribbon panel with the request button */}
      <section className="qgdc-ribbon qgdc-ribbon-plum my-24 py-20 px-6 sm:px-12 text-center" data-aos="fade-up" data-aos-offset="0">
        <div className="mx-auto max-w-2xl">
          <h2 className="brick-sans text-4xl sm:text-6xl font-extrabold leading-tight">
            Want to see your <span className="text-purple-400">game</span> here?
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-neutral-200">
            Fill out the form below for a chance to have your game be displayed on this page! Only requirement is to be affiliated with Queen's University.
          </p>
          <div className="mt-10 flex justify-center">
            {/* Temporary Google Form request button (matches the Join buttons) */}
            <a href="https://forms.gle/TVkcrApeS1meoax98" target="_blank" rel="noopener noreferrer"
              className="bouncy px-8 py-3 font-bold font-archivo rounded-md bg-[#8a4fe8] hover:bg-[#7a3fd8] transition shadow-[4px_4px_0_#22d3ee,-4px_-4px_0_#ff5a64]">
              Game request form
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
