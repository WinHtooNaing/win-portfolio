import { Snowfall } from "./snowfall";
import { profile } from "../site-data";
import { ScrollProgress } from "./motion/reveal";
import { SiteHeader } from "./site-header";
import { MagneticEffect } from "./motion/magnetic";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ScrollProgress />
      <Snowfall />
      <MagneticEffect />
      <SiteHeader />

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
