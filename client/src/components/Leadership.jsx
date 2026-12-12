import { useState } from "react";
import discord_logo from "../assets/images/logos/discord_logo.svg";
import season from "../assets/images/leadership/2026-2027/team.json";

/* Photos for the current season. Any file in the folder can be used by name in team.json.
   Missing files are fine: the card shows initials instead. */
const PHOTOS = import.meta.glob("../assets/images/leadership/2026-2027/*.{jpg,JPG,jpeg,png,webp}", {
  eager: true,
  import: "default",
});
const photoFor = (file) => {
  if (!file) return null;
  const hit = Object.entries(PHOTOS).find(([path]) => path.endsWith("/" + file));
  return hit ? hit[1] : null;
};

/* ─── Team data (from team.json) ───────────────────────────────────── */
const MEMBERS = (season.members || []).map((m) => ({ ...m, img: photoFor(m.image) }));
const CHAIRS = MEMBERS.filter((m) => m.department === "Co-Chairs");
const DEPARTMENTS = Object.values(
  MEMBERS.filter((m) => m.department !== "Co-Chairs").reduce((acc, m) => {
    (acc[m.department] ||= { label: m.department, people: [] }).people.push(m);
    return acc;
  }, {})
).map((d) => {
  const rows = [];
  for (let i = 0; i < d.people.length; i += 3) rows.push(d.people.slice(i, i + 3));
  return { label: d.label, rows };
});

/* ─── Member links (hover / focus / tap) ────────────────────────────────
   A member can have  links: { email, discord, website }  in team.json.
   They are empty for now: the buttons show and can be clicked, but go nowhere
   until a link is filled in.  Email accepts an address or a full mailto: link. */
const NO_LINKS = { email: "", discord: "", website: "" };

/* Team accent colours (card offset and team label) */
const ACCENTS = {
  "Co-Chairs": "#8a4fe8",
  "Website Team": "#22d3ee",
  "Marketing Team": "#FE48EC",
  "Events Team": "#facc15",
};

function LinkButton({ href, label, children }) {
  const live = Boolean(href);
  return (
    <a
      href={live ? href : "#"}
      target={live && !href.startsWith("mailto:") ? "_blank" : undefined}
      rel="noopener noreferrer"
      onClick={(e) => { e.stopPropagation(); if (!live) e.preventDefault(); }}
      aria-label={label}
      title={label}
      className="flex flex-col items-center gap-1 text-white/90 hover:text-white group/btn"
    >
      <span className="grid place-items-center w-9 h-9 rounded-full bg-white/15 ring-1 ring-white/40 transition group-hover/btn:bg-white group-hover/btn:text-black group-focus-visible/btn:bg-white">
        {children}
      </span>
      <span className="text-[10px] font-body font-medium leading-none">{label}</span>
    </a>
  );
}

const icon = "w-[18px] h-[18px]";

const initials = (name) =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("");

