"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { skills, type Locale } from "@/data/content";

interface SkillGroupProps {
  title: string;
  items: string[];
  delay?: number;
}

function SkillGroup({ title, items, delay = 0 }: SkillGroupProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay }}
    >
      <h3 className="text-sm font-semibold uppercase tracking-wider text-muted mb-3">
        {title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {items.map((skill) => (
          <Badge key={skill}>{skill}</Badge>
        ))}
      </div>
    </motion.div>
  );
}

export function Skills() {
  const t = useTranslations("skills");
  const locale = useLocale() as Locale;

  const groups = [
    { key: "languages", items: skills.languages },
    { key: "frameworks", items: skills.frameworks },
    { key: "databases", items: skills.databases },
    { key: "tools", items: [...skills.tools, ...skills.networking] },
    { key: "maps", items: skills.maps },
    { key: "soft", items: skills.soft[locale] },
  ];

  return (
    <section id="skills" className="py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading>{t("heading")}</SectionHeading>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((group, i) => (
            <SkillGroup
              key={group.key}
              title={t(group.key)}
              items={group.items}
              delay={i * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
