import { createFileRoute } from "@tanstack/react-router";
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
  useCaakusStats,
  useSiteLang,
} from "@/components/site/Site";

const CAAKUS_URL = "https://caakus.com";

const PORTFOLIO_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Engineering Portfolio — Bryan Lewis Dongue Ndiffo",
  description:
    "Engineering portfolio of Bryan Lewis Dongue Ndiffo: Caakus AI video chat platform (250,000+ users, 1 million+ video matches), HappyClash client platform and Dadadu mobile app.",
  url: "https://www.lewisdongue.com/portfolio",
  about: { "@type": "Person", name: "Bryan Lewis Dongue Ndiffo", url: "https://www.lewisdongue.com/" },
  hasPart: [
    {
      "@type": "SoftwareApplication",
      name: "Caakus",
      url: CAAKUS_URL,
      applicationCategory: "SocialNetworkingApplication",
      description: "AI live video chat with translated subtitles and on-device moderation, used in 215 countries and territories.",
      author: { "@type": "Person", name: "Bryan Lewis Dongue Ndiffo" },
    },
    {
      "@type": "WebApplication",
      name: "HappyClash",
      url: "https://happyclash.com",
      applicationCategory: "SocialNetworkingApplication",
      description:
        "Full-stack talent platform built for a client: video clashes, blind duels, live WebRTC clashes, rankings, admin console and a 3D world.",
      author: { "@type": "Person", name: "Bryan Lewis Dongue Ndiffo" },
    },
    {
      "@type": "MobileApplication",
      name: "Dadadu",
      applicationCategory: "SocialNetworkingApplication",
      operatingSystem: "iOS, Android",
      description:
        "A social networking mobile app based on 20-second vertical videos and affinity matchmaking.",
      author: { "@type": "Person", name: "Bryan Lewis Dongue Ndiffo" },
    },
    {
      "@type": "WebApplication",
      name: "Bipbbip",
      url: "https://www.bipbbip.com",
      applicationCategory: "SocialNetworkingApplication",
      description: "Proximity crush app: send a secret crush to someone nearby; if it is mutual, both phones ring.",
      author: { "@type": "Person", name: "Bryan Lewis Dongue Ndiffo" },
    },
  ],
};

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Engineering Portfolio — Bryan Lewis Dongue Ndiffo" },
      {
        name: "description",
        content:
          "Engineering portfolio of Bryan Lewis Dongue Ndiffo, open to a Werkstudent role in software development: Caakus AI video chat (250,000+ users), HappyClash and Dadadu.",
      },
      { property: "og:title", content: "Engineering Portfolio — Bryan Lewis Dongue Ndiffo" },
      {
        property: "og:description",
        content:
          "Caakus AI video chat, HappyClash and Dadadu, built with TypeScript, React, Supabase, WebRTC, on-device AI and Flutter.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.lewisdongue.com/portfolio" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.lewisdongue.com/portfolio" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(PORTFOLIO_SCHEMA) }],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  const [lang, setLang, t] = useSiteLang();
  const { stats, live } = useCaakusStats();

  return (
    <div className="s-page min-h-screen overflow-x-hidden">
      <SiteHeader t={t} lang={lang} setLang={setLang} page="portfolio" />

      <section className="s-fade-up mx-auto max-w-6xl px-5 pb-10 pt-10 sm:pt-16">
        <p className="text-[13px] font-semibold text-[var(--s-muted)]">{t.portfolio.eyebrow}</p>
        <h1 className="mt-4 max-w-4xl text-[38px] font-extrabold leading-[1.04] sm:text-[56px]">{t.portfolio.title}</h1>
        <p className="mt-5 max-w-2xl text-[16.5px] leading-relaxed text-[var(--s-muted)]">{t.portfolio.lead}</p>
        <p className="s-sunk mt-6 inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[13px] font-medium">
          <span className="s-dot" aria-hidden />
          {t.hero.open}
        </p>
        <div className="mt-7">
          <Buttons t={t} />
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-5 px-5">
        <LiveStats t={t} lang={lang} stats={stats} live={live} />
      </div>

      <Section id="work" title={t.work.title} lead={t.work.lead}>
        <Projects t={t} detailed />
      </Section>

      <Section id="caakus" title={t.caakus.title}>
        <CaakusCase t={t} />
        <div className="mt-5">
          <GrowthChart t={t} lang={lang} stats={stats} />
        </div>
      </Section>

      <Section id="proof" title={t.proof.title} lead={t.proof.lead}>
        <ProofGallery t={t} />
        <PressList lang={lang} />
      </Section>

      <Section title={t.skills.title}>
        <Skills t={t} />
      </Section>

      <Contact t={t} />
      <SiteFooter t={t} />
    </div>
  );
}
