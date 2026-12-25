/**
 * Copy for lewisdongue.com (home + portfolio), 2026 redesign.
 * Every number on the site is either live (fetched from the Caakus database,
 * see useCaakusStats) or a dated, verifiable fact written below.
 */
export type SiteLang = "en" | "de" | "fr";

export const SITE_LANGS: { code: SiteLang; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "de", label: "DE" },
  { code: "fr", label: "FR" },
];

export function detectSiteLang(): SiteLang {
  const pick = (c: string | null | undefined) => {
    const two = (c ?? "").toLowerCase().slice(0, 2);
    return two === "en" || two === "de" || two === "fr" ? (two as SiteLang) : undefined;
  };
  const fromUrl = pick(new URLSearchParams(window.location.search).get("lang"));
  if (fromUrl) return fromUrl;
  for (const c of navigator.languages?.length ? navigator.languages : [navigator.language]) {
    const l = pick(c);
    if (l) return l;
  }
  return "en";
}

export const LINKS = {
  cv: "/Lebenslauf-Bryan-Lewis-Dongue-Ndiffo.pdf",
  email: "bryanndiffo8@gmail.com",
  github: "https://github.com/lewisdongue",
  linkedin: "https://www.linkedin.com/in/bryan-lewis-dongue-46b15121b",
  caakus: "https://caakus.com",
  happyclash: "https://happyclash.com",
  bipbbip: "https://www.bipbbip.com",
  happyclashSource: "https://github.com/lewisdongue/happyclash-platform",
};

/**
 * Caakus numbers shown on the site. Fixed on purpose (no live database calls):
 * update these values and `asOf` once a week.
 */
export const STATS = {
  asOf: "2026-12-25",
  accounts: 255600,
  matches: 1000000,
  countries: 215,
  /** Average new accounts per day since the Nov 25 2026 jump (Nov 25 – Dec 15: 170,662 in 21 days = 8,127) — shown rounded down */
  signups24h: 8000,
  /** New users per day (full days only) */
  growth: [
    { date: "2026-10-31", users: 2191 }, { date: "2026-11-01", users: 2193 },
    { date: "2026-11-02", users: 2193 }, { date: "2026-11-03", users: 1788 }, { date: "2026-11-04", users: 4601 },
    { date: "2026-11-05", users: 3724 }, { date: "2026-11-06", users: 5065 }, { date: "2026-11-07", users: 5973 },
    { date: "2026-11-08", users: 5579 }, { date: "2026-11-09", users: 6083 }, { date: "2026-11-10", users: 3788 },
    { date: "2026-11-11", users: 267 }, { date: "2026-11-12", users: 310 }, { date: "2026-11-13", users: 298 },
    { date: "2026-11-14", users: 554 }, { date: "2026-11-15", users: 640 }, { date: "2026-11-16", users: 611 },
    { date: "2026-11-17", users: 589 }, { date: "2026-11-18", users: 522 }, { date: "2026-11-19", users: 520 },
    { date: "2026-11-20", users: 491 }, { date: "2026-11-21", users: 681 }, { date: "2026-11-22", users: 674 },
    { date: "2026-11-23", users: 625 }, { date: "2026-11-24", users: 643 }, { date: "2026-11-25", users: 7858 },
    { date: "2026-11-26", users: 15310 }, { date: "2026-11-27", users: 11589 }, { date: "2026-11-28", users: 10789 }, { date: "2026-11-29", users: 6538 },
    { date: "2026-11-30", users: 6416 }, { date: "2026-12-01", users: 6248 }, { date: "2026-12-02", users: 4283 },
    { date: "2026-12-03", users: 7369 }, { date: "2026-12-04", users: 7677 }, { date: "2026-12-05", users: 9769 },
    { date: "2026-12-06", users: 14081 }, { date: "2026-12-07", users: 10741 },
    { date: "2026-12-08", users: 6916 }, { date: "2026-12-09", users: 6590 }, { date: "2026-12-10", users: 7280 },
    { date: "2026-12-11", users: 7458 }, { date: "2026-12-12", users: 7099 }, { date: "2026-12-13", users: 6781 },
    { date: "2026-12-14", users: 5879 }, { date: "2026-12-15", users: 3991 },
  ],
};

export type Project = {
  name: string;
  role: string;
  summary: string;
  points: string[];
  stack: string[];
  link?: { label: string; href: string };
  extra?: { label: string; href: string };
};

