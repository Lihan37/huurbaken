import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { content } from "@/lib/content";
import { locales, resolvePage, href, siteUrl, type Locale } from "@/lib/routes";
import { storageConfigured } from "@/lib/storage";
import { Header } from "@/components/header";
import {
  Hero,
  TrustStrip,
  Intro,
  Properties,
  Process,
  FAQ,
  CTA,
  Footer,
  SectionHeading,
  AboutTeaser,
} from "@/components/site";
import { LeadForm } from "@/components/lead-form";
type Props = { params: Promise<{ locale: string; slug?: string[] }> };
async function getPage(params: Props["params"]) {
  const { locale, slug = [] } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const l = locale as Locale;
  const page = resolvePage(l, slug);
  if (!page) notFound();
  return { locale: l, page };
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, page } = await getPage(params);
  const d = content[locale];
  return {
    metadataBase: new URL(siteUrl),
    title: `${d.meta[page]} | HUURBAKEN`,
    description: d.metaDescriptions[page],
    alternates: {
      canonical: href(locale, page),
      languages: {
        nl: href("nl", page),
        en: href("en", page),
        "x-default": href("nl", page),
      },
    },
    openGraph: {
      title: `${d.meta[page]} | HUURBAKEN`,
      description: d.metaDescriptions[page],
      url: href(locale, page),
      siteName: "HUURBAKEN",
      locale: locale === "nl" ? "nl_NL" : "en_GB",
      alternateLocale: locale === "nl" ? "en_GB" : "nl_NL",
      type: "website",
      images: [
        {
          url:
            locale === "nl"
              ? "/opengraph-image-nl.png"
              : "/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: "HUURBAKEN",
        },
      ],
    },
    twitter: { card: "summary_large_image" },
  };
}
export default async function Page({ params }: Props) {
  const { locale, page } = await getPage(params);
  const d = content[locale];
  return (
    <>
      <Header locale={locale} page={page} />
      <main id="main">
        {page === "home" && (
          <>
            <Hero locale={locale} />
            <TrustStrip locale={locale} />
            <Intro locale={locale} />
            <Properties locale={locale} />
            <Process locale={locale} />
            <AboutTeaser locale={locale} />
            <FAQ locale={locale} />
            <CTA locale={locale} />
          </>
        )}
        {page === "process" && (
          <>
            <PageIntro
              eyebrow={d.nav.process}
              title={d.process.title}
              text={d.process.description}
            />
            <Process locale={locale} full />
            <FAQ locale={locale} />
            <CTA locale={locale} />
          </>
        )}
        {page === "properties" && (
          <>
            <PageIntro
              eyebrow={d.properties.eyebrow}
              title={d.properties.title}
              text={d.properties.description}
            />
            <Properties locale={locale} full />
            <TrustStrip locale={locale} />
            <CTA locale={locale} />
          </>
        )}
        {page === "about" && (
          <>
            <PageIntro
              eyebrow={d.about.eyebrow}
              title={d.about.title}
              text={d.about.description}
            />
            <section className="section">
              <div className="container about-grid">
                <div className="about-photo">
                  <Image
                    src="/images/berlin-residence.webp"
                    alt={d.hero.imageAlt}
                    fill
                    sizes="(max-width:800px) 100vw, 50vw"
                  />
                </div>
                <div className="about-copy">
                  <p className="eyebrow">HUURBAKEN</p>
                  <blockquote>{d.about.quote}</blockquote>
                  <p>{d.about.body}</p>
                  <p className="fiction-notice">{d.about.fiction}</p>
                </div>
              </div>
            </section>
            <section className="section values-section">
              <div className="container">
                <SectionHeading
                  eyebrow="HUURBAKEN"
                  title={d.about.valuesTitle}
                />
                <div className="value-grid">
                  {d.about.values.map((v) => (
                    <article className="value-card" key={v.title}>
                      <ShieldCheck size={27} strokeWidth={1.3} />
                      <h3>{v.title}</h3>
                      <p>{v.text}</p>
                    </article>
                  ))}
                </div>
              </div>
            </section>
            <CTA locale={locale} />
          </>
        )}
        {page === "contact" && (
          <>
            <PageIntro
              eyebrow={d.contact.eyebrow}
              title={d.contact.title}
              text={d.contact.description}
            />
            <section className="section contact-section">
              <div className="container contact-layout">
                <aside className="contact-aside">
                  <span className="icon-tile">
                    <ShieldCheck size={28} strokeWidth={1.3} />
                  </span>
                  <p className="eyebrow">HUURBAKEN</p>
                  <h2>{d.contact.sideTitle}</h2>
                  <ol className="contact-next">
                    {d.contact.sideItems.map((item, i) => (
                      <li key={item}>
                        <span aria-hidden="true">{i + 1}</span>
                        <p>{item}</p>
                      </li>
                    ))}
                  </ol>
                  <div className="contact-reassurance">
                    <ShieldCheck size={22} strokeWidth={1.4} />
                    <div>
                      <h3>{d.contact.reassurance}</h3>
                      <p>{d.contact.reassuranceText}</p>
                    </div>
                  </div>
                  <div className="aside-photo">
                    <Image
                      src="/images/residential-facade.webp"
                      alt={d.properties.items[0].alt}
                      fill
                      sizes="(max-width:800px) 90vw, 30vw"
                    />
                  </div>
                  <p className="fiction-notice">{d.contact.demoNote}</p>
                </aside>
                <LeadForm locale={locale} configured={storageConfigured()} />
              </div>
            </section>
          </>
        )}
        {page === "privacy" && (
          <>
            <PageIntro
              eyebrow={d.privacy.eyebrow}
              title={d.privacy.title}
              text={d.privacy.intro}
            />
            <section className="section">
              <div className="container prose">
                {d.privacy.sections.map((s) => (
                  <section key={s.title}>
                    <h2>{s.title}</h2>
                    <p>{s.text}</p>
                  </section>
                ))}
              </div>
            </section>
          </>
        )}
      </main>
      <Footer locale={locale} />
    </>
  );
}
function PageIntro({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <section className="page-intro">
      <div className="container">
        <p className="eyebrow">
          <span />
          {eyebrow}
        </p>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}
