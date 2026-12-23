"use client";

import { Suspense, useSyncExternalStore } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { CaseCard } from "@/components/site/modules";
import page from "@/components/site/page.module.css";
import { toCaseCard } from "@/lib/case-cards";
import { CASE_INDUSTRIES, CASE_LIBRARY, CASE_SERVICES } from "@/lib/case-studies";
import { useLocaleContext } from "@/lib/i18n/locale-context";
import styles from "./case-studies.module.css";

const subscribeToLocation = (callback: () => void) => {
  window.addEventListener("popstate", callback);
  window.addEventListener("hashchange", callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener("hashchange", callback);
  };
};
/** Older links open the list with an industry in the hash, e.g. /case-studies#finance. */
const HASH_INDUSTRIES: Record<string, string> = {
  agriculture: "Agriculture", finance: "Finance", "senior-care": "Senior care",
  "e-commerce": "E-commerce", "oil-and-gas": "Oil & gas",
};

export function CaseStudiesContent() {
  return <Suspense fallback={<CaseLibrary search="" hash="" />}><CaseStudiesBrowser /></Suspense>;
}

function CaseStudiesBrowser() {
  const searchParams = useSearchParams();
  const hash = useSyncExternalStore(subscribeToLocation, () => window.location.hash, () => "");
  return <CaseLibrary search={searchParams.toString()} hash={hash.slice(1)} />;
}

function CaseLibrary({ search, hash }: { search: string; hash: string }) {
  const { tx } = useLocaleContext();
  const params = new URLSearchParams(search);
  const query = params.get("q") ?? "";
  const pick = (value: string, allowed: readonly string[]) => (allowed.includes(value) ? value : "");
  const industry = pick(params.get("industry") ?? HASH_INDUSTRIES[hash] ?? "", CASE_INDUSTRIES);
  const service = pick(params.get("service") ?? "", CASE_SERVICES);
  const terms = query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
  const hasFilters = Boolean(query || industry || service);
  const filtered = CASE_LIBRARY.filter((c) => {
    const words = [c.company, c.industry, c.headline, c.searchText, ...c.services];
    const text = [...words, ...words.map(tx)].join(" ").toLocaleLowerCase();
    return (!industry || c.industry === industry) && (!service || c.services.includes(service)) && terms.every((term) => text.includes(term));
  });

  function update(changes: { q?: string; industry?: string; service?: string }) {
    const next = new URL(window.location.href);
    const fromHash = HASH_INDUSTRIES[next.hash.slice(1)];
    if (!next.searchParams.has("industry") && fromHash) next.searchParams.set("industry", fromHash);
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.searchParams.set(key, value);
      else next.searchParams.delete(key);
    }
    next.hash = "";
    window.history.replaceState(null, "", next.pathname + next.search);
  }

  return (
    <>
      <main className={page.page}>
        <header className={styles.hero}>
          <h1>{tx("Case studies")}</h1>
          <div className={styles.filters}>
            <label>
              {tx("Industry")}
              <select value={industry} onChange={(e) => update({ industry: e.target.value })} aria-controls="case-results">
                <option value="">{tx("All industries")}</option>
                {CASE_INDUSTRIES.map((value) => <option key={value} value={value}>{tx(value)}</option>)}
              </select>
            </label>
            <label>
              {tx("Service")}
              <select value={service} onChange={(e) => update({ service: e.target.value })} aria-controls="case-results">
                <option value="">{tx("All services")}</option>
                {CASE_SERVICES.map((value) => <option key={value} value={value}>{tx(value)}</option>)}
              </select>
            </label>
            <label>
              {tx("Search")}
              <input type="search" placeholder={tx("Company or keyword")} value={query} onChange={(e) => update({ q: e.target.value })} aria-controls="case-results" />
            </label>
          </div>
        </header>
        <div className={styles.shell}>
          <div className={styles.status}>
            <p role="status">{filtered.length} {tx(filtered.length === 1 ? "case study" : "case studies")}</p>
            {hasFilters ? <button type="button" onClick={() => update({ q: "", industry: "", service: "" })}>{tx("Clear filters")}</button> : null}
          </div>
          <ul id="case-results" className={styles.grid} data-filtered={hasFilters}>
            {filtered.map((entry) => (
              <li key={entry.id}>
                <CaseCard item={toCaseCard(entry)} />
                {entry.logo && entry.logo.width >= 80 ? (
                  <span className={styles.logo} data-dark={entry.logo.onDark}><Image src={entry.logo.src} alt="" width={entry.logo.width} height={entry.logo.height} unoptimized /></span>
                ) : null}
              </li>
            ))}
          </ul>
          {filtered.length === 0 ? <p className={styles.empty}>{tx("No matching case studies. Try another keyword or clear the filters.")}</p> : null}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
