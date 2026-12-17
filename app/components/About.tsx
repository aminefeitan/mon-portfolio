"use client";

import { Network, Layers, Code2, Database, Map, Lock, Award, Briefcase, GraduationCap } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useTranslation } from "@/app/lib/i18n";

export default function About() {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const isDark = theme === "dark";

  const interests = [
    { icon: <Network className="w-6 h-6" />, text: t("about.interests.is") },
    { icon: <Layers className="w-6 h-6" />, text: t("about.interests.architecture") },
    { icon: <Code2 className="w-6 h-6" />, text: t("about.interests.fullstack") },
    { icon: <Database className="w-6 h-6" />, text: t("about.interests.dataModeling") },
    { icon: <Map className="w-6 h-6" />, text: t("about.interests.geospatial") },
    { icon: <Lock className="w-6 h-6" />, text: t("about.interests.api") },
  ];

  return (
    <section id="about" className="py-20 md:py-28 relative overflow-hidden bg-[var(--th-bg-alt)] border-b-2 border-[var(--th-border)]">
      <div className="max-w-[1100px] mx-auto px-5 md:px-8 relative z-10">
        <div className="mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-5 h-2.5 bg-[var(--th-accent)] border-2 border-[var(--th-border)] inline-block shrink-0" />
            <span className="font-mono-tech text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-[var(--th-text-secondary)]">
              01 / {t("about.title")}
            </span>
          </div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.08] tracking-[-0.03em] mb-3 text-[var(--th-text-heading)]">
            <span className="underline decoration-[var(--th-accent)] decoration-4 underline-offset-8">{t("about.title")}</span>
          </h2>
          <p className="max-w-2xl text-base md:text-lg text-[var(--th-text-secondary)]">
            {t("about.subtitle")}
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 md:gap-8 items-start">

          {/* Main Content Area - Span 7 */}
          <div className="lg:col-span-7 flex flex-col gap-6">

            {/* Main Bio Card */}
            <div className="p-6 md:p-8 border-2 border-[var(--th-border)] rounded-[4px] bg-[var(--th-surface)]">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-11 h-11 rounded-[4px] border-2 border-[var(--th-border)] bg-[var(--th-accent)] text-[var(--th-accent-ink)] flex items-center justify-center shrink-0">
                  <Code2 className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl md:text-2xl font-bold text-[var(--th-text-heading)]">{t("about.journeyTitle")}</h3>
              </div>

              <div className="text-[0.95rem] md:text-[1.05rem] leading-relaxed space-y-3 md:space-y-4 text-[var(--th-text-secondary)]">
                <p>
                  {t("about.journeyP1")}
                </p>
                <p>
                  {t("about.journeyP2")}
                </p>
              </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-5 md:p-6 border-2 border-[var(--th-border)] rounded-[4px] bg-[var(--th-surface)] flex flex-col items-center justify-center text-center">
                <div className="w-11 h-11 rounded-[4px] border-2 border-[var(--th-border)] bg-[var(--th-bg-alt)] text-[var(--th-text-heading)] flex items-center justify-center mb-3">
                  <Briefcase className="w-5 h-5" />
                </div>
                <span className="font-display text-xl md:text-2xl font-bold mb-1 text-[var(--th-text-heading)]">{t("about.trainingCardTitle")}</span>
                <span className="font-mono-tech text-xs md:text-sm text-[var(--th-text-muted)]">{t("about.trainingCardSub")}</span>
              </div>
              <div className="p-5 md:p-6 border-2 border-[var(--th-border)] rounded-[4px] bg-[var(--th-surface)] flex flex-col items-center justify-center text-center">
                <div className="w-11 h-11 rounded-[4px] border-2 border-[var(--th-border)] bg-[var(--th-bg-alt)] text-[var(--th-text-heading)] flex items-center justify-center mb-3">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <span className="font-display text-xl md:text-2xl font-bold mb-1 text-[var(--th-text-heading)]">{t("about.schoolCardTitle")}</span>
                <span className="font-mono-tech text-xs md:text-sm text-[var(--th-text-muted)]">{t("about.schoolCardSub")}</span>
              </div>
            </div>

          </div>

          {/* Right Column - Span 5 */}
          <div className="lg:col-span-5 flex flex-col gap-6 h-full">
            <div className="p-6 md:p-8 border-2 border-[var(--th-border)] rounded-[4px] bg-[var(--th-surface)] h-full flex flex-col">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-11 h-11 rounded-[4px] border-2 border-[var(--th-border)] bg-[var(--th-accent)] text-[var(--th-accent-ink)] flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-[var(--th-text-heading)]">{t("about.interestsTitle")}</h3>
              </div>

              <div className="flex flex-col gap-4 flex-grow justify-center">
                {interests.map((item, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 group ${isDark
                      ? "bg-[var(--th-accent)]/15 border-[var(--th-border)] hover:bg-[var(--th-accent)]/15 hover:border-[var(--th-border)]"
                      : "bg-[var(--th-accent)]/15 border-[var(--th-border)] hover:bg-[var(--th-accent)]/15 hover:border-[var(--th-border)]"
                      }`}
                  >
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center group-hover:scale-110 transition-all duration-300 ${isDark ? "bg-[var(--th-accent)]/15 border border-[var(--th-border)] text-[var(--th-accent)]" : "bg-[var(--th-accent)]/15 border border-[var(--th-border)] text-[var(--th-accent)]"}`}>
                      {item.icon}
                    </div>
                    <span className={`text-[0.95rem] font-medium transition-colors ${isDark ? "text-slate-300 group-hover:text-white" : "text-slate-600 group-hover:text-slate-900"}`}>
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