/* ─── Reusable member card ──────────────────────────────────────────── */
function MemberCard({ name, role, img, links = NO_LINKS, large = false, accent = "#22d3ee" }) {
  const [open, setOpen] = useState(false); // tap toggles on touch screens
  const [broken, setBroken] = useState(false); // falls back to initials if the photo fails
  const email = links.email && (links.email.includes(":") ? links.email : `mailto:${links.email}`);
  const showPhoto = img && !broken;
  return (
    <div className="flex flex-col items-center">
      <div
        onClick={() => setOpen((o) => !o)}
        className={`qgdc-glitch group relative ${
          large ? "w-48 h-48 sm:w-56 sm:h-56" : "w-36 h-36 sm:w-40 sm:h-40"
        } mb-3`}
      >
        {/* Cyan offset (top-left) */}
        <div className="qgdc-glitch-layer absolute inset-0 -translate-x-1 translate-y-1 rounded-sm" style={{ backgroundColor: accent }} />
        {/* Red offset (bottom-right) */}
        <div className="qgdc-glitch-layer absolute inset-0 translate-x-1 -translate-y-1 bg-red-500 rounded-sm" />
        {/* Photo, or initials when there is no photo */}
        {showPhoto ? (
          <img
            src={img}
            alt={name}
            loading="lazy"
            decoding="async"
            onError={() => setBroken(true)}
            className="relative w-full h-full object-cover rounded-sm"
          />
        ) : (
          <div
            role="img"
            aria-label={`${name} (photo not available)`}
            className="relative w-full h-full rounded-sm bg-[#2a1d45] grid place-items-center brick-sans text-4xl sm:text-5xl font-extrabold text-white/80"
          >
            {initials(name)}
          </div>
        )}
        {/* Links panel */}
        <div
          className={`absolute inset-0 z-10 rounded-sm flex items-end justify-center gap-3 pb-2.5 bg-gradient-to-t from-black/90 via-black/45 to-transparent transition-opacity duration-200
            group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:pointer-events-auto
            ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        >
          <LinkButton href={email} label="Email">
            <svg className={icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
          </LinkButton>
          <LinkButton href={links.discord} label="Discord">
            <img src={discord_logo} alt="" aria-hidden="true" className={`${icon} brightness-0 invert group-hover/btn:invert-0`} />
          </LinkButton>
          <LinkButton href={links.website} label="Website">
            <svg className={icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>
          </LinkButton>
        </div>
      </div>
      <p className="font-bold text-sm sm:text-base text-white text-center">{name}</p>
      <p className="text-xs sm:text-sm text-neutral-300 text-center">{role}</p>
    </div>
  );
}

/* ─── Flat department section ───────────────────────────────────────── */
function DepartmentGroup({ label, rows }) {
  const accent = ACCENTS[label] || "#22d3ee";
  return (
    <div className="mb-16">
      {/* Department label */}
      <div className="flex items-center gap-4 mb-10">
        <div className="flex-1 h-px bg-white/20" />
        <span className="brick-sans text-2xl sm:text-3xl font-extrabold uppercase tracking-widest" style={{ color: accent }}>
          {label}
        </span>
        <div className="flex-1 h-px bg-white/20" />
      </div>

      {/* Rows */}
      <div className="flex flex-col gap-12">
        {rows.map((row, i) => (
          <div key={i} className="flex justify-center gap-x-10 flex-wrap gap-y-10">
            {row.map((m) => (
              <MemberCard key={m.name} name={m.name} role={m.role} img={m.img} links={m.links} accent={accent} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Leadership section (used on the About page) ───────────────────── */
export default function Leadership() {
  return (
    <>
      {/* Heading on the same ribbon style as the Events bands */}
      <section className="qgdc-ribbon qgdc-ribbon-plum mt-24 mb-16 py-12 px-6 sm:px-12 text-center" data-aos="fade-up" data-aos-offset="0">
        <h2 className="brick-sans text-4xl sm:text-6xl font-extrabold uppercase tracking-widest">Leadership</h2>
      </section>

      <section className="relative bg-[#141019]/75 pb-24 px-6 sm:px-12" data-aos="fade-up" data-aos-offset="0">
        <div className="container mx-auto">
          {MEMBERS.length === 0 ? (
            <p className="text-center text-lg text-neutral-300">
              Leadership for {season.season} coming soon.
            </p>
          ) : (
            <>
              {/* Co-Chairs row (centred) */}
              {CHAIRS.length > 0 && (
                <div className="flex justify-center gap-16 mb-16 flex-wrap">
                  {CHAIRS.map((m) => (
                    <MemberCard key={m.name} name={m.name} role={m.role} img={m.img} links={m.links} large accent={ACCENTS["Co-Chairs"]} />
                  ))}
                </div>
              )}

              {/* Department grids with labels */}
              <div>
                {DEPARTMENTS.map((dept) => (
                  <DepartmentGroup key={dept.label} label={dept.label} rows={dept.rows} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