export type SiteCopy = {
  nav: { work: string; media: string; proof: string; story: string; contact: string; portfolio: string; home: string };
  hero: {
    eyebrow: string;
    title: string;
    lead: (users: string, countries: string) => string;
    open: string;
    cv: string;
    email: string;
    caakus: string;
  };
  live: {
    title: string;
    asOf: (date: string, lang: SiteLang) => string;
    users: string;
    matches: string;
    countries: string;
    signups24h: string;
  };
  growth: { title: string; lead: string; caption: string };
  media: { title: string; lead: string };
  proof: { title: string; lead: string; captions: string[] };
  caakus: { title: string; lead: string; built: string; points: string[] };
  ai: { title: string; items: { name: string; text: string }[] };
  work: { title: string; lead: string; more: string };
  projects: Project[];
  skills: { title: string; groups: { name: string; items: string }[] };
  story: { title: string; items: { when: string; text: string }[] };
  quote: string;
  contact: { title: string; lead: string; mail: string; cv: string; subject: string };
  footer: string;
  portfolio: { eyebrow: string; title: string; lead: string };
  faq: { q: string; a: string }[];
};

const STACK_CAAKUS = ["TypeScript", "React", "TanStack Start", "Supabase", "PostgreSQL", "WebRTC", "ONNX Runtime Web", "transformers.js", "Cloudflare", "Vercel", "PayPal API"];
const STACK_HC = ["React 19", "TypeScript", "Tailwind 4", "Supabase", "PostgreSQL + RLS", "Edge Functions", "WebRTC SFU", "three.js", "PWA"];
const STACK_BB = ["React 18", "TypeScript", "Supabase", "PostgreSQL + RLS", "Realtime", "Web Push", "MapLibre", "Mobile Money", "PWA"];
const STACK_DADADU = ["Flutter", "Dart", "Firebase", "Supabase", "OpenAI API", "Vector DB", "Cloudflare CDN"];

