import { Link } from "react-router-dom";
import Leadership from "./Leadership.jsx";
import PageBackdrop from "./PageBackdrop.jsx";
import { MEMBER_FORM_URL, DISCORD_URL } from "./Heroes.jsx";

/* About tab: club information and the leadership team.
   The text below is the club description already used on the homepage. */

// Pixel icons drawn in code: each "#" is one square on a small grid.
const ICONS = {
  controller: [
    "..######..",
    ".########.",
    "##.####.##",
    "##.####.##",
    ".########.",
    "..######..",
  ],
  mic: [
    "..####..",
    ".######.",
    ".######.",
    ".######.",
    "..####..",
    "...##...",
    "..####..",
  ],
  bubble: [
    ".######.",
    "########",
    "##.##.##",
    "########",
    "##......",
  ],
};

function PixelIcon({ rows, color }) {
  const w = rows[0].length;
  const h = rows.length;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w * 6} height={h * 6} shapeRendering="crispEdges" aria-hidden="true" className="block">
      {rows.flatMap((row, y) =>
        [...row].map((ch, x) => (ch === "#" ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={color} /> : null))
      )}
    </svg>
  );
}

// Floating "?" blocks for the About intro. Drawn in code in the club palette
// (purple body, cyan and red glitch offset), not a copy of any other game's block.
const QMARK = [
  ".#####.",
  "#.....#",
  "......#",
  ".....#.",
  "....#..",
  ".......",
  "....#..",
];
const QBLOCKS = [
  { top: "30%", left: "4%", delay: "0s", size: 56 },
  { top: "58%", left: "9%", delay: "-1.6s", size: 44 },
  { top: "22%", right: "5%", delay: "-0.8s", size: 48 },
  { top: "72%", right: "10%", delay: "-2.4s", size: 56 },
];
const SPARKS = [
  { sx: "-18px", sy: "-16px", c: "#22d3ee" },
  { sx: "16px", sy: "-18px", c: "#ff5a64" },
  { sx: "-22px", sy: "4px", c: "#FE48EC" },
  { sx: "22px", sy: "6px", c: "#22d3ee" },
  { sx: "0px", sy: "-26px", c: "#ff5a64" },
];

function QuestionBlocks() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-x-clip">
      {QBLOCKS.map((b, i) => (
        <div
          key={i}
          className="qgdc-qblock pointer-events-auto hidden sm:block absolute"
          style={{ top: b.top, left: b.left, right: b.right, animationDelay: b.delay, width: b.size, height: b.size }}
        >
          <div className="qgdc-qblock-body relative h-full w-full grid place-items-center bg-[#8a4fe8] shadow-[3px_3px_0_#22d3ee,-3px_-3px_0_#ff5a64]">
            <PixelIcon rows={QMARK} color="#ffffff" />
          </div>
          {SPARKS.map((sp, j) => (
            <span
              key={j}
              className="qgdc-spark"
              style={{ "--sx": sp.sx, "--sy": sp.sy, background: sp.c, left: "50%", top: "50%" }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

// Same card style as the Games podium cards
const CARD = "group flex flex-col rounded-xl overflow-hidden border border-white/10 bg-[#17171a] p-6 hover:-translate-y-1 hover:shadow-[5px_5px_0_#22d3ee,-5px_-5px_0_#ff5a64] transition";

const WHAT_WE_DO = [
  {
    title: "Game Jams",
    icon: "controller",
    color: "#22d3ee",
    text: "Our biannual game jam, online and in person in Kingston, with a fresh theme each time.",
    to: "/Games",
    label: "See the games",
  },
  {
    title: "Speaker Series",
    icon: "mic",
    color: "#ff5a64",
    text: "Talks and Q&A with people working in game development.",
    to: "/GameJam",
    label: "See the speakers",
  },
  {
    title: "Workshops and socials",
    icon: "bubble",
    color: "#FE48EC",
    text: "Hands-on sessions and casual meetups for members, from first-timers to experienced devs.",
  },
];

function About() {
  return (
    <div className="text-white min-h-screen">
      <PageBackdrop base="#121212" glow="rgba(138,79,232,0.12)" />

      <div className="relative">
        <QuestionBlocks />
        <section className="relative mx-auto max-w-3xl px-6 sm:px-12 pt-36 sm:pt-44 pb-16 text-center">
          <h1 className="brick-sans mt-2 text-5xl sm:text-7xl leading-none">About the club</h1>
          <p className="mt-10 text-base sm:text-lg text-neutral-200 leading-relaxed font-body">
            Officially recognized by the AMS at Queen's University, the Queen's Game Development Club is a hub for passionate game devs in Kingston.
          </p>
        </section>
      </div>

      {/* Mission ribbon (same style as the Events bands) */}
      <section className="qgdc-ribbon qgdc-ribbon-plum my-24 py-20 px-6 sm:px-12 text-center" data-aos="fade-up" data-aos-offset="0">
        <div className="mx-auto max-w-3xl">
          <h2 className="brick-sans text-3xl sm:text-4xl uppercase">Our Mission</h2>
          <p className="mt-4 text-base sm:text-lg text-neutral-200 leading-relaxed font-body">
            We empower, connect, and mentor aspiring game developers through hands-on projects, dynamic community meetups, and innovative learning experiences.
          </p>
        </div>
      </section>

      {/* What we do */}
      <section className="mx-auto max-w-5xl px-6 sm:px-12 pb-24" aria-labelledby="what-we-do" data-aos="fade-up" data-aos-offset="0">
        <h2 id="what-we-do" className="brick-sans text-3xl sm:text-5xl mb-10 text-center">What we do</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {WHAT_WE_DO.map((item) => (
            <article key={item.title} className={CARD}>
              <div className="h-12 flex items-end mb-5">
                <PixelIcon rows={ICONS[item.icon]} color={item.color} />
              </div>
              <h3 className="brick-sans text-2xl !pt-0">{item.title}</h3>
              <p className="mt-2 text-sm sm:text-base text-neutral-300 leading-relaxed">{item.text}</p>
              {item.to && (
                <Link to={item.to} className="mt-auto pt-4 text-sm font-bold text-cyan-300 hover:text-cyan-200">
                  {item.label} <span aria-hidden="true">&rarr;</span>
                </Link>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 sm:px-12 pb-24 text-center" data-aos="fade-up" data-aos-offset="0">
        <h2 className="brick-sans mt-14 text-3xl sm:text-4xl uppercase">Our History</h2>
        <p className="mt-4 text-base sm:text-lg text-neutral-400 leading-relaxed font-body">
          [Placeholder: the club's founding year and history. To be written by the club.]
        </p>

        <h2 className="brick-sans mt-14 text-3xl sm:text-4xl uppercase">Join Our Community</h2>
        <p className="mt-4 text-base sm:text-lg text-neutral-200 leading-relaxed font-body">
          Passionate about game development? Be a part of our vibrant community where creativity and innovation thrive.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a href={MEMBER_FORM_URL} target="_blank" rel="noopener noreferrer"
            className="bouncy px-7 py-3 font-bold font-archivo rounded-md bg-[#8a4fe8] hover:bg-[#7a3fd8] transition">
            Official Club Member Application Form
          </a>
          <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer"
            className="bouncy px-7 py-3 font-bold font-archivo rounded-md border-2 border-[#c9b6ff] hover:bg-white/10 transition">
            Join the Discord
          </a>
        </div>
      </section>

      <Leadership />
    </div>
  );
}

export default About;
