"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import { Bike, Cpu, Dumbbell, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { personalInfo, type Locale } from "@/data/content";

const interestIcons = [Bike, Bike, Dumbbell, Cpu];

export function About() {
  const t = useTranslations("about");
  const locale = useLocale() as Locale;

  return (
    <section id="about" className="py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading>{t("heading")}</SectionHeading>

        <div className="grid gap-12 md:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2 space-y-4 text-muted leading-relaxed"
          >
            <p>{t("bio1")}</p>
            <p>{t("bio2")}</p>
            <p>{t("bio3")}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="rounded-xl border border-border bg-surface p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted mb-4">
                {locale === "en" ? "Interests" : "Zainteresowania"}
              </h3>
              <ul className="space-y-3">
                {personalInfo.interests[locale].map((interest, i) => {
                  const Icon = interestIcons[i] || Sparkles;
                  return (
                    <li key={i} className="flex items-start gap-3 text-sm text-muted">
                      <Icon size={16} className="mt-0.5 text-accent flex-shrink-0" />
                      {interest}
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