const en: SiteCopy = {
  nav: { work: "Work", media: "Media", proof: "Proof", story: "Story", contact: "Contact", portfolio: "Portfolio", home: "Home" },
  hero: {
    eyebrow: "Software developer · Founder of Caakus · Worms, Germany",
    title: "I build software that people actually use.",
    lead: (m, c) =>
      `I'm Bryan Lewis Dongue Ndiffo, 23, a computer science student at Hochschule Worms. I designed, coded and run Caakus on my own: an AI video chat platform with ${m} users in ${c} countries and territories, grown without a single paid ad.`,
    open: "Open to a Werkstudent role in software development · Rhine-Main / Rhine-Neckar · remote",
    cv: "Download CV",
    email: "Email me",
    caakus: "Open Caakus",
  },
  live: {
    title: "Caakus in numbers",
    asOf: (d, l) => `as of ${new Intl.DateTimeFormat(l === "de" ? "de-DE" : l === "fr" ? "fr-FR" : "en-US", { day: "numeric", month: "long", year: "numeric" }).format(new Date(d))}`,
    users: "users",
    matches: "video matches",
    countries: "countries and territories",
    signups24h: "new accounts per day on average (since 25 Nov)",
  },
  growth: {
    title: "New users per day",
    lead: "31 Oct – 15 Dec 2026, from the production database. No ads: people find Caakus on Google.",
    caption: "Daily sign-ups",
  },
  media: { title: "Media", lead: "Photos of me." },
  proof: {
    title: "Proof, not promises",
    lead: "Unedited screenshots from the tools I run Caakus with. Names and emails are blurred.",
    captions: [
      "Supabase, 25 Dec 2026: 255,600 users, a new sign-up every few seconds",
      "Google Analytics, 2026 to 25 Dec: 444,000 active users, 503,000 sessions, 1.9 million page views",
      "Google Analytics real time: 1,504 active users in 30 minutes, at a busy hour",
      "Supabase, 1–8 Dec 2026: 24,097,942 requests in 7 days, 98.7% success rate",
      "Google Search Console, last 3 months to 25 Dec 2026: 640,000 clicks, 3.69 million impressions, 17.3% click-through rate, average position 8.6",
      "Cloudflare, 16 Nov to 16 Dec 2026: 507,770 unique visitors and 132.7 million requests in 30 days",
    ],
  },
  caakus: {
    title: "Caakus, built alone from the first line",
    lead: "When Omegle shut down in 2023, millions lost the simplest way to meet a stranger on video. Caakus brings it back with what was missing: understanding each other in any language, and real safety.",
    built: "What I built",
    points: [
      "Peer-to-peer HD video with WebRTC, relayed through Cloudflare when a direct link fails, and a matchmaking queue that runs atomically in PostgreSQL.",
      "AI that runs in the browser: OpenAI Whisper turns speech into text, the text is translated on the device and shown as live subtitles to the other person.",
      "Real-time safety: a NudeNet vision model (ONNX Runtime Web) checks the video on the device and ends a call on explicit nudity, even in a dark room.",
      "Payments with PayPal (one-off and subscriptions), verified server-side by webhook and a reconciliation job.",
      "A server-rendered app in 88 languages, deployed continuously to Vercel; Supabase with row-level security, Edge Functions and scheduled jobs.",
    ],
  },
  ai: {
    title: "The AI inside",
    items: [
      { name: "Whisper in the browser", text: "Speech-to-text on the phone itself, no server, no per-minute bill." },
      { name: "On-device translation", text: "Subtitles in the listener's language within a second or two." },
      { name: "NudeNet safety model", text: "YOLOv8 vision model that ends a call on explicit exposure." },
      { name: "Trust engine", text: "Harassment, scam and personal-data detection in 8 languages." },
    ],
  },
  work: { title: "Selected work", lead: "Four products, each designed, built and shipped by me.", more: "See the full portfolio" },
  projects: [
    {
      name: "Caakus",
      role: "My company · founder and sole developer",
      summary: "AI live video chat with translated subtitles and on-device moderation. 250,000+ users, first paying customers in October 2026.",
      points: ["Real-time video at scale", "On-device AI", "Payments and subscriptions"],
      stack: STACK_CAAKUS,
      link: { label: "Open Caakus", href: LINKS.caakus },
    },
    {
      name: "HappyClash",
      role: "Client project · delivered to production",
      summary: "A talent platform built from a 27-screen German specification: video clashes, blind duels, live WebRTC battles, rankings, an admin console and a 3D world.",
      points: ["14,900+ lines of strict TypeScript", "30 database migrations, RLS on every table", "Live clashes through a WebRTC SFU"],
      stack: STACK_HC,
      link: { label: "Open HappyClash", href: LINKS.happyclash },
      extra: { label: "Source code", href: LINKS.happyclashSource },
    },
    {
      name: "Dadadu",
      role: "Mobile app · iOS and Android",
      summary: "A social app of 20-second vertical videos with AI matchmaking for love, business and entertainment. On the App Store and Google Play for a year, 500 active users.",
      points: ["One Flutter codebase for both stores", "AI matchmaking with embeddings", "Low-cost video with Wasabi and Cloudflare CDN"],
      stack: STACK_DADADU,
    },
    {
      name: "Bipbbip",
      role: "My app · installable web app (PWA)",
      summary: "A proximity crush app: send a secret crush to someone near you, and if it is mutual, both phones ring. Live radar up to 10 km, map, real-time chat and Mobile Money top-ups.",
      points: ["Proximity matching in PostgreSQL", "Push notifications and real-time chat", "Credits paid with Mobile Money"],
      stack: STACK_BB,
      link: { label: "Open Bipbbip", href: LINKS.bipbbip },
    },
  ],
  skills: {
    title: "What I work with",
    groups: [
      { name: "Languages", items: "TypeScript, JavaScript, SQL, Dart, Python" },
      { name: "Frontend", items: "React, TanStack, Tailwind CSS, three.js, PWA" },
      { name: "Backend", items: "PostgreSQL, Supabase, Edge Functions (Deno), REST, webhooks" },
      { name: "Real-time", items: "WebRTC, TURN, SFU, Supabase Realtime" },
      { name: "AI", items: "ONNX Runtime Web, transformers.js, Whisper, OpenAI API" },
      { name: "Delivery", items: "Git, CI/CD, Vercel, Cloudflare, Docker, Linux" },
    ],
  },
  story: {
    title: "How I got here",
    items: [
      { when: "2003", text: "Born in Yaoundé, Cameroon. Sold small goods in the school holidays from the age of nine." },
      { when: "2019", text: "Wrote my first lines of code at 15 and started university the same year." },
      { when: "2023", text: "Moved alone to Germany to study at Hochschule Worms, in a new language." },
      { when: "Oct 2025", text: "Started building Caakus, after two years of designing it on paper." },
      { when: "8 Nov 2025", text: "Launched Caakus, exactly two years after Omegle closed." },
      { when: "Nov 2026", text: "More than 100,000 people joined in 30 days, all from Google search." },
    ],
  },
  quote: "Too much theory kills talent: I learn by shipping the product.",
  contact: {
    title: "Let's build something people use.",
    lead: "I'm looking for a Werkstudent position in software development and can start now. I speak French, English and German.",
    mail: "Email me",
    cv: "Download my CV",
    subject: "Werkstudent position – Bryan Lewis Dongue Ndiffo",
  },
  footer: "Bryan Lewis Dongue Ndiffo · Software developer · Founder of Caakus · Worms, Germany",
  portfolio: {
    eyebrow: "Engineering portfolio",
    title: "Products I designed, built and run.",
    lead: "Real production software with real users: architecture, databases, real-time video, AI and payments, end to end.",
  },
  faq: [
    { q: "Who is Bryan Lewis Dongue Ndiffo?", a: "Bryan Lewis Dongue Ndiffo, born on 18 November 2003 in Yaoundé, Cameroon, is a software developer and the founder of Caakus, based in Worms, Germany, where he studies at Hochschule Worms." },
    { q: "What is Caakus?", a: "Caakus is an AI live video chat platform launched on 8 November 2025. It connects two people in a one-to-one video call in the browser, with live translated subtitles and on-device AI moderation." },
    { q: "Is he available for a job?", a: "Yes. He is looking for a Werkstudent position in software development in the Rhine-Main or Rhine-Neckar area, or remote." },
  ],
};

