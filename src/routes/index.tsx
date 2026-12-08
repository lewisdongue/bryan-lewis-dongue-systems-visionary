import { createFileRoute, Link } from "@tanstack/react-router";
import { PROFILES } from "@/lib/content";
import { SITE_COPY } from "@/lib/site";
import {
  Buttons,
  CaakusCase,
  Contact,
  GrowthChart,
  LiveStats,
  ProofGallery,
  PressList,
  Projects,
  Section,
  SiteFooter,
  SiteHeader,
  Skills,
  Story,
  fmt,
  useCaakusStats,
  useSiteLang,
} from "@/components/site/Site";
import ceo from "@/assets/bryan-lewis-dongue-ndiffo-ceo-caakus-inc.jpg";
import founder from "@/assets/bryan-lewis-dongue-ndiffo-founder-worms-germany.jpg";
import architect from "@/assets/bryan-lewis-dongue-systems-architect-tech.jpg";
import executive from "@/assets/bryan-lewis-dongue-ndiffo-executive-profile.jpg";
import engineer from "@/assets/bryan-lewis-dongue-ndiffo-software-engineer.jpg";
import leadership from "@/assets/bryan-lewis-dongue-ndiffo-leadership.jpg";
import workspace from "@/assets/bryan-lewis-dongue-ndiffo-workspace.jpg";
import official from "@/assets/bryan-lewis-dongue-ndiffo-official.jpg";
import pressPhoto from "@/assets/bryan-lewis-dongue-ndiffo-press-photo.jpg";
import pressPortrait from "@/assets/bryan-lewis-dongue-ndiffo-press-portrait.jpg";

const PHOTOS = [
  { src: ceo, alt: "Bryan Lewis Dongue Ndiffo, CEO of Caakus" },
  { src: founder, alt: "Bryan Lewis Dongue Ndiffo, founder based in Worms, Germany" },
  { src: architect, alt: "Bryan Lewis Dongue, systems architect in tech" },
  { src: executive, alt: "Bryan Lewis Dongue Ndiffo, executive profile" },
  { src: engineer, alt: "Bryan Lewis Dongue Ndiffo, software engineer" },
  { src: leadership, alt: "Bryan Lewis Dongue Ndiffo, leadership portrait" },
  { src: workspace, alt: "Bryan Lewis Dongue Ndiffo in his workspace" },
  { src: official, alt: "Bryan Lewis Dongue Ndiffo, official portrait" },
];

// Official press photos (Dec 8 2026): shown first in Media; the others sit under "More photos".
const PRESS_PHOTOS = [
  { src: pressPhoto, alt: "Bryan Lewis Dongue Ndiffo, founder of Caakus, official press photo" },
  { src: pressPortrait, alt: "Bryan Lewis Dongue Ndiffo, founder of Caakus, press portrait" },
];
const MORE_PHOTOS: Record<string, string> = { en: "More photos", de: "Weitere Fotos", fr: "Plus de photos" };

const KG_ID = "https://g.co/kg/g/11yzdg014n";
const SITE_URL = "/";

const personSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": KG_ID,
      name: "Bryan Lewis Dongue Ndiffo",
      url: SITE_URL,
      identifier: [
        {
          "@type": "PropertyValue",
          propertyID: "Google Knowledge Graph ID",
          value: "/g/11yzdg014n",
          url: KG_ID,
        },
      ],
      alternateName: ["Bryan Lewis Dongue", "Bryan Ndiffo", "Lewis Dongue"],
      givenName: "Bryan Lewis",
      familyName: "Dongue Ndiffo",
      gender: "Male",
      birthDate: "2003-11-18",
      birthPlace: { "@type": "Place", name: "Yaoundé, Cameroon" },
      nationality: { "@type": "Country", name: "Cameroon" },
      jobTitle: ["Founder", "Chief Executive Officer", "Software Developer"],
      description:
        "Cameroonian software developer and founder of Caakus, an AI live video chat platform with more than 180,000 members, based in Worms, Germany, where he studies at Hochschule Worms.",
      knowsAbout: [
        "Systems architecture",
        "Distributed systems",
        "Real-time video (WebRTC)",
        "On-device artificial intelligence",
        "PostgreSQL",
        "TypeScript",
        "Software engineering",
      ],
      knowsLanguage: ["French", "English", "German"],
      homeLocation: {
        "@type": "Place",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Worms",
          addressRegion: "Rhineland-Palatinate",
          addressCountry: "DE",
        },
      },
      alumniOf: [
        { "@type": "EducationalOrganization", name: "Lycée de Mendong", address: "Yaoundé, Cameroon" },
        { "@type": "CollegeOrUniversity", name: "Hochschule Worms", address: "Worms, Germany" },
      ],
      worksFor: { "@id": "https://www.caakus.com/#organization" },
      founder: { "@id": "https://www.caakus.com/#organization" },
      image: [
        "https://lewisdongue.com/images/bryan-lewis-dongue-ndiffo-official.jpg",
        "https://lewisdongue.com/images/bryan-lewis-dongue-ndiffo-ceo-caakus-inc.jpg",
        "https://lewisdongue.com/images/bryan-lewis-dongue-ndiffo-executive-profile.jpg",
        "https://lewisdongue.com/images/bryan-lewis-dongue-ndiffo-founder-worms-germany.jpg",
        "https://lewisdongue.com/images/bryan-lewis-dongue-ndiffo-leadership.jpg",
        "https://lewisdongue.com/images/bryan-lewis-dongue-ndiffo-software-engineer.jpg",
        "https://lewisdongue.com/images/bryan-lewis-dongue-ndiffo-workspace.jpg",
        "https://lewisdongue.com/images/bryan-lewis-dongue-systems-architect-tech.jpg",
      ],
      sameAs: [KG_ID, ...PROFILES.map((p) => p.url)],
      mainEntityOfPage: { "@id": "/#profilepage" },
    },
    {
      "@type": "Organization",
      "@id": "https://www.caakus.com/#organization",
      name: "Caakus",
      alternateName: "Caakus Inc.",
      foundingDate: "2025-11-08",
      legalName: "Caakus",
      url: "https://www.caakus.com",
      logo: PHOTOS[0]!.src,
      description:
        "Caakus is an AI live video chat platform: one-to-one video calls in the browser with live translated subtitles and on-device AI moderation.",
      industry: "Technology, Social Networking Infrastructure",
      founder: { "@id": KG_ID },
      employee: { "@id": KG_ID },
      sameAs: [
        "https://www.crunchbase.com/organization/caakus",
        "https://github.com/lewisdongue/lewisdongue/wiki/Caakus%E2%80%90Company%E2%80%90Profile",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Worms",
        addressRegion: "Rhineland-Palatinate",
        addressCountry: "DE",
      },
    },
    {
      "@type": "ProfilePage",
      "@id": "/#profilepage",
      url: SITE_URL,
      name: "Bryan Lewis Dongue Ndiffo — Founder & CEO of Caakus",
      inLanguage: ["en", "de", "fr"],
      mainEntity: { "@id": KG_ID },
      about: { "@id": KG_ID },
      isPartOf: { "@id": "/#website" },
    },
    {
      "@type": "WebSite",
      "@id": "/#website",
      url: SITE_URL,
      name: "Bryan Lewis Dongue Ndiffo",
      inLanguage: ["en", "de", "fr"],
      author: { "@id": KG_ID },
    },
    {
      "@type": "FAQPage",
      mainEntity: SITE_COPY.en.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bryan Lewis Dongue Ndiffo — Founder & CEO of Caakus" },
      {
        name: "description",
        content:
          "Bryan Lewis Dongue Ndiffo: software developer and founder of Caakus, an AI video chat platform with 180,000+ members. Student at Hochschule Worms, open to a Werkstudent role.",
      },
      { property: "og:title", content: "Bryan Lewis Dongue Ndiffo — Founder & CEO of Caakus" },
      {
        property: "og:description",
        content:
          "Software developer and founder of Caakus: AI live video chat with 180,000+ members, built alone from Worms, Germany.",
      },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/" },
      { property: "og:profile:first_name", content: "Bryan Lewis" },
      { property: "og:profile:last_name", content: "Dongue Ndiffo" },
      { property: "og:profile:username", content: "lewisdongue" },
      { property: "og:profile:gender", content: "male" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@BryanNdiffo" },
      { name: "twitter:creator", content: "@BryanNdiffo" },
      {
        name: "keywords",
        content:
          "Bryan Lewis Dongue Ndiffo, Bryan Ndiffo, Lewis Dongue, Caakus, founder Caakus, software developer, Werkstudent, Worms Germany, Yaoundé, Hochschule Worms",
      },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(personSchema) }],
  }),
  component: Home,
});


