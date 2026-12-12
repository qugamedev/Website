import React from "react";
import { Link } from "react-router-dom";
import "../CSS/Gamejam.css"; // Import CSS file
import SpeakerSeries from "./SpeakerSeries.jsx";

// Cover images for the Fall 2026 games (from each itch.io page, resized to 640px)
import brickyCover from "../assets/images/gamejam/fall2026/bricky-blocky-stacky.png";
import handleCover from "../assets/images/gamejam/fall2026/handle-with-cannon.png";
import bombrushCover from "../assets/images/gamejam/fall2026/bombrush.png";
import EventCarousel from "./EventCarousel.jsx";
import PageBackdrop from "./PageBackdrop.jsx";

// Assets
import sixwinterfirst from "../assets/images/gamejam/sixwinterfirst.png";
import sixwintersecond from "../assets/images/gamejam/sixwintersecond.png";
import sixwinterthird from "../assets/images/gamejam/sixwinterthird.png";

import fivefallfirst from "../assets/images/gamejam/fivefallfirst.png";
import fivefallsecond from "../assets/images/gamejam/fivefallsecond.png";
import fivefallthird from "../assets/images/gamejam/fivefallthird.png";

import fivefirst from "../assets/images/gamejam/fivefirst.png";
import fivesecond from "../assets/images/gamejam/fivesecond.png";
import fivethird from "../assets/images/gamejam/fivethird.png";

import fourfirst from "../assets/images/gamejam/fourfirst.png";
import foursecond from "../assets/images/gamejam/foursecond.png";
import fourthird from "../assets/images/gamejam/fourthird.png";

import threefirst from "../assets/images/gamejam/threefirst.png";
import threesecond from "../assets/images/gamejam/threesecond.png";
import threethird from "../assets/images/gamejam/threethird.png";

import twofirst from "../assets/images/gamejam/twofirst.png";
import twosecond from "../assets/images/gamejam/twosecond.png";
import twothird from "../assets/images/gamejam/twothird.png";

/* Fall 2026 podium: official placings after a disqualification (itch.io's results page still shows a gap at 2nd).
   The itch.io browser builds don't run inside this site ("You should be using itch.io"), so each entry links out to its game page. */
export const fall2026 = [
  {
    title: "Bricky Blocky Stacky",
    developer: "Obfuscated-Ascertainment, Andrygast",
    place: "1st",
    img: brickyCover,
    link: "https://obfuscated-ascertainment.itch.io/bricky-blocky-stacky",
    note: "Playable in a browser, but taps are offset on phones.",
  },
  {
    title: "Handle With Cannon",
    developer: "SY64I, Chromo9, Phishbait, Heroic",
    place: "2nd",
    img: handleCover,
    link: "https://sy64i.itch.io/handle-with-cannon",
    note: "Windows download only.",
  },
  {
    title: "BombRush",
    developer: "Lunaris12",
    place: "3rd",
    img: bombrushCover,
    link: "https://lunaris12.itch.io/bombrush",
    note: "Keyboard only, so it can't be played on a phone.",
  },
];

