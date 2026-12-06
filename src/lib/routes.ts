export const locales = ["nl", "en"] as const;
export type Locale = (typeof locales)[number];
export type Page =
  "home" | "process" | "properties" | "about" | "contact" | "privacy";
export const slugs: Record<Locale, Record<Page, string>> = {
  nl: {
    home: "",
    process: "werkwijze",
    properties: "vastgoed",
    about: "over-ons",
    contact: "contact",
    privacy: "privacy",
  },
  en: {
    home: "",
    process: "how-it-works",
    properties: "property-types",
    about: "about",
    contact: "contact",
    privacy: "privacy",
  },
};
export const href = (locale: Locale, page: Page) =>
  `/${locale}${slugs[locale][page] ? "/" + slugs[locale][page] : ""}`;
export function resolvePage(locale: Locale, slug: string[]): Page | undefined {
  return (Object.keys(slugs[locale]) as Page[]).find(
    (key) => slugs[locale][key] === slug.join("/"),
  );
}
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://huurbaken.example";
