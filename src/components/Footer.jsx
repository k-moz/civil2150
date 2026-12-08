import { Link } from "react-router-dom";
import Container from "./Container.jsx";
import { navItems } from "../data/navigation.js";
import { site } from "../data/site.js";

export default function Footer() {
  return (
    <footer className="mt-24 bg-navy text-white">
      <Container className="grid gap-10 py-12 md:grid-cols-[1fr_auto]">
        <div>
          <p className="font-heading text-lg font-bold">{site.name}</p>
          <p className="mt-1 text-sm text-slate-300">
            {site.program} · {site.university}
          </p>
          <p className="mt-1 text-sm text-slate-300">
            {site.course.code} — {site.course.title} · {site.term}
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-sm text-slate-300 transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-wrap items-center justify-between gap-2 py-5 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
          <span>© 2026 {site.name}</span>
          <span>{site.course.code} e-Portfolio</span>
        </Container>
      </div>
    </footer>
  );
}