export const winnersByYear = {
  "2026.75": fall2026,
  2026: [
    { title: "Snow Snow", developer: "Nerdbow, wasura, TurkeySandwich43", img: sixwinterfirst, place: "1st", link: "https://nerdbow.itch.io/snowsnow"},
    { title: "SLASH WITHOUT ERROR", developer: "Applepielord", img: sixwintersecond, place: "2nd", link: "https://applepielord291.itch.io/slash-without-error" },
    { title: "Creme Crash", developer: "SY64I", img: sixwinterthird, place: "3rd", link: "https://sy64i.itch.io/creme-crash" },
  ],
  2025.5: [
    { title: "No--", developer: "@compsup, @Zo-We", img: fivefallfirst, place: "1st", link: "https://compsup.itch.io/noem"  },
    { title: "Unchair Canny Valley", developer: "@Applepielord", img: fivefallsecond, place: "2nd", link: "https://applepielord291.itch.io/unchair-canny-valley"  },
    { title: "Nightmare Town?", developer: "@Vivian Webster", img: fivefallthird, place: "3rd", link: "https://viviannnnnn.itch.io/nightmare-town"  },
  ],
  2025: [
    { title: "Lobotany", developer: "@Vivian Webster", img: fivefirst, place: "1st", link: "https://viviannnnnn.itch.io/lobotany"  },
    { title: "RPG SIMULATOR", developer: "@ziggy964", img: fivesecond, place: "2nd", link: "https://ziggy964.itch.io/rpg-simulator"  },
    { title: "Apodi-Lydia", developer: "@SY64I", img: fivethird, place: "3rd", link: "https://sy64i.itch.io/apodi-lydia"  },
  ],
  2024: [
    { title: "Soul-louS", developer: "@SY64I", img: fourfirst, place: "1st", link: "https://sy64i.itch.io/soul-lous"  },
    { title: "Mirror Madness", developer: "@dylanwalker1320 (Multiple Devs)", img: foursecond, place: "2nd", link: "https://dylanwalker1320.itch.io/mirror-madness"  },
    { title: "Model Student", developer: "@AKATA_RYUUKO", img: fourthird, place: "3rd", link: "https://akata-ryuuko.itch.io/model-student"  },
  ],
  2023: [
    { title: "Companion", developer: "@random-one-guy (Multiple Devs)", img: threefirst, place: "1st", link: "https://random-one-guy.itch.io/companion"  },
    { title: "Balloon Quest", developer: "@AKATA_RYUUKO", img: threesecond, place: "2nd", link: "https://akata-ryuuko.itch.io/balloon-quest"  },
    { title: "Chonky Cat", developer: "@mkdomingues", img: threethird, place: "3rd", link: "https://mkdomingues.itch.io/chonky-cat-game-jam"  },
  ],
  2022: [
    { title: "Hamstar", developer: "@oscoSan (Multiple Devs)", img: twofirst, place: "1st", link: "https://oscosan.itch.io/hamstar"  },
    { title: "Sisyphus", developer: "@rusticolus", img: twosecond, place: "2nd", link: "https://rusticolus.itch.io/sisyphusgame"  },
    { title: "Getting Under It", developer: "@Ensaurus (Multiple Devs)", img: twothird, place: "3rd", link: "https://ensaurus.itch.io/getting-under-it"  },
  ],
};

const placeColors = {
  "1st": "bg-yellow-500",
  "2nd": "bg-gray-400",
  "3rd": "bg-orange-500",
};

export const displayNames = {
  "2026.75": "Fall 2026",
  "2026": "Winter 2026",
  "2025.5": "Fall 2025",
  "2025": "Winter 2025",
};

// Design A "Polish" (the club's pick) is the only style.
export const T = {
  eyebrow: "text-cyan-300",
  chip: "rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm",
  tab: "rounded-full px-4 py-2 text-sm font-bold whitespace-nowrap transition",
  tabOn: "bg-purple-600 text-white shadow-[3px_3px_0_#22d3ee,-3px_-3px_0_#ff5a64]",
  tabOff: "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white",
  card: "rounded-xl overflow-hidden border border-white/10 bg-[#17171a] hover:-translate-y-1 hover:shadow-[5px_5px_0_#22d3ee,-5px_-5px_0_#ff5a64] transition",
  title: "brick-sans !pt-0 text-2xl",
  link: "text-cyan-300",
  cta: "rounded-md bg-purple-600 hover:bg-purple-500 shadow-[4px_4px_0_#22d3ee,-4px_-4px_0_#ff5a64]",
  panel: "rounded-xl border border-white/10 bg-white/[0.03]",
};

