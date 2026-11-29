import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { PROFILES } from "@/lib/content";
import { LINKS, SITE_COPY, SITE_LANGS, detectSiteLang, type SiteCopy, type SiteLang } from "@/lib/site";
import proofUsers from "@/assets/proof/caakus-supabase-users-nov29.webp";
import proofGa from "@/assets/proof/caakus-analytics-2026.webp";
import proofRealtime from "@/assets/proof/caakus-analytics-realtime.webp";
import proofRequests from "@/assets/proof/caakus-supabase-7m-requests.webp";
import proofGsc from "@/assets/proof/caakus-search-console-nov.webp";

/* ---------- language ---------- */
export function useSiteLang() {
  const [lang, setLang] = useState<SiteLang>("en");
  useEffect(() => setLang(detectSiteLang()), []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return [lang, setLang, SITE_COPY[lang]] as const;
}

/* ---------- live numbers from the Caakus database ---------- */
// Public, aggregate-only function (no personal data); refreshed every 10 minutes.
const STATS_URL = "https://fwrfueipvrahpkkjhczw.supabase.co/rest/v1/rpc/founder_public_stats";
const STATS_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ3cmZ1ZWlwdnJhaHBra2poY3p3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAwNjQyODcsImV4cCI6MjA3NTY0MDI4N30.rwiUZgW5hYAuzkUNqA77aiMgx4SpweDSPNscKvWqffs";

export type CaakusStats = {
  accounts: number;
  matches: number;
  countries: number;
  signups24h: number;
  matches24h: number;
  crossCountryPct: number;
  growth: { date: string; users: number }[];
  updatedAt: string;
};

// Last known values (29 Nov 2026, 19:50 CET), shown until the live answer arrives.
const FALLBACK: CaakusStats = {
  accounts: 105970,
  matches: 556155,
  countries: 215,
  signups24h: 7381,
  matches24h: 51772,
  crossCountryPct: 87,
  growth: [],
  updatedAt: "2026-11-29T18:50:00Z",
};

export function useCaakusStats() {
  const [stats, setStats] = useState<CaakusStats>(FALLBACK);
  const [live, setLive] = useState(false);
  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const res = await fetch(STATS_URL, {
          method: "POST",
          headers: { apikey: STATS_KEY, Authorization: `Bearer ${STATS_KEY}`, "Content-Type": "application/json" },
          body: "{}",
        });
        if (!res.ok) return;
        const data = (await res.json()) as Partial<CaakusStats> | null;
        if (alive && data && typeof data.accounts === "number") {
          setStats({ ...FALLBACK, ...data, growth: Array.isArray(data.growth) ? data.growth : [] });
          setLive(true);
        }
      } catch {
        /* keep last known values */
      }
    };
    void load();
    const id = window.setInterval(load, 120_000);
    return () => {
      alive = false;
      window.clearInterval(id);
    };
  }, []);
  return { stats, live };
}

export function fmt(n: number, lang: SiteLang) {
  return new Intl.NumberFormat({ en: "en-US", de: "de-DE", fr: "fr-FR" }[lang]).format(Math.round(n));
}

/** Counts up to the value once; then follows live changes. */
export function Count({ value, lang }: { value: number; lang: SiteLang }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    let raf = 0;
    const from = shown;
    const start = performance.now();
    const dur = from === 0 ? 1100 : 500;
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      setShown(from + (value - from) * e);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return <span className="s-num">{fmt(shown, lang)}</span>;
}

