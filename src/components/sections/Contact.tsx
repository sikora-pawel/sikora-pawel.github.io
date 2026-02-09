"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { personalInfo } from "@/data/content";

export function Contact() {
  const t = useTranslations("contact");

  return (
    <section id="contact" className="py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading>{t("heading")}</SectionHeading>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="max-w-lg"
        >
          <p className="text-muted leading-relaxed mb-8">{t("description")}</p>

          <div className="space-y-4">
            <a
              href={`mailto:${personalInfo.email}`}
              className="flex items-center gap-4 rounded-xl border border-border bg-surface p-4 transition-colors hover:bg-surface-hover group"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/15 text-accent">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-sm text-muted">{t("email")}</p>
                <p className="font-medium group-hover:text-accent transition-colors">
                  {personalInfo.email}
                </p>
              </div>
            </a>

            <a
              href={`tel:${personalInfo.phone.replace(/[^+\d]/g, "")}`}
              className="flex items-center gap-4 rounded-xl border border-border bg-surface p-4 transition-colors hover:bg-surface-hover group"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/15 text-accent">
                <Phone size={20} />
              </div>
              <div>
                <p className="text-sm text-muted">{t("phone")}</p>
                <p className="font-medium group-hover:text-accent transition-colors">
                  {personalInfo.phone}
                </p>
              </div>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
