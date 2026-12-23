import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SilentCaseVideo } from "@/components/SilentCaseVideo";
import { SiteFooter } from "@/components/SiteFooter";
import { SubpageNav } from "@/components/SubpageNav";
import { withSocialMetadata } from "@/lib/seo";
import { OIL_GAS_HUB_PATH, OIL_GAS_PAGES_UPDATED } from "@/lib/oil-gas/hub";
import { getAllRegions } from "@/lib/oil-gas/regions";
import { getAllMarkets } from "@/lib/oil-gas/markets";
import styles from "./oil-gas.module.css";

const SITE_URL = "https://deviewai.com";
const canonicalUrl = `${SITE_URL}${OIL_GAS_HUB_PATH}`;
const seoTitle = "Oil & Gas Planning, Control & Reporting Software | Deview";
const seoDescription = "Digital oilfield, planning, engineering data and reporting systems for international oil and gas operations.";

export const metadata: Metadata = withSocialMetadata({
  title: seoTitle,
  description: seoDescription,
  alternates: { canonical: canonicalUrl },
  openGraph: { title: seoTitle, description: seoDescription, url: canonicalUrl, siteName: "Deview", type: "website" },
});

const PILLARS = [
  { number: "01", label: "Controls", title: "Capital Project Controls & Scheduling", body: "A governed schedule, actuals and exceptions across the capital portfolio, with Primavera P6 and SAP PM synchronisation where the environment requires it.", proof: "Planning → actuals → management action" },
  { number: "02", label: "Engineering intelligence", title: "Engineering Data & Drawing RAG", body: "Source-grounded retrieval across P&IDs, isometric drawings and technical records, with ASME and API context preserved for expert review.", proof: "Question → cited source → human review" },
  { number: "03", label: "Field operations", title: "Daily Drilling & Field Production", body: "Automated DDR parsing, production telemetry and exception handling assembled into one operating picture from field to management.", proof: "Field event → structured record → decision" },
  { number: "04", label: "Sovereignty", title: "On-Premise & Air-Gapped Security", body: "Private infrastructure, sovereign VPC or air-gapped deployment patterns designed for zero cloud leakage and controlled model access.", proof: "Your environment → your data boundary" },
] as const;

const structuredData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  url: canonicalUrl,
  name: seoTitle,
  description: seoDescription,
  dateModified: OIL_GAS_PAGES_UPDATED,
};

export default function OilAndGasPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <main className={styles.page}>
        <div className={styles.shell}>
          <SubpageNav backHref="/case-studies" />
          <header className={styles.hero}>
            <div className={styles.kicker}><span>01</span> Oil, gas &amp; energy operations</div>
            <div className={styles.heroGrid}>
              <h1>Make the field legible to the whole operation.</h1>
              <div><p>Digital oilfield systems, engineering data and project controls for teams that cannot accept a disconnected record—or an uncontrolled cloud boundary.</p><Link href="/en/contact" className={styles.inlineLink}>Discuss an operating system <span>↗</span></Link></div>
            </div>
          </header>

          <section className={styles.flagship} aria-labelledby="dof-heading">
            <div className={styles.sectionLead}>
              <div><p className={styles.kicker}><span>02</span> Deview DOF</p><h2 id="dof-heading">One operating picture.<br />No loose ends.</h2></div>
              <p>Deview DOF connects the plan, the engineering record and daily field reality without weakening the data boundary around critical operations.</p>
            </div>
            <div className={styles.film}>
              <SilentCaseVideo src="/video/cases/enerquest-dof.mp4" poster="/images/cases/video-posters/enerquest-dof.jpg" className={styles.filmVideo} />
              <div className={styles.filmCaption}>
                <div style={{ marginBottom: "20px" }}>
                  <Image
                    src="/client-logos/enerquest-white.png"
                    alt="EnerQuest Energy"
                    width={383}
                    height={91}
                    style={{ height: "28px", width: "auto", objectFit: "contain" }}
                    unoptimized
                  />
                </div>
                <span>Nigeria / Pilot</span><strong>EnerQuest Energy</strong><p>Production, equipment and exceptions in one upstream operating view.</p><Link href="/en/case-studies/enerquest">Read the pilot <span>↗</span></Link>
              </div>
            </div>
            <ol className={styles.pillars}>
              {PILLARS.map((pillar) => <li key={pillar.number}><div className={styles.pillarTop}><span>{pillar.number}</span><em>{pillar.label}</em></div><h3>{pillar.title}</h3><p>{pillar.body}</p><small>{pillar.proof}</small></li>)}
            </ol>
          </section>

          <section className={styles.matrix} id="regional-hubs" aria-labelledby="regions-heading">
            <div>
              <p className={styles.kicker}><span>03</span> Regional hubs &amp; markets</p>
              <h2 id="regions-heading">5 Regional Hubs. 25 Sovereign Energy Markets.</h2>
            </div>
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px", marginBottom: "40px" }}>
                {getAllRegions().map((region) => (
                  <Link
                    key={region.slug}
                    href={`/en/industries/oil-and-gas/regions/${region.slug}`}
                    style={{
                      padding: "24px",
                      background: "#fff",
                      border: "1px solid var(--ds-line, #ded5c5)",
                      textDecoration: "none",
                      color: "inherit",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <span style={{ fontSize: "11px", fontWeight: 700, color: "#806000", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "6px" }}>
                      Regional Hub
                    </span>
                    <h3 style={{ fontSize: "18px", fontWeight: 600, margin: "0 0 8px" }}>{region.name}</h3>
                    <p style={{ fontSize: "13px", lineHeight: 1.5, color: "var(--ds-muted, #555047)", margin: "0 0 16px", flexGrow: 1 }}>
                      {region.title}
                    </p>
                    <span style={{ fontSize: "12px", fontWeight: 600, color: "var(--ds-ink, #12100e)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                      Explore Operating Hub →
                    </span>
                  </Link>
                ))}
              </div>

              <div style={{ padding: "28px", background: "rgba(18, 16, 14, 0.02)", border: "1px solid var(--ds-line, #ded5c5)" }}>
                <h3 style={{ fontSize: "14px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "16px", color: "var(--ds-ink, #12100e)" }}>
                  Sovereign Country Concessions &amp; Markets
                </h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  {getAllMarkets().map((m) => (
                    <Link
                      key={m.slug}
                      href={`/en/industries/oil-and-gas/markets/${m.slug}`}
                      style={{
                        padding: "8px 14px",
                        background: "#fff",
                        border: "1px solid var(--ds-line, #ded5c5)",
                        fontSize: "12px",
                        fontWeight: 500,
                        textDecoration: "none",
                        color: "var(--ds-ink, #12100e)",
                      }}
                    >
                      {m.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className={styles.closing}><p>Start with the operating gap.</p><h2>What can&rsquo;t management see until someone rebuilds the report?</h2><Link href="/en/contact">Map the system <span>↗</span></Link></section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