/* ---------- layout pieces ---------- */
export function Section({ id, title, lead, children }: { id?: string; title: string; lead?: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-24 px-5 py-14 sm:py-20">
      <h2 className="text-[28px] font-bold leading-tight sm:text-[40px]">{title}</h2>
      {lead && <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-[var(--s-muted)]">{lead}</p>}
      <div className="mt-8">{children}</div>
    </section>
  );
}

export function SiteHeader({
  t,
  lang,
  setLang,
  page,
}: {
  t: SiteCopy;
  lang: SiteLang;
  setLang: (l: SiteLang) => void;
  page: "home" | "portfolio";
}) {
  const anchor = (id: string) => (page === "home" ? `#${id}` : `/#${id}`);
  return (
    <header className="sticky top-0 z-50 bg-[#1b1d22]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3">
        <Link to="/" className="flex min-w-0 items-center gap-2.5">
          <span className="s-knob grid h-9 w-9 shrink-0 place-items-center text-[13px] font-extrabold text-[rgb(255_196_92)]">BL</span>
          <span className="truncate text-[15px] font-semibold tracking-tight">Bryan Lewis Dongue Ndiffo</span>
        </Link>
        <nav className="hidden items-center gap-6 text-[13.5px] font-medium text-[var(--s-muted)] md:flex">
          <a href={anchor("work")} className="hover:text-white">{t.nav.work}</a>
          <a href={anchor("proof")} className="hover:text-white">{t.nav.proof}</a>
          <a href={anchor("story")} className="hover:text-white">{t.nav.story}</a>
          {page === "home" ? (
            <Link to="/portfolio" className="hover:text-white">{t.nav.portfolio}</Link>
          ) : (
            <Link to="/" className="hover:text-white">{t.nav.home}</Link>
          )}
          <a href={anchor("contact")} className="hover:text-white">{t.nav.contact}</a>
        </nav>
        <div className="s-sunk flex shrink-0 items-center gap-0.5 rounded-full p-1">
          {SITE_LANGS.map((l) => (
            <button
              key={l.code}
              type="button"
              onClick={() => setLang(l.code)}
              aria-pressed={lang === l.code}
              className={`h-7 rounded-full px-2.5 text-[11.5px] font-semibold tracking-wide ${
                lang === l.code ? "s-raise-sm text-white" : "text-[var(--s-faint)] hover:text-white"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}

export function Buttons({ t }: { t: SiteCopy }) {
  return (
    <div className="flex flex-wrap gap-3">
      <a href={LINKS.cv} download className="s-gold s-press inline-flex h-12 items-center rounded-full px-6 text-[15px] font-bold">
        {t.hero.cv}
      </a>
      <a
        href={`mailto:${LINKS.email}?subject=${encodeURIComponent(t.contact.subject)}`}
        className="s-raise-sm s-press inline-flex h-12 items-center rounded-full px-6 text-[15px] font-semibold"
      >
        {t.hero.email}
      </a>
      <a href={LINKS.caakus} target="_blank" rel="noopener" className="s-raise-sm s-press inline-flex h-12 items-center rounded-full px-6 text-[15px] font-semibold">
        {t.hero.caakus} ↗
      </a>
    </div>
  );
}

export function LiveStats({ t, lang, stats, live }: { t: SiteCopy; lang: SiteLang; stats: CaakusStats; live: boolean }) {
  const mins = Math.max(0, Math.round((Date.now() - new Date(stats.updatedAt).getTime()) / 60000));
  const items = [
    { v: stats.accounts, l: t.live.members },
    { v: stats.matches, l: t.live.matches },
    { v: stats.countries, l: t.live.countries },
    { v: stats.signups24h, l: t.live.signups24h },
  ];
  return (
    <div className="s-raise rounded-[28px] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2.5 text-[13px] font-semibold text-[var(--s-muted)]">
          <span className="s-dot s-dot-live" aria-hidden />
          {t.live.title}
        </p>
        <p className="text-[12px] text-[var(--s-faint)]">{live ? t.live.updated(mins) : t.live.loading}</p>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {items.map((it) => (
          <div key={it.l} className="s-sunk rounded-[20px] px-4 py-4">
            <p className="text-[30px] font-extrabold leading-none sm:text-[36px]">
              <Count value={it.v} lang={lang} />
            </p>
            <p className="mt-2 text-[12.5px] leading-snug text-[var(--s-muted)]">{it.l}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function GrowthChart({ t, lang, stats }: { t: SiteCopy; lang: SiteLang; stats: CaakusStats }) {
  const data = stats.growth.slice(-30);
  if (data.length < 5) return null;
  const max = Math.max(...data.map((d) => d.users), 1);
  const best = data.reduce((a, b) => (b.users > a.users ? b : a));
  const dayFmt = new Intl.DateTimeFormat({ en: "en-US", de: "de-DE", fr: "fr-FR" }[lang], { day: "numeric", month: "short" });
  return (
    <div className="s-raise rounded-[28px] p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-[15px] font-semibold">{t.growth.title}</p>
        <p className="text-[12.5px] text-[var(--s-muted)]">
          max {fmt(best.users, lang)} · {dayFmt.format(new Date(best.date))}
        </p>
      </div>
      <div className="s-sunk mt-4 flex h-[180px] items-end gap-[3px] rounded-[20px] px-3 pb-3 pt-6 sm:gap-1.5" role="img" aria-label={t.growth.caption}>
        {data.map((d) => (
          <div key={d.date} className="group relative flex h-full flex-1 items-end">
            <div className="s-bar w-full rounded-t-[5px]" style={{ height: `${Math.max(2, (d.users / max) * 100)}%` }} />
            <span className="pointer-events-none absolute -top-6 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-full bg-black/70 px-2 py-0.5 text-[11px] group-hover:block">
              {dayFmt.format(new Date(d.date))}: {fmt(d.users, lang)}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between text-[11.5px] text-[var(--s-faint)]">
        <span>{dayFmt.format(new Date(data[0]!.date))}</span>
        <span>{dayFmt.format(new Date(data[data.length - 1]!.date))}</span>
      </div>
      <p className="mt-3 text-[13px] text-[var(--s-muted)]">{t.growth.lead}</p>
    </div>
  );
}

const PROOF = [proofUsers, proofGa, proofRealtime, proofRequests, proofGsc];

export function ProofGallery({ t, count = 5 }: { t: SiteCopy; count?: number }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
        {PROOF.slice(0, count).map((src, i) => (
          <figure key={i} className={`s-raise rounded-[24px] p-3 ${i === 0 ? "md:col-span-2" : ""}`}>
            <button type="button" onClick={() => setOpen(i)} className="s-sunk block w-full overflow-hidden rounded-[16px] p-1.5">
              <img src={src} alt={t.proof.captions[i]} loading="lazy" className="block w-full rounded-[12px] bg-white" />
            </button>
            <figcaption className="px-2 pb-1 pt-3 text-[13px] leading-snug text-[var(--s-muted)]">{t.proof.captions[i]}</figcaption>
          </figure>
        ))}
      </div>
      {open !== null && (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-black/80 p-4" onClick={() => setOpen(null)} role="dialog" aria-modal="true">
          <figure className="max-h-full w-full max-w-5xl">
            <img src={PROOF[open]} alt={t.proof.captions[open]} className="max-h-[82vh] w-full rounded-[16px] bg-white object-contain" />
            <figcaption className="mt-3 text-center text-[13px] text-[var(--s-muted)]">{t.proof.captions[open]}</figcaption>
          </figure>
        </div>
      )}
    </>
  );
}

export function CaakusCase({ t }: { t: SiteCopy }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="s-raise rounded-[28px] p-6 sm:p-8">
        <p className="text-[15.5px] leading-relaxed text-[var(--s-muted)]">{t.caakus.lead}</p>
        <p className="mt-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-[rgb(255_196_92)]">{t.caakus.built}</p>
        <ul className="mt-3 space-y-3">
          {t.caakus.points.map((p) => (
            <li key={p} className="flex gap-3 text-[14.5px] leading-relaxed">
              <span className="s-dot mt-2 shrink-0 [animation:none]" aria-hidden />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="s-raise rounded-[28px] p-6 sm:p-8">
        <p className="text-[18px] font-bold">{t.ai.title}</p>
        <div className="mt-4 space-y-3">
          {t.ai.items.map((it) => (
            <div key={it.name} className="s-sunk rounded-[18px] px-4 py-3.5">
              <p className="text-[14.5px] font-semibold">{it.name}</p>
              <p className="mt-1 text-[13px] leading-snug text-[var(--s-muted)]">{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Projects({ t, detailed = false }: { t: SiteCopy; detailed?: boolean }) {
  return (
    <div className={`grid gap-5 ${detailed ? "" : "lg:grid-cols-3"}`}>
      {t.projects.map((p) => (
        <article key={p.name} className="s-raise flex flex-col rounded-[28px] p-6 sm:p-7">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[rgb(255_196_92)]">{p.role}</p>
          <h3 className="mt-2 text-[26px] font-extrabold">{p.name}</h3>
          <p className="mt-3 text-[14.5px] leading-relaxed text-[var(--s-muted)]">{p.summary}</p>
          <ul className={`mt-4 grid gap-2 ${detailed ? "sm:grid-cols-3" : ""}`}>
            {p.points.map((x) => (
              <li key={x} className="s-sunk rounded-[14px] px-3.5 py-2.5 text-[13.5px]">{x}</li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {p.stack.map((s) => (
              <span key={s} className="s-raise-sm rounded-full px-2.5 py-1 text-[11.5px] text-[var(--s-muted)]">{s}</span>
            ))}
          </div>
          {(p.link || p.extra) && (
            <div className="mt-auto flex flex-wrap gap-2 pt-5">
              {p.link && (
                <a href={p.link.href} target="_blank" rel="noopener" className="s-raise-sm s-press inline-flex h-10 items-center rounded-full px-4 text-[13.5px] font-semibold">
                  {p.link.label} ↗
                </a>
              )}
              {p.extra && (
                <a href={p.extra.href} target="_blank" rel="noopener" className="inline-flex h-10 items-center rounded-full px-4 text-[13.5px] font-semibold text-[var(--s-muted)] hover:text-white">
                  {p.extra.label} ↗
                </a>
              )}
            </div>
          )}
        </article>
      ))}
    </div>
  );
}

export function Skills({ t }: { t: SiteCopy }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {t.skills.groups.map((g) => (
        <div key={g.name} className="s-raise rounded-[22px] px-5 py-4">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--s-faint)]">{g.name}</p>
          <p className="mt-1.5 text-[14.5px] leading-relaxed">{g.items}</p>
        </div>
      ))}
    </div>
  );
}

export function Story({ t }: { t: SiteCopy }) {
  return (
    <div className="s-raise rounded-[28px] p-5 sm:p-8">
      <ol className="space-y-3">
        {t.story.items.map((it) => (
          <li key={it.when} className="grid grid-cols-[92px_1fr] items-baseline gap-4 sm:grid-cols-[130px_1fr]">
            <span className="text-[13.5px] font-bold text-[rgb(255_196_92)]">{it.when}</span>
            <span className="s-sunk rounded-[14px] px-4 py-3 text-[14.5px] leading-relaxed">{it.text}</span>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-[17px] font-semibold italic text-[var(--s-muted)]">“{t.quote}”</p>
    </div>
  );
}

export function Contact({ t }: { t: SiteCopy }) {
  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-14 sm:py-20">
      <div className="s-raise rounded-[32px] p-7 text-center sm:p-12">
        <h2 className="mx-auto max-w-2xl text-[30px] font-extrabold leading-tight sm:text-[44px]">{t.contact.title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-relaxed text-[var(--s-muted)]">{t.contact.lead}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a href={`mailto:${LINKS.email}?subject=${encodeURIComponent(t.contact.subject)}`} className="s-gold s-press inline-flex h-12 items-center rounded-full px-7 text-[15px] font-bold">
            {t.contact.mail}
          </a>
          <a href={LINKS.cv} download className="s-raise-sm s-press inline-flex h-12 items-center rounded-full px-6 text-[15px] font-semibold">
            {t.contact.cv}
          </a>
          <a href={LINKS.linkedin} target="_blank" rel="noopener" className="s-raise-sm s-press inline-flex h-12 items-center rounded-full px-6 text-[15px] font-semibold">
            LinkedIn ↗
          </a>
          <a href={LINKS.github} target="_blank" rel="noopener" className="s-raise-sm s-press inline-flex h-12 items-center rounded-full px-6 text-[15px] font-semibold">
            GitHub ↗
          </a>
        </div>
        <p className="mt-5 text-[13px] text-[var(--s-faint)]">{LINKS.email}</p>
      </div>
    </section>
  );
}

export function SiteFooter({ t }: { t: SiteCopy }) {
  return (
    <footer className="mx-auto max-w-6xl px-5 pb-12">
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-[12.5px] text-[var(--s-faint)]">
        {PROFILES.map((p) => (
          <a key={p.url} href={p.url} target="_blank" rel="noopener me" className="hover:text-white">
            {p.name}
          </a>
        ))}
      </div>
      <p className="mt-5 text-center text-[12.5px] text-[var(--s-faint)]">
        © {new Date().getFullYear()} {t.footer}
      </p>
    </footer>
  );
}
