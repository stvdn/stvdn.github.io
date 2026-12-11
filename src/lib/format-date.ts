import type { Locale } from "@/i18n/config";

const dateLocale: Record<Locale, string> = {
  en: "en-US",
  es: "es-ES",
};

/** Formats a YYYY-MM-DD post date. UTC keeps the day from shifting in negative-offset time zones. */
export function formatPostDate(date: string, locale: Locale): string {
  return new Date(date).toLocaleDateString(dateLocale[locale], {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
