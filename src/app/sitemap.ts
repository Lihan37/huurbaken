import type { MetadataRoute } from "next";
import { locales, slugs, href, siteUrl, type Page } from "@/lib/routes";
export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    (Object.keys(slugs[locale]) as Page[]).map((page) => ({
      url: siteUrl + href(locale, page),
      alternates: {
        languages: {
          nl: siteUrl + href("nl", page),
          en: siteUrl + href("en", page),
        },
      },
    })),
  );
}
