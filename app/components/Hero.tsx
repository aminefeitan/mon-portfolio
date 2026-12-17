"use client";

import Image from "next/image";
import { ArrowRight, Download, MessageSquare, Send } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useTranslation } from "@/app/lib/i18n";

export default function Hero() {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const isDark = theme === "dark";

  return (
    <section id="hero" className="min-h-[100dvh] flex items-center justify-center relative pt-24 pb-16 md:pt-32 md:pb-24 lg:pb-32 overflow-hidden bg-[var(--th-bg)] border-b-2 border-[var(--th-border)]">
      <div className="max-w-[1100px] mx-auto px-5 md:px-8 relative z-10 w-full">
        {/* ========================================================= */}
        {/* DESKTOP LAYOUT (Screen >= 1024px)                        */}
        {/* ========================================================= */}
        <div className="hidden lg:grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Text */}
          <div>
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5 mb-6">
              <span className="w-6 h-3 bg-[var(--th-accent)] border-2 border-[var(--th-border)] inline-block shrink-0" />
              <span className="font-mono-tech text-[0.78rem] font-semibold tracking-[0.1em] uppercase text-[var(--th-text-secondary)]">
                {t("hero.badge")}
              </span>
            </div>

            {/* Name */}
            <h1 className="font-display text-[clamp(3rem,6vw,5rem)] font-bold leading-[1.02] tracking-[-0.03em] mb-5 text-[var(--th-text-heading)]">
              <span className="underline decoration-[var(--th-accent)] decoration-4 underline-offset-[10px]">
                {t("hero.name")}
              </span>
            </h1>

            {/* Role */}
            <h2 className="font-display text-[clamp(1.1rem,2vw,1.45rem)] font-bold mb-5 leading-snug text-[var(--th-accent)]">
              {t("hero.role")}
            </h2>

            {/* Description */}
            <p className="text-[1.05rem] max-w-[540px] leading-[1.7] mb-9 text-[var(--th-text-secondary)]">
              {t("hero.description")}
            </p>

            {/* CTAs */}
            <div className="flex flex-row gap-3.5 flex-wrap">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("open-chatbot"))}
                className="poster-btn poster-btn-primary group text-[0.95rem]"
              >
                <MessageSquare className="w-4 h-4" />
                {t("hero.askAi")}
              </button>
              <a href="#projects" className="poster-btn poster-btn-secondary group text-[0.95rem]">
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-150" />
                {t("hero.viewProjects")}
              </a>
              <a href="#contact" className="poster-btn poster-btn-secondary group text-[0.95rem]">
                <Send className="w-4 h-4" />
                {t("hero.contactMe")}
              </a>
              <a
                href="/cv-amine-rachidi.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="poster-btn poster-btn-secondary group text-[0.95rem]"
              >
                <Download className="w-4 h-4" />
                {t("hero.downloadCV")}
              </a>
            </div>
          </div>

          {/* Right Visual — Photo Card + Stats (aligned at the same level as Name) */}
          <div className="flex flex-col gap-10 lg:pt-[2.5rem]">
            {/* Photo Card with solid circular accent backdrop */}
            <div className="relative w-72 h-72 lg:w-[340px] lg:h-[340px] mx-auto">
              <div className="absolute inset-0 translate-x-3 translate-y-3 bg-[var(--th-accent)] border-2 border-[var(--th-border)] rounded-full" aria-hidden="true" />
              <div className="relative w-full h-full border-2 border-[var(--th-border)] rounded-full overflow-hidden bg-[var(--th-surface)]">
                <Image
                  src="/photo-amine.jpg.png"
                  alt="Amine Rachidi"
                  width={500}
                  height={500}
                  className="object-cover w-full h-full"
                  priority
                />
              </div>
            </div>

            {/* Compact Stats — editorial large numbers */}
            <div className="grid grid-cols-3 divide-x-2 divide-[var(--th-border-subtle)] pt-2">
              {[
                { value: t("hero.stats.projectsValue"), label: t("hero.stats.projectsLabel") },
                { value: t("hero.stats.internshipsValue"), label: t("hero.stats.internshipsLabel") },
                { value: t("hero.stats.technologiesValue"), label: t("hero.stats.technologiesLabel") },
              ].map((stat) => (
                <div key={stat.label} className="px-3 flex flex-col items-center justify-center text-center">
                  <span className="font-display text-3xl lg:text-4xl font-bold mb-1 text-[var(--th-text-heading)]">
                    {stat.value}
                  </span>
                  <span className="font-mono-tech text-[0.68rem] uppercase tracking-wider font-medium leading-tight text-[var(--th-text-muted)]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* MOBILE & TABLET LAYOUT (Screen < 1024px)                  */}
        {/* ========================================================= */}
        <div className="lg:hidden flex flex-col items-center text-center w-full">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 mb-5">
            <span className="w-5 h-2.5 bg-[var(--th-accent)] border-2 border-[var(--th-border)] inline-block shrink-0" />
            <span className="font-mono-tech text-[0.72rem] sm:text-[0.78rem] font-semibold tracking-[0.08em] uppercase text-[var(--th-text-secondary)]">
              {t("hero.badge")}
            </span>
          </div>

          {/* Photo with circular accent backdrop */}
          <div className="mb-6 flex justify-center w-full">
            <div className="relative w-36 h-36 sm:w-44 sm:h-44">
              <div className="absolute inset-0 translate-x-2 translate-y-2 bg-[var(--th-accent)] border-2 border-[var(--th-border)] rounded-full" aria-hidden="true" />
              <div className="relative w-full h-full border-2 border-[var(--th-border)] rounded-full overflow-hidden bg-[var(--th-surface)]">
                <Image
                  src="/photo-amine.jpg.png"
                  alt="Amine Rachidi"
                  width={300}
                  height={300}
                  className="object-cover w-full h-full"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Name */}
          <h1 className="font-display text-[2.4rem] sm:text-[3rem] font-bold leading-[1.02] tracking-[-0.03em] mb-3 w-full text-[var(--th-text-heading)]">
            <span className="underline decoration-[var(--th-accent)] decoration-4 underline-offset-8">
              {t("hero.name")}
            </span>
          </h1>

          {/* Role */}
          <h2 className="font-display text-[1rem] sm:text-[1.2rem] font-bold mb-4 leading-snug w-full text-[var(--th-accent)]">
            {t("hero.role")}
          </h2>

          {/* Description */}
          <p className="text-[0.92rem] sm:text-[1rem] leading-[1.65] mb-7 w-full max-w-[500px] mx-auto text-[var(--th-text-secondary)]">
            {t("hero.description")}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-[520px] mx-auto mb-8">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open-chatbot"))}
              className="poster-btn poster-btn-primary group text-[0.88rem] w-full sm:w-auto"
            >
              <MessageSquare className="w-4 h-4" />
              {t("hero.askAi")}
            </button>
            <a href="#projects" className="poster-btn poster-btn-secondary group text-[0.88rem] w-full sm:w-auto">
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-150" />
              {t("hero.viewProjects")}
            </a>
            <a href="#contact" className="poster-btn poster-btn-secondary group text-[0.88rem] w-full sm:w-auto">
              <Send className="w-4 h-4" />
              {t("hero.contactMe")}
            </a>
            <a
              href="/cv-amine-rachidi.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="poster-btn poster-btn-secondary group text-[0.88rem] w-full sm:w-auto"
            >
              <Download className="w-4 h-4" />
              {t("hero.downloadCV")}
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 divide-x-2 divide-[var(--th-border-subtle)] w-full max-w-[400px] mx-auto">
            {[
              { value: t("hero.stats.projectsValue"), label: t("hero.stats.projectsLabel") },
              { value: t("hero.stats.internshipsValue"), label: t("hero.stats.internshipsLabel") },
              { value: t("hero.stats.technologiesValue"), label: t("hero.stats.technologiesLabel") },
            ].map((stat) => (
              <div key={stat.label} className="px-2 flex flex-col items-center justify-center text-center">
                <span className="font-display text-2xl sm:text-3xl font-bold mb-0.5 text-[var(--th-text-heading)]">
                  {stat.value}
                </span>
                <span className="font-mono-tech text-[0.58rem] sm:text-[0.62rem] uppercase tracking-wider font-medium leading-tight text-[var(--th-text-muted)]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
