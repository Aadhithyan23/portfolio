import Container from "./Container.jsx";
import { profile } from "../../data/profile.js";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <Container className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="text-sm text-slate-400">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </div>
        <div className="flex gap-4 text-sm">
          {profile.socials.map((s) => (
            <a
              key={s.label}
              className="text-slate-400 hover:text-white"
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel={s.href.startsWith("http") ? "noreferrer" : undefined}
            >
              {s.label}
            </a>
          ))}
        </div>
      </Container>
    </footer>
  );
}