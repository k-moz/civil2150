import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Container from "./Container.jsx";
import { navItems } from "../data/navigation.js";
import { site } from "../data/site.js";

const linkBase =
  "relative inline-flex items-center px-3 py-2 text-sm font-medium transition-colors duration-150";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link to="/" className="group flex flex-col leading-none">
          <span className="font-heading text-[17px] font-bold tracking-tight text-navy">{site.name}</span>
          <span className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            {site.course.code} · Portfolio
          </span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `${linkBase} ${
                      isActive
                        ? "text-steel after:absolute after:inset-x-3 after:-bottom-[13px] after:h-0.5 after:bg-steel"
                        : "text-muted hover:text-navy"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center border border-line text-navy transition-colors hover:border-steel md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </Container>

      {open && (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-line bg-white md:hidden">
          <Container>
            <ul className="py-2">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `flex min-h-11 items-center border-l-2 px-3 text-[15px] font-medium ${
                        isActive ? "border-steel bg-mist text-steel" : "border-transparent text-navy hover:bg-mist"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      )}
    </header>
  );
}