function Home() {
  const [lang, setLang, t] = useSiteLang();
  const { stats, live } = useCaakusStats();

  return (
    <div className="s-page min-h-screen overflow-x-hidden">
      <SiteHeader t={t} lang={lang} setLang={setLang} page="home" />

      {/* Hero */}
      <section id="profil" className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-10 pt-10 sm:pt-16 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="s-fade-up order-2 lg:order-1">
          <p className="text-[13px] font-semibold text-[var(--s-muted)]">{t.hero.eyebrow}</p>
          <h1 className="mt-4 text-[40px] font-extrabold leading-[1.02] sm:text-[60px]">{t.hero.title}</h1>
          <p className="mt-5 max-w-2xl text-[16.5px] leading-relaxed text-[var(--s-muted)]">
            {t.hero.lead(fmt(stats.accounts, lang), fmt(stats.countries, lang))}
          </p>
          <p className="s-sunk mt-6 inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[13px] font-medium">
            <span className="s-dot" aria-hidden />
            {t.hero.open}
          </p>
          <div className="mt-7">
            <Buttons t={t} />
          </div>
        </div>
        <div className="s-fade-up order-1 lg:order-2">
          <div className="s-raise mx-auto max-w-[340px] rounded-[34px] p-3">
            <div className="s-sunk overflow-hidden rounded-[26px] p-1.5">
              <img
                src={PHOTOS[3]!.src}
                alt="Bryan Lewis Dongue Ndiffo, software developer and founder of Caakus"
                className="aspect-[4/5] w-full rounded-[22px] object-cover"
                fetchPriority="high"
              />
            </div>
            <div className="flex items-center justify-between px-2 pb-1 pt-3">
              <span className="text-[13.5px] font-semibold">Worms, Germany</span>
              <span className="text-[12.5px] text-[var(--s-muted)]">FR · EN · DE</span>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-5 px-5">
        <LiveStats t={t} lang={lang} stats={stats} live={live} />
        <GrowthChart t={t} lang={lang} stats={stats} />
      </div>

      <Section id="caakus" title={t.caakus.title}>
        <CaakusCase t={t} />
      </Section>

      <Section id="work" title={t.work.title} lead={t.work.lead}>
        <Projects t={t} />
        <div className="mt-6">
          <Link to="/portfolio" className="s-raise-sm s-press inline-flex h-11 items-center rounded-full px-5 text-[14px] font-semibold">
            {t.work.more} →
          </Link>
        </div>
      </Section>

      <Section id="media" title={t.media.title} lead={t.media.lead}>
        <div className="grid grid-cols-2 items-start gap-3 sm:gap-4 md:max-w-3xl">
          {PRESS_PHOTOS.map((p) => (
            <figure key={p.src} className="s-raise rounded-[24px] p-2.5">
              <a href={p.src} target="_blank" rel="noopener" className="s-sunk block overflow-hidden rounded-[18px] p-1">
                <img src={p.src} alt={p.alt} loading="lazy" className="block h-auto w-full rounded-[14px]" />
              </a>
            </figure>
          ))}
        </div>
        <details className="group mt-5">
          <summary className="s-raise inline-flex cursor-pointer list-none items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold [&::-webkit-details-marker]:hidden">
            {MORE_PHOTOS[lang] || MORE_PHOTOS.en}
            <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
          </summary>
        <div className="mt-4 columns-2 gap-4 md:columns-3 lg:columns-4">
          {PHOTOS.map((p) => (
            <figure key={p.src} className="s-raise mb-4 break-inside-avoid rounded-[24px] p-2.5">
              <a href={p.src} target="_blank" rel="noopener" className="s-sunk block overflow-hidden rounded-[18px] p-1">
                <img src={p.src} alt={p.alt} loading="lazy" className="block h-auto w-full rounded-[14px]" />
              </a>
            </figure>
          ))}
        </div>
        </details>
      </Section>

      <Section id="proof" title={t.proof.title} lead={t.proof.lead}>
        <ProofGallery t={t} />
        <PressList lang={lang} />
      </Section>

      <Section title={t.skills.title}>
        <Skills t={t} />
      </Section>

      <Section id="story" title={t.story.title}>
        <Story t={t} />
      </Section>

      <Contact t={t} />
      <SiteFooter t={t} />
    </div>
  );
}
