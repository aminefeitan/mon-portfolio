"use client";

import { Award, ExternalLink } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useTranslation } from "@/app/lib/i18n";

/* ── Data ────────────────────────────────────────────────────── */

interface Certification {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  link?: string;
  icon: string; // emoji
}

// Placeholder — pas de certifications pour l'instant
const certifications: Certification[] = [];

/* ── Certifications Section ─────────────────────────────────── */

export default function Certifications() {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const isDark = theme === "dark";

  // Si aucune certification, on affiche un message d'information
  if (certifications.length === 0) {
    return (
      <section id="certifications" className="py-20 md:py-28 relative overflow-hidden bg-[var(--th-bg)] border-b-2 border-[var(--th-border)]">
        <div className="max-w-[1100px] mx-auto px-5 md:px-8 relative z-10">
          <div className="mb-10 md:mb-14">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-5 h-2.5 bg-[var(--th-accent)] border-2 border-[var(--th-border)] inline-block shrink-0" />
              <span className="font-mono-tech text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-[var(--th-text-secondary)]">
                04 / {t("certifications.title")}
              </span>
            </div>
            <h2 className="font-display text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.08] tracking-[-0.03em] mb-3 text-[var(--th-text-heading)]">
              <span className="underline decoration-[var(--th-accent)] decoration-4 underline-offset-8">{t("certifications.title")}</span>
            </h2>
            <p className="max-w-2xl text-base md:text-lg text-[var(--th-text-secondary)]">
              {t("certifications.subtitle")}
            </p>
          </div>

          <div className="p-8 md:p-12 border-2 border-[var(--th-border)] rounded-[4px] bg-[var(--th-surface)] text-center max-w-[600px] mx-auto">
            <div className="w-14 h-14 rounded-[4px] border-2 border-[var(--th-border)] bg-[var(--th-accent)] text-[var(--th-accent-ink)] flex items-center justify-center mx-auto mb-6">
              <Award className="w-7 h-7" />
            </div>
            <h3 className="font-display text-xl font-bold mb-3 text-[var(--th-text-heading)]">
              {t("certifications.inProgressTitle")}
            </h3>
            <p className="text-[0.95rem] leading-relaxed m-0 text-[var(--th-text-secondary)]">
              {t("certifications.inProgressDesc")}
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="certifications" className="py-20 md:py-32 relative overflow-hidden section-divider">
      {/* Background orbs */}
      <div className="orb w-[500px] h-[500px] bg-[var(--th-accent)]/15 absolute -top-[5%] -left-[10%] animate-[pulse-glow_7s_ease-in-out_infinite]" />
      <div className="orb w-[400px] h-[400px] bg-[var(--th-accent)]/15 absolute -bottom-[10%] -right-[5%] animate-[pulse-glow_9s_ease-in-out_infinite_2s]" />

      <div className="max-w-[1100px] mx-auto px-5 md:px-8 relative z-10">
        <div className="text-center mb-10 md:mb-16 animate-fade-up">
          <h2 className="section-title mb-4">{t("certifications.title")}</h2>
          <p className={`max-w-2xl mx-auto text-base md:text-lg ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            {t("certifications.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
          {certifications.map((cert, index) => (
            <div
              key={cert.id}
              className="glass flex flex-col group h-full animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl from-[var(--th-accent)] to-transparent rounded-bl-full opacity-0 group-hover:opacity-50 transition-opacity duration-500" />

              <div className="p-5 md:p-7 flex flex-col h-full gap-4 relative z-10">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl shrink-0 transition-all duration-300 group-hover:scale-110 ${isDark ? "bg-[var(--th-accent)]/15 border border-[var(--th-border)]" : "bg-[var(--th-accent)]/15 border border-[var(--th-border)]"}`}>
                  {cert.icon}
                </div>

                {/* Title */}
                <h3 className={`text-lg font-bold m-0 leading-tight transition-colors ${isDark ? "text-white group-hover:text-[var(--th-accent)]" : "text-slate-900 group-hover:text-[var(--th-accent)]"}`}>
                  {cert.title}
                </h3>

                {/* Issuer + Date */}
                <div className="flex items-center gap-3 flex-wrap">
                  <span className={`text-[0.85rem] font-semibold ${isDark ? "text-[var(--th-accent)]" : "text-[var(--th-accent)]"}`}>
                    {cert.issuer}
                  </span>
                  {cert.date && (
                    <span className={`text-[0.8rem] ${isDark ? "text-slate-500" : "text-slate-400"}`}>
                      {cert.date}
                    </span>
                  )}
                </div>

                {/* Verification Link */}
                {cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-auto inline-flex items-center gap-2 text-[0.85rem] font-semibold no-underline transition-colors ${isDark ? "text-[var(--th-accent)] hover:text-[var(--th-accent)]" : "text-[var(--th-accent)] hover:text-[var(--th-accent)]"}`}
                  >
                    <ExternalLink className="w-4 h-4" />
                    Voir le certificat
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
