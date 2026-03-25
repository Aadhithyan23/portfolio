import { NavLink } from "react-router-dom";
import Container from "./Container.jsx";
import { useState } from "react";
import { profile } from "../../data/profile.js";
import profileImage from "../../assets/images/profile.jpeg";


const linkBase =
  "text-sm font-medium text-slate-300 hover:text-white transition";
const activeClass = "text-white";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/projects", label: "Projects" },
    { to: "/experience", label: "Experience" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-slate-950/70 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
            <span className="border-2 border-white rounded-full h-8 w-8 overflow-hidden">
              <img src={profileImage} />
            </span>
          </span>
          <span className="font-semibold tracking-tight">{profile.name}</span>
        </NavLink>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `${linkBase} ${isActive ? activeClass : ""}`
              }
            >
              {l.label}
            </NavLink>
          ))}

          <a
            href="/resume.pdf"
            className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-slate-200 transition"
          >
            Resume
          </a>
        </nav>

        <button
          className="md:hidden rounded-xl border border-white/10 px-3 py-2 text-sm"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          Menu
        </button>
      </Container>

      {open && (
        <div className="border-t border-white/10 md:hidden">
          <Container className="py-3">
            <div className="flex flex-col gap-3">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `py-1 ${linkBase} ${isActive ? activeClass : ""}`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <a
                href="/resume.pdf"
                className="mt-2 inline-flex w-fit rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-950"
              >
                Resume
              </a>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}