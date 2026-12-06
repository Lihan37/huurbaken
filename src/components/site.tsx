import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  House,
  Handshake,
  ShieldCheck,
  Plus,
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
            <Link className="hero-secondary" href={href(locale, "process")}>
              {d.how}
            </Link>
          </div>
          <p className="hero-note">
            <ShieldCheck size={17} strokeWidth={1.5} />
            {d.hero.footnote}
          </p>
          <p className="hero-scope">{d.hero.scope}</p>
        </div>
        <figure className="hero-visual">
          <Image
            src="/images/berlin-residence.webp"
            alt={d.hero.imageAlt}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 800px) 100vw, 48vw"
            className="hero-image"
          />
          <div className="hero-seal" aria-hidden="true">
            <Image src="/brand/mark-light.svg" alt="" width={48} height={48} />
          </div>
          <figcaption>
            <span>{d.hero.imageSub}</span>
            <strong>{d.hero.imageLabel}</strong>
            <small>{d.imageryNote}</small>
          </figcaption>
          <span className="visual-outline" aria-hidden="true" />
        </figure>
      </div>
    </section>
  );
}
export function TrustStrip({ locale }: { locale: Locale }) {
  const d = content[locale];
  return (
    <div className="trust-strip">
      <div className="container">
        {d.trust.map((text, i) => (
          <div className="trust-item" key={text}>
            <span className="trust-label">{d.trustLabels[i]}</span>
            <strong>{text}</strong>
          </div>
        ))}
      </div>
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
                <Icon size={31} strokeWidth={1.25} />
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
  "residential-facade.webp",
  "german-house.webp",
  "berlin-balconies.webp",
  "ratingen-residence.webp",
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
                  sizes={
                    full
                      ? "(max-width: 640px) 100vw, 50vw"
                      : "(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw"
                  }
                />
                <span className="property-category" aria-hidden="true">
                  {i === 0 ? (
                    <Building2 size={20} strokeWidth={1.4} />
                  ) : (
                    <House size={20} strokeWidth={1.4} />
                  )}
                </span>
              </div>
              <div className="property-copy">
                <p className="small-label">{p.tag}</p>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <Link className="property-link" href={href(locale, "contact")}>
                  {d.properties.discuss}
                  <span className="link-line" />
                </Link>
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
        {!full && (
          <div className="section-top">
            <SectionHeading
              eyebrow={d.process.eyebrow}
              title={d.process.title}
              text={d.process.description}
            />
            <Link className="text-link" href={href(locale, "process")}>
              {d.how}
              <span className="link-line" />
            </Link>
          </div>
        )}
        <ol className={full ? "journey-list" : "steps-grid"}>
          {(full ? d.process.steps : d.process.short).map((s, i) => (
            <li className="step" key={s.title}>
              <span className="step-number" aria-hidden="true">
                0{i + 1}
              </span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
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
export function AboutTeaser({ locale }: { locale: Locale }) {
  const d = content[locale];
  return (
    <section className="perspective-section">
      <div className="container perspective-grid">
        <figure className="perspective-photo">
          <Image
            src="/images/berlin-residence.webp"
            alt={d.perspective.photoAlt}
            fill
            sizes="(max-width:800px) 100vw, 45vw"
          />
          <figcaption>{d.imageryNote}</figcaption>
        </figure>
        <div className="perspective-copy">
          <SectionHeading
            eyebrow={d.perspective.eyebrow}
            title={d.perspective.title}
            text={d.perspective.description}
          />
          <dl className="considerations">
            {d.perspective.items.map((item) => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
          <Link className="text-link" href={href(locale, "about")}>
            {d.learn}
            <span className="link-line" />
          </Link>
        </div>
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
                <Plus size={20} strokeWidth={1.4} />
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
        <div className="cta-architecture" aria-hidden="true">
          <Image src="/brand/mark-light.svg" alt="" fill sizes="400px" />
        </div>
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
            <Link
              className="footer-logo"
              href={href(locale, "home")}
              aria-label="Huurbaken"
            >
              <Image
                src="/brand/logo.svg"
                alt="HUURBAKEN"
                width={235}
                height={48}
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
