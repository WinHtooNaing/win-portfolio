import { Snowfall } from "./snowfall";
import { profile } from "../site-data";
import { ScrollProgress } from "./motion/reveal";

const navItems = [
  {
    href: "#home",
    label: "Home",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m3.5 10 8.5-7 8.5 7" />
        <path d="M5.5 9v11h13V9M9.5 20v-6h5v6" />
      </svg>
    ),
  },
  {
    href: "#about",
    label: "About",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="7.5" r="3.5" />
        <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
      </svg>
    ),
  },
  {
    href: "#experience",
    label: "Experience",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="7" width="18" height="14" rx="2" />
        <path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2" />
      </svg>
    ),
  },
  {
    href: "#projects",
    label: "Projects",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 6.5h7l2 2H21V19H3z" />
        <path d="M9 13.5 7 15l2 1.5M15 13.5 17 15l-2 1.5M13.5 13l-3 4" />
      </svg>
    ),
  },
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ScrollProgress />
      <Snowfall />
      <header className="site-header">
        <nav className="icon-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              className="icon-nav__link"
              href={item.href}
              key={item.href}
              aria-label={item.label}
              title={item.label}
            >
              {item.icon}
            </a>
          ))}
          <span className="icon-nav__divider" aria-hidden="true" />
          <a className="site-header__cta" href="#contact">
            Let’s talk <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      {children}

      <footer className="site-footer">
        <a href="#home" className="site-footer__brand">
          {profile.shortName}<span>.</span>
        </a>
        <p>© {new Date().getFullYear()} {profile.name}. Built with care.</p>
        <a href="#home" className="site-footer__top">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </footer>
    </>
  );
}