function WinnerMedia({ project }) {
  if (project.img) {
    return (
      <div className="relative aspect-[16/10] overflow-hidden bg-black/40">
        <img src={project.img} alt={`${project.title} screenshot`} loading="lazy" decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
    );
  }
  return (
    <div className="flex aspect-[16/10] items-center justify-center bg-black/40 p-5 text-center">
      <p className="brick-sans text-2xl text-neutral-400">{project.title}</p>
    </div>
  );
}

export function WinnerCard({ project, t }) {
  return (
    <article className={`group flex flex-col ${t.card}`}>
      <div className="relative">
        <WinnerMedia project={project} />
        {project.place && (
          <span className={`absolute left-3 top-3 rounded-md px-2.5 py-1 text-xs font-bold text-black ${placeColors[project.place]}`}>
            {project.place} place
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className={t.title}>{project.title}</h3>
        <p className="text-sm text-neutral-300">{project.developer}</p>
        {project.note && <p className="text-sm text-neutral-400">{project.note}</p>}
        <a href={project.link} target="_blank" rel="noopener noreferrer"
          className={`mt-auto pt-3 text-sm font-bold ${t.link}`}>
          Play on itch.io <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </article>
  );
}

function Gamejam() {
  const t = T;
  const years = Object.keys(winnersByYear).sort((a, b) => b - a);

  return (
    <div className="text-white min-h-screen">
      <PageBackdrop base="#120d1a" glow="rgba(138,79,232,0.22)" />
      {/* Intro */}
      <section className="mx-auto max-w-5xl px-6 sm:px-12 pt-36 sm:pt-44 pb-20">
        <h1 className="brick-sans mt-2 text-5xl sm:text-7xl md:text-8xl leading-none" data-aos="fade-up" data-aos-offset="0" data-aos-delay="100">
          Events
        </h1>
        <EventBanner />
        <p className="mt-8 max-w-2xl text-lg sm:text-xl font-body leading-relaxed text-neutral-200" data-aos="fade-up" data-aos-offset="0" data-aos-delay="200">
          Game jams, speaker series, and more. The QGDC Game Jam is a biannual game development competition held both online and in person in Kingston.
          With fresh themes each jam, developers of all skill levels can unleash their creativity and compete against their peers across Canada.
        </p>
        <div className="mt-8 flex flex-wrap gap-3 font-body" data-aos="fade-up" data-aos-offset="0" data-aos-delay="300">
          <span className={t.chip}>{years.length} jams run</span>
          <span className={t.chip}>{Object.values(winnersByYear).reduce((n, g) => n + g.length, 0)} winning games</span>
          <span className={t.chip}>Online and in person</span>
        </div>
        <p className="mt-10 max-w-xl text-sm sm:text-base font-body text-neutral-300">
          The next jam hasn't been announced yet. Join the Discord to hear first.
        </p>
      </section>

      {/* Events carousel (moved here from the homepage) */}
      <section className="qgdc-ribbon qgdc-ribbon-plum my-24 py-20 px-6 sm:px-12">
        <div className="container mx-auto">
          <h2 className="brick-sans text-3xl sm:text-4xl font-extrabold text-center mb-10 uppercase">
            Check Out Our Events
          </h2>
          <EventCarousel />
        </div>
      </section>

      {/* Latest jam teaser: the full archive lives on the Games page */}
      <section className="mx-auto max-w-5xl px-6 sm:px-12 pb-24" aria-labelledby="latest-jam">
        <h2 id="latest-jam" className="brick-sans !pt-0 text-3xl sm:text-5xl">
          Latest jam: Fall 2026
        </h2>
        <ol className="mt-10 grid gap-6 sm:grid-cols-3">
          {fall2026.map((p) => (
            <li key={p.title} className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-white/10 bg-[#141019] shadow-[3px_3px_0_#22d3ee,-3px_-3px_0_#ff5a64]">
              <div className="aspect-[16/10] overflow-hidden bg-black/40">
                <img src={p.img} alt={`${p.title} cover`} loading="lazy" decoding="async"
                  className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <span className="w-fit rounded-full bg-purple-600 px-3 py-1 font-archivo text-xs font-bold uppercase tracking-wider text-white shadow-[2px_2px_0_#22d3ee,-2px_-2px_0_#ff5a64]">
                  {p.place} place
                </span>
                <h3 className="min-h-[2.75rem] font-archivo text-lg font-bold leading-snug">{p.title}</h3>
                <p className="text-sm leading-relaxed text-neutral-300">{p.developer}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-12">
          <Link to="/Games" className={`inline-flex items-center gap-3 px-7 py-3 font-archivo font-bold text-white transition ${t.cta}`}>
            See all games on the Games page <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </section>

      {/* Speaker Series (moved here from the homepage) */}
      <SpeakerSeries />

      {/* Thank you */}
      <section className="mx-auto max-w-5xl px-6 sm:px-12 pt-24 pb-28">
        <div className={`flex flex-col gap-6 p-6 sm:p-10 md:flex-row md:items-center md:justify-between ${t.panel}`}>
          <div className="max-w-xl">
            <h2 className="brick-sans !pt-0 text-2xl sm:text-4xl">Congratulations to all winners</h2>
            <p className="mt-3 font-body text-neutral-300 leading-relaxed">
              We are incredibly proud of all the amazing projects showcased at our game jams, including the QGDC Fall 2026 Game Jam.
              A huge thank you to every participant, and a special shoutout to our winners for their outstanding creativity and hard work.
            </p>
          </div>
          <a href="https://qugamedev.itch.io/" target="_blank" rel="noopener noreferrer"
            className={`shrink-0 self-start px-7 py-3 font-archivo font-bold text-white transition ${t.cta}`}>
            View all submissions
          </a>
        </div>
      </section>
    </div>
  );
}

export default Gamejam;

// Events header banner.
// To use one event photo instead of the jam-cover collage, import it above and
// set EVENT_BANNER_PHOTO to that import (e.g. import jamPhoto from "...jpg";).
const EVENT_BANNER_PHOTO = null;

const bannerPanels = [
  { src: brickyCover, alt: "Bricky Blocky Stacky cover", cls: "left-[4%] top-[14%] w-[34%] h-[72%] -rotate-6" },
  { src: handleCover, alt: "Handle With Cannon cover", cls: "left-[33%] top-[6%] w-[34%] h-[78%] rotate-3 z-10" },
  { src: bombrushCover, alt: "BombRush cover", cls: "left-[62%] top-[16%] w-[34%] h-[72%] -rotate-3" },
];

function EventBanner({ photo = EVENT_BANNER_PHOTO, caption = "Fall 2026 Game Jam" }) {
  return (
    <div className="relative mt-10 h-56 sm:h-72 md:h-80 w-full overflow-hidden rounded-xl bg-gradient-to-br from-purple-900 via-[#1a1030] to-fuchsia-900 shadow-[4px_4px_0_#22d3ee,-4px_-4px_0_#ff5a64]" data-aos="fade-up" data-aos-offset="0">
      {photo ? (
        <img src={photo} alt={caption} className="absolute inset-0 h-full w-full object-cover" loading="lazy" decoding="async" />
      ) : (
        bannerPanels.map((p) => (
          <div key={p.alt} className={`absolute ${p.cls} overflow-hidden rounded-md border-2 border-white/80 bg-black/40 shadow-[3px_3px_0_#22d3ee,-3px_-3px_0_#ff5a64]`}>
            <img src={p.src} alt={p.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          </div>
        ))
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" aria-hidden="true" />
      <p className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5 rounded-md bg-purple-600 px-3 py-1 font-archivo text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-[2px_2px_0_#22d3ee,-2px_-2px_0_#ff5a64]">
        {caption}
      </p>
    </div>
  );
}
