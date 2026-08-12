"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { navigation } from "./site-content";

export function SiteNavigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const wasMenuOpen = useRef(false);

  useEffect(() => {
    const updateScrolled = () => {
      const hero = document.getElementById("home");
      const heroTravel = hero
        ? Math.max(1, hero.offsetHeight - window.innerHeight)
        : window.innerHeight;
      const surfaceThreshold = hero
        ? hero.offsetTop + heroTravel
        : window.innerHeight;
      setScrolled(window.scrollY > surfaceThreshold);
    };
    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    window.addEventListener("resize", updateScrolled, { passive: true });

    const sections = navigation
      .map((item) => document.getElementById(item.section))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: "-18% 0px -58%", threshold: [0.01, 0.2, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => {
      window.removeEventListener("scroll", updateScrolled);
      window.removeEventListener("resize", updateScrolled);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-is-open", menuOpen);
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.classList.remove("menu-is-open");
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      window.requestAnimationFrame(() => {
        panelRef.current?.querySelector<HTMLElement>("a")?.focus();
      });
    } else if (wasMenuOpen.current) {
      toggleRef.current?.focus();
    }
    wasMenuOpen.current = menuOpen;
  }, [menuOpen]);

  return (
    <header
      className="site-nav"
      data-scrolled={scrolled}
      data-menu-open={menuOpen}
    >
      <div className="site-nav__bar">
        <a className="site-nav__brand" href="#home" aria-label="Rehn Trauringe home">
          <Image
            src="/media/rehn-trauringe-logo.png"
            alt=""
            width={300}
            height={97}
            priority
          />
        </a>

        <nav className="site-nav__desktop" aria-label="Primary navigation">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              data-active={activeSection === item.section}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a className="button button--nav site-nav__cta" href="#contact">
          <span>Book a Consultation</span>
        </a>

        <button
          ref={toggleRef}
          className="site-nav__toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </div>

      {menuOpen ? (
        <nav
          ref={panelRef}
          id="mobile-navigation"
          className="site-nav__panel"
          aria-label="Mobile navigation"
        >
          <div className="site-nav__panel-links">
            {navigation.map((item, index) => (
              <a
                key={item.label}
                href={item.href}
                data-active={activeSection === item.section}
                onClick={() => setMenuOpen(false)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                {item.label}
              </a>
            ))}
          </div>
          <a
            className="button button--primary site-nav__panel-cta"
            href="#contact"
            onClick={() => setMenuOpen(false)}
          >
            <span>Book a Consultation</span>
          </a>
        </nav>
      ) : null}
    </header>
  );
}
