"use client";

import Link from "next/link";
import { useState, useEffect, useCallback } from "react";
import { Sun, Moon, Globe } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useTranslation } from "@/app/lib/i18n";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { t, locale, toggleLocale } = useTranslation();

  const navLinks = [
    { href: "#hero", label: t("nav.home") },
    { href: "#about", label: t("nav.about") },
    { href: "#experience", label: t("nav.experience") },
    { href: "#skills", label: t("nav.skills") },
    { href: "#certifications", label: t("nav.certifications") },
    { href: "#projects", label: t("nav.projects") },
    { href: "#contact", label: t("nav.contact") },
  ];

  // Track active section and navbar background on scroll
  useEffect(() => {
    const sectionIds = ["hero", "about", "experience", "skills", "certifications", "projects", "contact"];

    const updateScrollState = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      // Update navbar background blur
      setScrolled(scrollY > 30);

      // Bottom of page -> highlight contact
      if (scrollY + windowHeight >= documentHeight - 50) {
        setActive("#contact");
        return;
      }

      // Top of page -> highlight hero
      if (scrollY < 100) {
        setActive("#hero");
        return;
      }

      // Target offset from top (header height + safe margin)
      const targetOffset = 180;
      let currentSection = "";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= targetOffset && rect.bottom > targetOffset) {
          currentSection = `#${id}`;
          break;
        }
      }

      if (currentSection) {
        setActive(currentSection);
      }
    };

    updateScrollState();

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateScrollState();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNavClick = useCallback(
    (href: string) => {
      setActive(href);
      setMenuOpen(false);
    },
    []
  );

  const isDark = theme === "dark";

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-[padding,background-color,border-color] duration-200 ${scrolled
          ? "py-3 md:py-3.5 bg-[var(--th-nav-bg)] border-b-2 border-[var(--th-border)]"
          : "py-4 md:py-5 bg-[var(--th-nav-bg)] border-b-2 border-transparent"
          }`}
      >
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="group no-underline relative z-[60] focus-visible:outline-2 focus-visible:outline-[var(--th-accent)] focus-visible:outline-offset-4">
            <span className="font-display text-[1.35rem] md:text-[1.5rem] font-bold tracking-[-0.03em] text-[var(--th-text-heading)]">
              Amine<span className="text-[var(--th-accent)]">.</span>
            </span>
          </Link>

          {/* Desktop Nav links + Actions */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            <ul className="flex list-none gap-5 lg:gap-7 m-0 p-0">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setActive(link.href)}
                    data-active={active === link.href}
                    className={`poster-link text-[0.9rem] font-semibold tracking-tight transition-colors duration-150 ${active === link.href
                      ? "text-[var(--th-accent)]"
                      : "text-[var(--th-text-primary)] hover:text-[var(--th-accent)]"
                      }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Language Toggle Button */}
            <button
              onClick={toggleLocale}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-[4px] border-2 border-[var(--th-border)] bg-[var(--th-surface)] text-[var(--th-text-primary)] font-mono-tech text-[0.78rem] font-bold uppercase shadow-[3px_3px_0_var(--th-shadow-ink)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_var(--th-shadow-ink)] hover:bg-[var(--th-accent)] hover:text-[var(--th-accent-ink)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_var(--th-shadow-ink)] transition-all duration-150 cursor-pointer"
              aria-label={`Changer la langue (actuellement ${locale.toUpperCase()})`}
              title="Changer de langue / Switch language"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{locale === "fr" ? "EN" : "FR"}</span>
            </button>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 flex items-center justify-center rounded-[4px] border-2 border-[var(--th-border)] bg-[var(--th-surface)] text-[var(--th-text-primary)] shadow-[3px_3px_0_var(--th-shadow-ink)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_var(--th-shadow-ink)] hover:bg-[var(--th-accent)] hover:text-[var(--th-accent-ink)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_var(--th-shadow-ink)] transition-all duration-150 cursor-pointer"
              aria-label={isDark ? "Passer en mode clair" : "Passer en mode sombre"}
              title={isDark ? "Mode clair" : "Mode sombre"}
            >
              {isDark ? (
                <Sun className="w-[18px] h-[18px]" />
              ) : (
                <Moon className="w-[18px] h-[18px]" />
              )}
            </button>
          </div>

          {/* Mobile: Language + Theme Toggle + Hamburger */}
          <div className="md:hidden flex items-center gap-2 relative z-[60]">
            {/* Language Toggle Mobile */}
            <button
              onClick={toggleLocale}
              className="h-9 px-2.5 flex items-center gap-1 rounded-[4px] border-2 border-[var(--th-border)] bg-[var(--th-surface)] text-[var(--th-text-primary)] font-mono-tech text-[0.75rem] font-bold uppercase shadow-[2px_2px_0_var(--th-shadow-ink)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all duration-150"
              aria-label={`Changer la langue (${locale.toUpperCase()})`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{locale === "fr" ? "EN" : "FR"}</span>
            </button>

            {/* Theme Toggle Mobile */}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 flex items-center justify-center rounded-[4px] border-2 border-[var(--th-border)] bg-[var(--th-surface)] text-[var(--th-text-primary)] shadow-[2px_2px_0_var(--th-shadow-ink)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all duration-150"
              aria-label={isDark ? "Passer en mode clair" : "Passer en mode sombre"}
            >
              {isDark ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            {/* Hamburger Mobile */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="w-9 h-9 flex items-center justify-center rounded-[4px] border-2 border-[var(--th-border)] bg-[var(--th-surface)] shadow-[2px_2px_0_var(--th-shadow-ink)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all duration-150"
              aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={menuOpen}
            >
              <div className="w-5 h-4 relative flex flex-col justify-between">
                <span
                  className={`block h-[2px] bg-[var(--th-text-primary)] transition-all duration-200 origin-center ${menuOpen ? "rotate-45 translate-y-[7px]" : ""
                    }`}
                />
                <span
                  className={`block h-[2px] bg-[var(--th-text-primary)] transition-all duration-150 ${menuOpen ? "opacity-0 scale-x-0" : "opacity-100"
                    }`}
                />
                <span
                  className={`block h-[2px] bg-[var(--th-text-primary)] transition-all duration-200 origin-center ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""
                    }`}
                />
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-[55] md:hidden transition-opacity duration-200 ${menuOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
          }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-[var(--th-bg)]"
          onClick={() => setMenuOpen(false)}
        />

        {/* Menu content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center px-6">
          {/* Nav links */}
          <ul className="list-none m-0 p-0 flex flex-col items-center gap-3 w-full max-w-[320px]">
            {navLinks.map((link) => (
              <li key={link.href} className="w-full">
                <a
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`block w-full text-center py-3 px-5 rounded-[4px] border-2 text-[1rem] font-display font-bold tracking-tight no-underline transition-all duration-150 ${active === link.href
                    ? "bg-[var(--th-accent)] border-[var(--th-border)] text-[var(--th-accent-ink)] shadow-[4px_4px_0_var(--th-shadow-ink)]"
                    : "bg-[var(--th-surface)] border-[var(--th-border)] text-[var(--th-text-primary)] shadow-[3px_3px_0_var(--th-shadow-ink)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                    }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Bottom decoration in menu */}
          <div className="mt-8 flex flex-col items-center gap-2">
            <div className="w-12 h-[2px] bg-[var(--th-accent)]" />
            <span className="font-mono-tech text-[0.75rem] font-semibold tracking-[0.12em] uppercase text-[var(--th-text-muted)]">
              Amine Rachidi · 2026
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
