import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  House,
  Handshake,
  ShieldCheck,
  Check,
  Plus,
  MoveUpRight,
  Sprout,
} from "lucide-react";
import { content } from "@/lib/content";
import { href, type Locale, type Page } from "@/lib/routes";
export function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">
        <span />
        {eyebrow}
      </p>
      <h2>{title}</h2>
      {text && <p className="section-description">{text}</p>}
    </div>
  );
}
export function Intro({ locale }: { locale: Locale }) {
  const d = content[locale];
  return (
    <section className="section intro-section">
      <div className="container">
        <div className="intro-top">
          <SectionHeading eyebrow={d.intro.eyebrow} title={d.intro.title} />
          <p>{d.intro.description}</p>
        </div>
        <div className="value-grid">
          {d.intro.cards.map((item, i) => {
            const Icon = [Handshake, House, Sprout][i];
            return (
              <article className="value-card" key={item.title}>
                <span className="icon-tile">
                  <Icon size={25} strokeWidth={1.3} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
const images = [
  "interior.jpg",
  "house.jpg",
  "apartments.jpg",
  "apartments.jpg",
];
export function Properties({
  locale,
  full = false,
}: {
  locale: Locale;
  full?: boolean;
}) {
  const d = content[locale];
  return (
    <section
      className={`section properties-section ${full ? "full-properties" : ""}`}
    >
      <div className="container">
        {!full && (
          <div className="section-top">
            <SectionHeading
              eyebrow={d.properties.eyebrow}
              title={d.properties.title}
            />
            <Link className="text-link" href={href(locale, "properties")}>
              {d.allProperties}
              <span className="link-line" />
            </Link>
          </div>
        )}
        <div className={`property-grid ${full ? "four" : ""}`}>
          {d.properties.items.slice(0, full ? 4 : 3).map((p, i) => (
            <article className="property-card" key={p.title}>
              <div className="property-image">
                <Image
                  src={`/images/${images[i]}`}
                  alt={p.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw"
                />
                <span className="property-category">
                  {i === 0 ? <Building2 size={18} /> : <House size={18} />}
                </span>
              </div>
              <div className="property-copy">
                <p className="small-label">{p.tag}</p>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Process({
  locale,
  full = false,
}: {
  locale: Locale;
  full?: boolean;
}) {
  const d = content[locale];
  return (
    <section
      className={`section process-section ${full ? "process-full" : ""}`}
    >
      <div className="container">
        <div className="section-top">
          <SectionHeading
            eyebrow={d.process.eyebrow}
            title={d.process.title}
            text={d.process.description}
          />
          {!full && (
            <Link className="text-link" href={href(locale, "process")}>
              {d.how}
              <span className="link-line" />
            </Link>
          )}
        </div>
        <div className={full ? "journey-list" : "steps-grid"}>
          {(full ? d.process.steps : d.process.short).map((s, i) => (
            <article className="step" key={s.title}>
              <span className="step-number">0{i + 1}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </article>
          ))}
        </div>
        {full && (
          <p className="process-note">
            <ShieldCheck size={20} />
            {d.process.note}
          </p>
        )}
      </div>
    </section>
  );
}
export function FAQ({ locale }: { locale: Locale }) {
  const d = content[locale];
  return (
    <section className="section faq-section">
      <div className="container faq-layout">
        <div>
          <SectionHeading
            eyebrow={d.faq.eyebrow}
            title={d.faq.title}
            text={d.faq.intro}
          />
          <Link className="text-link" href={href(locale, "contact")}>
            {d.assess}
            <span className="link-line" />
          </Link>
        </div>
        <div className="faq-items">
          {d.faq.items.map((item) => (
            <details key={item.q}>
              <summary>
                {item.q}
                <Plus size={18} />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
export function CTA({ locale }: { locale: Locale }) {
  const d = content[locale];
  return (
    <section className="cta-section">
      <div className="container cta-inner">
        <div>
          <p className="eyebrow">{d.cta.eyebrow}</p>
          <h2>{d.cta.title}</h2>
          <p>{d.cta.text}</p>
        </div>
        <div className="cta-action">
          <Link className="button light" href={href(locale, "contact")}>
            {d.assess}
          </Link>
          <span>{d.cta.note}</span>
        </div>
        <div className="cta-architecture" aria-hidden="true" />
      </div>
    </section>
  );
}
export function Footer({ locale }: { locale: Locale }) {
  const d = content[locale];
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Link href={href(locale, "home")} aria-label="Huurbaken">
              <Image
                src="/brand/logo.svg"
                alt="HUURBAKEN"
                width={230}
                height={38}
              />
            </Link>
            <p className="footer-tagline">{d.footer.tagline}</p>
            <span className="footer-region">{d.footer.region}</span>
          </div>
          <div>
            <h3>{d.footer.explore}</h3>
            <nav
              aria-label={
                locale === "nl" ? "Voetnavigatie" : "Footer navigation"
              }
            >
              {(["process", "properties", "about", "contact"] as Page[]).map(
                (p) => (
                  <Link key={p} href={href(locale, p)}>
                    {d.nav[p]}
                  </Link>
                ),
              )}
            </nav>
          </div>
          <div>
            <h3>{d.footer.contact}</h3>
            <p>{d.footer.contactText}</p>
            <Link className="text-link" href={href(locale, "contact")}>
              {d.assess}
              <span className="link-line" />
            </Link>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getUTCFullYear()} {d.footer.copyright}
          </p>
          <Link href={href(locale, "privacy")}>{d.nav.privacy}</Link>
          <span>{d.footer.credits}</span>
        </div>
      </div>
    </footer>
  );
}
export function Hero({ locale }: { locale: Locale }) {
  const d = content[locale];
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span />
            {d.hero.eyebrow}
          </p>
          <h1>
            {d.hero.title}
            <em>{d.hero.italic}</em>
          </h1>
          <p className="hero-description">{d.hero.description}</p>
          <div className="hero-buttons">
            <Link className="button primary" href={href(locale, "contact")}>
              {d.assess}
            </Link>
            <Link className="button text-button" href={href(locale, "process")}>
              <span className="play-icon" aria-hidden="true">
                ▷
              </span>
              {d.how}
            </Link>
          </div>
          <p className="hero-note">
            <ShieldCheck size={16} />
            {d.hero.footnote}
          </p>
          <div className="hero-bottom-line">
            <span>HUURBAKEN</span>
            <div />
            <span>
              {locale === "nl"
                ? "VASTGOED MET PERSPECTIEF"
                : "PROPERTY WITH PERSPECTIVE"}
            </span>
          </div>
        </div>
        <div className="hero-visual">
          <Image
            src="/images/architecture.jpg"
            alt={d.hero.imageAlt}
            fill
            priority
            sizes="(max-width: 800px) 100vw, 52vw"
            className="hero-image"
          />
          <div className="image-coordinate" aria-hidden="true">
            <span />
            HUURBAKEN — RESIDENTIAL
          </div>
          <div className="image-label">
            <span className="label-mark">
              <House size={26} strokeWidth={1.2} />
            </span>
            <div>
              <strong>{d.hero.imageLabel}</strong>
              <span>{d.hero.imageSub}</span>
            </div>
            <MoveUpRight size={20} />
          </div>
          <span className="visual-outline" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
export function TrustStrip({ locale }: { locale: Locale }) {
  return (
    <div className="trust-strip">
      <div className="container">
        {content[locale].trust.map((s) => (
          <span key={s}>
            <Check size={17} />
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
export function AboutTeaser({ locale }: { locale: Locale }) {
  const d = content[locale];
  return (
    <section className="section about-teaser">
      <div className="container about-grid">
        <div className="about-photo">
          <Image
            src="/images/house.jpg"
            alt={d.properties.items[1].alt}
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
          />
          <span className="photo-caption">
            HUURBAKEN ·{" "}
            {locale === "nl" ? "EEN NIEUW PERSPECTIEF" : "A FRESH PERSPECTIVE"}
          </span>
        </div>
        <div className="about-copy">
          <SectionHeading
            eyebrow={d.about.eyebrow}
            title={d.about.title}
            text={d.about.description}
          />
          <p>{d.about.body}</p>
          <Link className="text-link" href={href(locale, "about")}>
            {d.learn}
            <span className="link-line" />
          </Link>
        </div>
      </div>
    </section>
  );
}
