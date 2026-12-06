"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { content } from "@/lib/content";
import { href, type Locale, type Page } from "@/lib/routes";
export function Header({ locale, page }: { locale: Locale; page: Page }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const d = content[locale];
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  useEffect(() => {
    if (!open) return;
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);
  return (
    <>
      <a className="skip-link" href="#main">
        {d.skip}
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <Link
            className="logo"
            href={href(locale, "home")}
            aria-label="Huurbaken"
          >
            <Image
              src="/brand/logo.svg"
              alt="HUURBAKEN"
              width={235}
              height={48}
              loading="eager"
            />
          </Link>
          <nav
            className="desktop-nav"
            aria-label={locale === "nl" ? "Hoofdnavigatie" : "Main navigation"}
          >
            {(["process", "properties", "about"] as Page[]).map((p) => (
              <Link
                key={p}
                href={href(locale, p)}
                aria-current={page === p ? "page" : undefined}
              >
                {d.nav[p]}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <div className="language-switch" aria-label={d.language}>
              <Link
                href={href("nl", page)}
                hrefLang="nl"
                lang="nl"
                aria-current={locale === "nl" ? "true" : undefined}
              >
                NL
              </Link>
              <span>/</span>
              <Link
                href={href("en", page)}
                hrefLang="en"
                lang="en"
                aria-current={locale === "en" ? "true" : undefined}
              >
                EN
              </Link>
            </div>
            <Link
              className="button primary header-cta"
              href={href(locale, "contact")}
            >
              {d.headerAssess}
            </Link>
            <button
              className="menu-toggle"
              ref={toggle}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? d.close : d.menu}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <nav
          id="mobile-navigation"
          className={`mobile-nav ${open ? "is-open" : ""}`}
          aria-label={
            locale === "nl" ? "Mobiele navigatie" : "Mobile navigation"
          }
        >
          {(
            ["home", "process", "properties", "about", "contact"] as Page[]
          ).map((p) => (
            <Link
              key={p}
              href={href(locale, p)}
              aria-current={page === p ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {d.nav[p]}
            </Link>
          ))}
        </nav>
      </header>
    </>
  );
}