const de: SiteCopy = {
  nav: { work: "Projekte", media: "Medien", proof: "Belege", story: "Werdegang", contact: "Kontakt", portfolio: "Portfolio", home: "Start" },
  hero: {
    eyebrow: "Softwareentwickler · Gründer von Caakus · Worms",
    title: "Ich baue Software, die Menschen wirklich nutzen.",
    lead: (m, c) =>
      `Ich bin Bryan Lewis Dongue Ndiffo, 23, und studiere Informatik an der Hochschule Worms. Caakus habe ich allein konzipiert, programmiert und betreibe es: eine KI-Videochat-Plattform mit ${m} Nutzern in ${c} Ländern und Gebieten, gewachsen ohne einen einzigen bezahlten Werbeeuro.`,
    open: "Offen für eine Werkstudentenstelle in der Softwareentwicklung · Rhein-Main / Rhein-Neckar · remote",
    cv: "Lebenslauf (PDF)",
    email: "E-Mail schreiben",
    caakus: "Caakus öffnen",
  },
  live: {
    title: "Caakus in Zahlen",
    asOf: (d, l) => `Stand: ${new Intl.DateTimeFormat(l === "de" ? "de-DE" : l === "fr" ? "fr-FR" : "en-US", { day: "numeric", month: "long", year: "numeric" }).format(new Date(d))}`,
    users: "Nutzer",
    matches: "Video-Matches",
    countries: "Länder und Gebiete",
    signups24h: "neue Konten pro Tag im Schnitt (seit 25.11.)",
  },
  growth: {
    title: "Neue Nutzer pro Tag",
    lead: "31.10. – 15.12.2026, aus der Produktionsdatenbank. Keine Werbung: Menschen finden Caakus über Google.",
    caption: "Registrierungen pro Tag",
  },
  media: { title: "Medien", lead: "Fotos von mir." },
  proof: {
    title: "Belege statt Versprechen",
    lead: "Unbearbeitete Screenshots aus den Tools, mit denen ich Caakus betreibe. Namen und E-Mails sind unkenntlich gemacht.",
    captions: [
      "Supabase, 25.12.2026: 255.600 Nutzer, alle paar Sekunden eine neue Registrierung",
      "Google Analytics, 2026 bis 25.12.: 444.000 aktive Nutzer, 503.000 Sitzungen, 1,9 Mio. Seitenaufrufe",
      "Google Analytics in Echtzeit: 1.504 aktive Nutzer in 30 Minuten, zur Stoßzeit",
      "Supabase, 1.–8.12.2026: 24.097.942 Anfragen in 7 Tagen, 98,7 % Erfolgsquote",
      "Google Search Console, letzte 3 Monate bis 25.12.2026: 640.000 Klicks, 3,69 Mio. Impressionen, 17,3 % Klickrate, durchschnittliche Position 8,6",
      "Cloudflare, 16.11. bis 16.12.2026: 507.770 einzelne Besucher und 132,7 Mio. Anfragen in 30 Tagen",
    ],
  },
  caakus: {
    title: "Caakus, allein ab der ersten Zeile gebaut",
    lead: "Als Omegle 2023 schloss, verloren Millionen Menschen den einfachsten Weg, per Video einen Fremden kennenzulernen. Caakus bringt ihn zurück, mit dem, was fehlte: sich in jeder Sprache verstehen und echte Sicherheit.",
    built: "Was ich gebaut habe",
    points: [
      "Peer-to-Peer-HD-Video mit WebRTC, über Cloudflare weitergeleitet, wenn keine direkte Verbindung möglich ist, und eine Matchmaking-Warteschlange, die atomar in PostgreSQL läuft.",
      "KI im Browser: OpenAI Whisper wandelt Sprache in Text, der Text wird auf dem Gerät übersetzt und dem Gegenüber als Live-Untertitel angezeigt.",
      "Echtzeit-Sicherheit: Ein NudeNet-Bildmodell (ONNX Runtime Web) prüft das Video auf dem Gerät und beendet einen Anruf bei Nacktheit, auch im Dunkeln.",
      "Zahlungen mit PayPal (Einmalkäufe und Abos), serverseitig per Webhook und Abgleich-Job geprüft.",
      "Server-gerenderte App in 88 Sprachen, kontinuierlich auf Vercel ausgeliefert; Supabase mit Row Level Security, Edge Functions und geplanten Jobs.",
    ],
  },
  ai: {
    title: "Die KI darin",
    items: [
      { name: "Whisper im Browser", text: "Spracherkennung direkt auf dem Handy, ohne Server und ohne Minutenpreis." },
      { name: "Übersetzung auf dem Gerät", text: "Untertitel in der Sprache des Zuhörers in ein bis zwei Sekunden." },
      { name: "NudeNet-Sicherheitsmodell", text: "YOLOv8-Bildmodell, das einen Anruf bei Nacktheit beendet." },
      { name: "Trust Engine", text: "Erkennt Belästigung, Betrug und persönliche Daten in 8 Sprachen." },
    ],
  },
  work: { title: "Ausgewählte Projekte", lead: "Vier Produkte, jeweils von mir konzipiert, gebaut und ausgeliefert.", more: "Zum vollständigen Portfolio" },
  projects: [
    {
      name: "Caakus",
      role: "Mein Unternehmen · Gründer und einziger Entwickler",
      summary: "KI-Videochat mit übersetzten Live-Untertiteln und Moderation auf dem Gerät. Über 250.000 Nutzer, erste zahlende Kunden seit Oktober 2026.",
      points: ["Echtzeit-Video im großen Maßstab", "KI auf dem Gerät", "Zahlungen und Abos"],
      stack: STACK_CAAKUS,
      link: { label: "Caakus öffnen", href: LINKS.caakus },
    },
    {
      name: "HappyClash",
      role: "Kundenprojekt · produktiv ausgeliefert",
      summary: "Talent-Plattform nach einem deutschen Lastenheft mit 27 Screens: Video-Clashes, Blind-Duelle, Live-Battles per WebRTC, Rankings, Admin-Konsole und eine 3D-Welt.",
      points: ["Über 14.900 Zeilen striktes TypeScript", "30 Datenbank-Migrationen, RLS auf jeder Tabelle", "Live-Clashes über eine WebRTC-SFU"],
      stack: STACK_HC,
      link: { label: "HappyClash öffnen", href: LINKS.happyclash },
      extra: { label: "Quellcode", href: LINKS.happyclashSource },
    },
    {
      name: "Dadadu",
      role: "Mobile App · iOS und Android",
      summary: "Soziale App mit 20-Sekunden-Videos und KI-Matchmaking für Liebe, Business und Unterhaltung. Ein Jahr im App Store und bei Google Play, 500 aktive Nutzer.",
      points: ["Eine Flutter-Codebasis für beide Stores", "KI-Matchmaking mit Embeddings", "Günstiges Video-Hosting mit Wasabi und Cloudflare CDN"],
      stack: STACK_DADADU,
    },
    {
      name: "Bipbbip",
      role: "Meine App · installierbare Web-App (PWA)",
      summary: "Eine Crush-App für die Nähe: Man schickt jemandem in der Nähe heimlich einen Crush, und wenn er gegenseitig ist, klingeln beide Handys. Live-Radar bis 10 km, Karte, Echtzeit-Chat und Aufladen per Mobile Money.",
      points: ["Umkreissuche in PostgreSQL", "Push-Benachrichtigungen und Echtzeit-Chat", "Credits per Mobile Money"],
      stack: STACK_BB,
      link: { label: "Bipbbip öffnen", href: LINKS.bipbbip },
    },
  ],
  skills: {
    title: "Womit ich arbeite",
    groups: [
      { name: "Sprachen", items: "TypeScript, JavaScript, SQL, Dart, Python" },
      { name: "Frontend", items: "React, TanStack, Tailwind CSS, three.js, PWA" },
      { name: "Backend", items: "PostgreSQL, Supabase, Edge Functions (Deno), REST, Webhooks" },
      { name: "Echtzeit", items: "WebRTC, TURN, SFU, Supabase Realtime" },
      { name: "KI", items: "ONNX Runtime Web, transformers.js, Whisper, OpenAI API" },
      { name: "Auslieferung", items: "Git, CI/CD, Vercel, Cloudflare, Docker, Linux" },
    ],
  },
  story: {
    title: "Mein Weg",
    items: [
      { when: "2003", text: "Geboren in Yaoundé, Kamerun. Ab neun Jahren in den Ferien kleine Waren verkauft." },
      { when: "2019", text: "Mit 15 die ersten Zeilen Code geschrieben und im selben Jahr das Studium begonnen." },
      { when: "2023", text: "Allein nach Deutschland gezogen, Studium an der Hochschule Worms in einer neuen Sprache." },
      { when: "Okt. 2025", text: "Mit dem Bau von Caakus begonnen, nach zwei Jahren Planung auf Papier." },
      { when: "8. Nov. 2025", text: "Caakus gestartet, genau zwei Jahre nach dem Ende von Omegle." },
      { when: "Nov. 2026", text: "Über 100.000 Menschen in 30 Tagen beigetreten, alle über die Google-Suche." },
    ],
  },
  quote: "Zu viel Theorie tötet das Talent: Ich lerne, indem ich das Produkt ausliefere.",
  contact: {
    title: "Lassen Sie uns etwas bauen, das Menschen nutzen.",
    lead: "Ich suche eine Werkstudentenstelle in der Softwareentwicklung und kann sofort beginnen. Ich spreche Französisch, Englisch und Deutsch.",
    mail: "E-Mail schreiben",
    cv: "Lebenslauf herunterladen",
    subject: "Werkstudentenstelle – Bryan Lewis Dongue Ndiffo",
  },
  footer: "Bryan Lewis Dongue Ndiffo · Softwareentwickler · Gründer von Caakus · Worms",
  portfolio: {
    eyebrow: "Engineering-Portfolio",
    title: "Produkte, die ich konzipiert, gebaut und betrieben habe.",
    lead: "Echte Software im Produktivbetrieb mit echten Nutzern: Architektur, Datenbanken, Echtzeit-Video, KI und Zahlungen, von A bis Z.",
  },
  faq: en.faq,
};

