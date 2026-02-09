"use client";

import { useLocale } from "next-intl";
import { usePathname } from "next/navigation";
import { Languages } from "lucide-react";

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const otherLocale = locale === "en" ? "pl" : "en";
  const newPath = pathname.replace(`/${locale}`, `/${otherLocale}`);

  return (
    <a
      href={newPath}
      className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm text-muted hover:text-foreground hover:bg-surface transition-colors"
      title={otherLocale === "en" ? "Switch to English" : "Przełącz na polski"}
    >
      <Languages size={16} />
      <span className="font-medium uppercase">{otherLocale}</span>
    </a>
  );
}
