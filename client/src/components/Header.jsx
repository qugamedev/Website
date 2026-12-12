import React from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/images/qgdc_logo.png";
import { Menu, MenuButton, MenuList, MenuItem, IconButton, Hide } from "@chakra-ui/react";
import { HamburgerIcon } from "@chakra-ui/icons";
import { MEMBER_FORM_URL } from "./Heroes.jsx";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/GameJam", label: "Events" },
  { to: "/Games", label: "Games" },
  { to: "/About", label: "About" },
];

// Design A "Polish" (the club's pick) is the only style.
const T = {
  bar: "bg-black/55 backdrop-blur-md border border-white/10 rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.35)]",
  link: "px-4 py-2 rounded-full text-sm lg:text-base font-bold text-white/75 hover:text-white hover:bg-white/10 transition",
  active: "!text-white bg-purple-600 hover:bg-purple-600 shadow-[3px_3px_0_#22d3ee,-3px_-3px_0_#ff5a64]",
  cta: "px-5 py-2 rounded-full text-sm lg:text-base font-bold bg-white text-black hover:bg-cyan-300 transition",
  ctaLabel: "Join Us",
  font: "font-archivo",
};

function Header() {
  const { pathname } = useLocation();
  const isActive = (to) => (to === "/" ? pathname === "/" || pathname === "/home" : pathname.toLowerCase() === to.toLowerCase());

  return (
    <header className="fixed top-0 left-0 z-50 w-full px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div className={`pointer-events-auto mx-auto max-w-6xl flex items-center justify-between gap-4 pl-3 pr-3 sm:pr-4 py-2 text-white ${T.bar} ${T.font}`}>
        <Link to="/" aria-label="QGDC home" className="flex items-center gap-3 shrink-0 group">
          <img src={logo} alt="" className="h-11 sm:h-12 w-auto transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105" />
          <span className="hidden lg:block leading-tight text-sm font-bold tracking-wide">
            Queen's <span className="text-cyan-300">Game Dev</span> Club
          </span>
        </Link>

        <nav aria-label="Main" className="hidden md:flex items-center gap-1 lg:gap-2">
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to} aria-current={isActive(l.to) ? "page" : undefined}
              className={`${T.link} ${isActive(l.to) ? T.active : ""}`}>
              {l.label}
            </Link>
          ))}
        </nav>

        <a href={MEMBER_FORM_URL} target="_blank" rel="noopener noreferrer" className={`hidden md:inline-block shrink-0 ${T.cta}`}>
          {T.ctaLabel}
        </a>

        <Hide above="md">
          <Menu>
            <MenuButton as={IconButton} aria-label="Pages" icon={<HamburgerIcon />} variant="outline" colorScheme="whiteAlpha" color="white" />
            <MenuList bg="#121214" borderColor="whiteAlpha.300">
              {LINKS.map((l) => (
                <Link key={l.to} to={l.to}>
                  <MenuItem bg="transparent" color={isActive(l.to) ? "#c9b6ff" : "white"} _hover={{ bg: "whiteAlpha.200" }}>{l.label}</MenuItem>
                </Link>
              ))}
              <a href={MEMBER_FORM_URL} target="_blank" rel="noopener noreferrer">
                <MenuItem bg="transparent" color="#22d3ee" _hover={{ bg: "whiteAlpha.200" }}>{T.ctaLabel}</MenuItem>
              </a>
            </MenuList>
          </Menu>
        </Hide>
      </div>
    </header>
  );
}

export default Header;