const fr: SiteCopy = {
  nav: { work: "Projets", media: "Médias", proof: "Preuves", story: "Parcours", contact: "Contact", portfolio: "Portfolio", home: "Accueil" },
  hero: {
    eyebrow: "Développeur · Fondateur de Caakus · Worms, Allemagne",
    title: "Je construis des logiciels que les gens utilisent vraiment.",
    lead: (m, c) =>
      `Je suis Bryan Lewis Dongue Ndiffo, 23 ans, étudiant en informatique à la Hochschule Worms. J'ai conçu, codé et je fais tourner Caakus seul : une plateforme de chat vidéo avec IA qui compte ${m} utilisateurs dans ${c} pays et territoires, sans un seul euro de publicité.`,
    open: "Ouvert à un poste de Werkstudent en développement logiciel · Rhin-Main / Rhin-Neckar · à distance",
    cv: "Télécharger mon CV",
    email: "M'écrire",
    caakus: "Ouvrir Caakus",
  },
  live: {
    title: "Caakus en chiffres",
    asOf: (d, l) => `au ${new Intl.DateTimeFormat(l === "de" ? "de-DE" : l === "fr" ? "fr-FR" : "en-US", { day: "numeric", month: "long", year: "numeric" }).format(new Date(d))}`,
    users: "utilisateurs",
    matches: "rencontres vidéo",
    countries: "pays et territoires",
    signups24h: "comptes créés par jour en moyenne (depuis le 25/11)",
  },
  growth: {
    title: "Nouveaux utilisateurs par jour",
    lead: "Du 31/10 au 15/12/2026, depuis la base de production. Aucune publicité : les gens trouvent Caakus sur Google.",
    caption: "Inscriptions par jour",
  },
  media: { title: "Médias", lead: "Photos de moi." },
  proof: {
    title: "Des preuves, pas des promesses",
    lead: "Captures d'écran non retouchées des outils avec lesquels je fais tourner Caakus. Noms et emails floutés.",
    captions: [
      "Supabase, 25/12/2026 : 255 600 utilisateurs, une inscription toutes les quelques secondes",
      "Google Analytics, 2026 jusqu'au 25/12 : 444 000 utilisateurs actifs, 503 000 sessions, 1,9 million de pages vues",
      "Google Analytics en temps réel : 1 504 utilisateurs actifs en 30 minutes, à une heure de pointe",
      "Supabase, 1–8/12/2026 : 24 097 942 requêtes en 7 jours, 98,7 % de réussite",
      "Google Search Console, 3 derniers mois jusqu'au 25/12/2026 : 640 000 clics, 3,69 millions d'impressions, 17,3 % de taux de clic, position moyenne 8,6",
      "Cloudflare, du 16/11 au 16/12/2026 : 507 770 visiteurs uniques et 132,7 millions de requêtes en 30 jours",
    ],
  },
  caakus: {
    title: "Caakus, construit seul dès la première ligne",
    lead: "Quand Omegle a fermé en 2023, des millions de gens ont perdu le moyen le plus simple de rencontrer un inconnu en vidéo. Caakus le ramène, avec ce qui manquait : se comprendre dans n'importe quelle langue, et une vraie sécurité.",
    built: "Ce que j'ai construit",
    points: [
      "Vidéo HD de pair à pair avec WebRTC, relayée par Cloudflare quand le lien direct échoue, et une file de mise en relation atomique dans PostgreSQL.",
      "De l'IA dans le navigateur : OpenAI Whisper transforme la voix en texte, le texte est traduit sur l'appareil et affiché en sous-titres en direct.",
      "Sécurité en temps réel : un modèle de vision NudeNet (ONNX Runtime Web) analyse la vidéo sur l'appareil et coupe l'appel en cas de nudité, même dans le noir.",
      "Paiements PayPal (achats et abonnements), vérifiés côté serveur par webhook et par une tâche de rapprochement.",
      "Une application rendue côté serveur en 88 langues, déployée en continu sur Vercel ; Supabase avec sécurité par ligne, Edge Functions et tâches planifiées.",
    ],
  },
  ai: {
    title: "L'IA à l'intérieur",
    items: [
      { name: "Whisper dans le navigateur", text: "Reconnaissance vocale sur le téléphone, sans serveur ni coût à la minute." },
      { name: "Traduction sur l'appareil", text: "Sous-titres dans la langue de l'autre en une à deux secondes." },
      { name: "Modèle de sécurité NudeNet", text: "Modèle de vision YOLOv8 qui coupe un appel en cas de nudité." },
      { name: "Trust engine", text: "Détecte harcèlement, arnaques et données personnelles en 8 langues." },
    ],
  },
  work: { title: "Projets choisis", lead: "Quatre produits, chacun conçu, construit et livré par moi.", more: "Voir le portfolio complet" },
  projects: [
    {
      name: "Caakus",
      role: "Mon entreprise · fondateur et seul développeur",
      summary: "Chat vidéo avec IA, sous-titres traduits en direct et modération sur l'appareil. Plus de 250 000 utilisateurs, premiers clients payants depuis octobre 2026.",
      points: ["Vidéo temps réel à grande échelle", "IA sur l'appareil", "Paiements et abonnements"],
      stack: STACK_CAAKUS,
      link: { label: "Ouvrir Caakus", href: LINKS.caakus },
    },
    {
      name: "HappyClash",
      role: "Projet client · livré en production",
      summary: "Plateforme de talents construite d'après un cahier des charges allemand de 27 écrans : duels vidéo, duels à l'aveugle, battles en direct par WebRTC, classements, console d'administration et monde 3D.",
      points: ["Plus de 14 900 lignes de TypeScript strict", "30 migrations de base de données, RLS sur chaque table", "Clashs en direct via un SFU WebRTC"],
      stack: STACK_HC,
      link: { label: "Ouvrir HappyClash", href: LINKS.happyclash },
      extra: { label: "Code source", href: LINKS.happyclashSource },
    },
    {
      name: "Dadadu",
      role: "Application mobile · iOS et Android",
      summary: "Application sociale de vidéos verticales de 20 secondes avec mise en relation par IA pour l'amour, les affaires et le divertissement. Un an sur l'App Store et Google Play, 500 utilisateurs actifs.",
      points: ["Une seule base Flutter pour les deux stores", "Mise en relation par IA avec embeddings", "Vidéo à bas coût avec Wasabi et Cloudflare CDN"],
      stack: STACK_DADADU,
    },
    {
      name: "Bipbbip",
      role: "Mon application · web app installable (PWA)",
      summary: "Une appli de crush de proximité : on envoie un crush secret à quelqu'un près de soi, et si c'est réciproque, les deux téléphones sonnent. Radar en direct jusqu'à 10 km, carte, chat en temps réel et recharge par Mobile Money.",
      points: ["Recherche de proximité dans PostgreSQL", "Notifications push et chat en temps réel", "Crédits payés par Mobile Money"],
      stack: STACK_BB,
      link: { label: "Ouvrir Bipbbip", href: LINKS.bipbbip },
    },
  ],
  skills: {
    title: "Mes outils",
    groups: [
      { name: "Langages", items: "TypeScript, JavaScript, SQL, Dart, Python" },
      { name: "Frontend", items: "React, TanStack, Tailwind CSS, three.js, PWA" },
      { name: "Backend", items: "PostgreSQL, Supabase, Edge Functions (Deno), REST, webhooks" },
      { name: "Temps réel", items: "WebRTC, TURN, SFU, Supabase Realtime" },
      { name: "IA", items: "ONNX Runtime Web, transformers.js, Whisper, OpenAI API" },
      { name: "Livraison", items: "Git, CI/CD, Vercel, Cloudflare, Docker, Linux" },
    ],
  },
  story: {
    title: "Mon parcours",
    items: [
      { when: "2003", text: "Né à Yaoundé, au Cameroun. Dès neuf ans, je vends de petites marchandises pendant les vacances." },
      { when: "2019", text: "Premières lignes de code à 15 ans, entrée à l'université la même année." },
      { when: "2023", text: "Arrivée seul en Allemagne pour étudier à la Hochschule Worms, dans une nouvelle langue." },
      { when: "Oct. 2025", text: "Début du développement de Caakus, après deux ans de conception sur papier." },
      { when: "8 nov. 2025", text: "Lancement de Caakus, deux ans jour pour jour après la fermeture d'Omegle." },
      { when: "Nov. 2026", text: "Plus de 100 000 personnes inscrites en 30 jours, toutes venues de Google." },
    ],
  },
  quote: "Trop de théorie tue le génie : j'apprends en livrant le produit.",
  contact: {
    title: "Construisons quelque chose que les gens utilisent.",
    lead: "Je cherche un poste de Werkstudent en développement logiciel et je peux commencer tout de suite. Je parle français, anglais et allemand.",
    mail: "M'écrire",
    cv: "Télécharger mon CV",
    subject: "Poste de Werkstudent – Bryan Lewis Dongue Ndiffo",
  },
  footer: "Bryan Lewis Dongue Ndiffo · Développeur · Fondateur de Caakus · Worms, Allemagne",
  portfolio: {
    eyebrow: "Portfolio d'ingénierie",
    title: "Des produits que j'ai conçus, construits et que je fais tourner.",
    lead: "Du vrai logiciel en production avec de vrais utilisateurs : architecture, bases de données, vidéo temps réel, IA et paiements, de bout en bout.",
  },
  faq: en.faq,
};

export const SITE_COPY: Record<SiteLang, SiteCopy> = { en, de, fr };
