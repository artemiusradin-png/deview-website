"use client";

import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { SITE_INQUIRY_EMAIL } from "@/lib/site-contact";
import { motion, AnimatePresence } from "framer-motion";
import { SiteFooter } from "@/components/SiteFooter";
import { SubpageNav } from "@/components/SubpageNav";
import { useLocaleContext } from "@/lib/i18n/locale-context";
import type { Dictionary } from "@/lib/i18n/dict-en";

const STORAGE_KEY = "deview-portal-ref";
const ADMIN_PORTAL_URL = "https://deview-task-manager.netlify.app";

type Milestone = {
  id: string;
  title: string;
  description: string;
  position: number;
};

type Document = {
  id: string;
  name: string;
  url: string;
  fileType: "pdf" | "docx" | "image" | "other";
  uploadedAt: string;
};

type Portal = {
  reference: string;
  clientName: string;
  projectTitle: string;
  currentStage: number;
  createdAt: string;
  updatedAt: string;
  milestones: Milestone[];
  documents: Document[];
};

function milestoneStatus(index: number, currentStage: number) {
  if (index < currentStage) return "done";
  if (index === currentStage) return "active";
  return "upcoming";
}

function fileTypeIcon(fileType: Document["fileType"]) {
  if (fileType === "pdf") return "PDF";
  if (fileType === "docx") return "DOC";
  if (fileType === "image") return "IMG";
  return "FILE";
}

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(iso));
}

function PortalView({
  portal,
  onLogout,
  t,
}: {
  portal: Portal;
  onLogout: () => void;
  t: Dictionary["clientPortalPage"];
}) {
  const progress =
    portal.milestones.length > 0
      ? Math.round((portal.currentStage / portal.milestones.length) * 100)
      : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div className="mb-8 flex flex-col gap-2 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="section-label mb-1">{t.projectPortal}</p>
          <h1 className="hero-heading text-[clamp(1.4rem,4vw,2rem)]">
            {portal.projectTitle}
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            {portal.clientName}
          </p>
        </div>
        <div className="flex flex-col items-start gap-1 sm:items-end">
          <span className="text-[0.6rem] uppercase tracking-[0.2em] text-[var(--white-40)]">
            {t.referenceLabel}
          </span>
          <span className="font-mono text-xs text-[var(--white-60)]">
            {portal.reference}
          </span>
          <button
            type="button"
            onClick={onLogout}
            className="mt-1 text-[0.6rem] uppercase tracking-[0.15em] text-[var(--white-40)] underline-offset-2 hover:text-[var(--white-60)] hover:underline"
          >
            {t.signOut}
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-10">
        <div className="mb-2 flex justify-between text-[0.6rem] uppercase tracking-[0.15em] text-[var(--white-40)]">
          <span>{t.overallProgress}</span>
          <span>{progress}%</span>
        </div>
        <div className="h-px w-full bg-[var(--white-10)]">
          <div
            className="h-px bg-[var(--white-80)] transition-all duration-700"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Milestone timeline */}
      <section className="mb-12">
        <p className="section-label mb-6">{t.milestonesLabel}</p>
        <div className="flex flex-col gap-0">
          {portal.milestones.map((m, i) => {
            const status = milestoneStatus(i, portal.currentStage);
            return (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="flex gap-5"
              >
                {/* Left rail */}
                <div className="flex flex-col items-center">
                  <div
                    className={[
                      "mt-1 h-3 w-3 flex-shrink-0 rounded-full border transition-all duration-300",
                      status === "done"
                        ? "border-[var(--white-80)] bg-[var(--white-80)]"
                        : status === "active"
                          ? "border-[var(--white-90)] bg-transparent shadow-[0_0_0_4px_rgba(240,240,250,0.12)]"
                          : "border-[var(--white-20)] bg-transparent",
                    ].join(" ")}
                  />
                  {i < portal.milestones.length - 1 && (
                    <div
                      className="mt-1 w-px flex-1 bg-[var(--white-10)]"
                      style={{ minHeight: "2rem" }}
                    />
                  )}
                </div>

                {/* Content */}
                <div
                  className={`pb-8 ${i === portal.milestones.length - 1 ? "pb-2" : ""}`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={[
                        "text-sm font-medium",
                        status === "done"
                          ? "text-[var(--white-60)] line-through decoration-[var(--white-20)]"
                          : status === "active"
                            ? "text-[var(--white-90)]"
                            : "text-[var(--white-40)]",
                      ].join(" ")}
                    >
                      {m.title}
                    </span>
                    <span
                      className={[
                        "text-[0.55rem] uppercase tracking-[0.14em] px-1.5 py-0.5",
                        status === "done"
                          ? "text-[var(--white-40)] bg-[rgba(240,240,250,0.04)]"
                          : status === "active"
                            ? "text-[var(--white-90)] border border-[var(--white-20)]"
                            : "text-[var(--white-20)]",
                      ].join(" ")}
                    >
                      {status === "done"
                        ? t.statusComplete
                        : status === "active"
                          ? t.statusInProgress
                          : t.statusUpcoming}
                    </span>
                  </div>
                  {m.description && (
                    <p
                      className={[
                        "mt-1 max-w-xl text-sm leading-relaxed",
                        status === "upcoming"
                          ? "text-[var(--white-20)]"
                          : "text-[var(--text-muted)]",
                      ].join(" ")}
                    >
                      {m.description}
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Documents */}
      <details
        className="group/documents mb-10 border-y border-[var(--white-10)]"
        open={portal.documents.length > 0}
      >
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 marker:content-none [&::-webkit-details-marker]:hidden">
          <span className="section-label">{t.documentsLabel}</span>
          <span className="flex items-center gap-3 text-[0.6rem] uppercase tracking-[0.14em] text-[var(--white-40)]">
            {portal.documents.length}{" "}
            {portal.documents.length === 1
              ? t.documentCountSingular
              : t.documentCountPlural}
            <span
              aria-hidden
              className="text-base font-light transition-transform duration-200 group-open/documents:rotate-45"
            >
              +
            </span>
          </span>
        </summary>
        <div className="pb-5">
          {portal.documents.length > 0 ? (
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {portal.documents.map((doc) => (
                <a
                  key={doc.id}
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 border border-[var(--white-10)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--white-30)] hover:bg-[var(--surface-elevated)]"
                >
                  <span className="flex-shrink-0 text-[0.55rem] font-bold uppercase tracking-wider text-[var(--white-40)] group-hover:text-[var(--white-60)]">
                    {fileTypeIcon(doc.fileType)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs text-[var(--white-80)] group-hover:text-[var(--white-100)]">
                      {doc.name}
                    </p>
                    <p className="text-[0.6rem] text-[var(--white-30)]">
                      {formatDate(doc.uploadedAt)}
                    </p>
                  </div>
                  <span className="flex-shrink-0 text-[var(--white-30)] group-hover:text-[var(--white-60)]">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[var(--white-40)]">{t.noDocuments}</p>
          )}
        </div>
      </details>

      <p className="text-[0.6rem] uppercase tracking-[0.12em] text-[var(--white-20)]">
        {t.lastUpdated} {formatDate(portal.updatedAt)}
      </p>
    </motion.div>
  );
}

function LoginView({
  onSuccess,
  t,
}: {
  onSuccess: (portal: Portal, reference: string) => void;
  t: Dictionary["clientPortalPage"];
}) {
  const [reference, setReference] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const ref = reference.trim().toUpperCase();
    if (!ref) return;

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch(`/api/client-portal/${encodeURIComponent(ref)}`, {
        cache: "no-store",
      });
      if (res.status === 404) {
        setStatus("error");
        setErrorMsg(t.notFound);
        return;
      }
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(t.unavailable);
        return;
      }
      const portal: Portal = await res.json();
      onSuccess(portal, ref);
    } catch {
      setStatus("error");
      setErrorMsg(t.connectError);
    }
  }

  return (
    <main className="portal-login min-h-screen">
      {/* Back nav */}
      <div className="absolute left-0 right-0 top-0 z-10 section-gutter">
        <div className="mx-auto max-w-6xl pt-5">
          <SubpageNav backHref="/" />
        </div>
      </div>

      {/* Centred card */}
      <div className="relative flex w-full items-center justify-center px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="w-full max-w-sm space-y-6"
        >
          {/* Branding */}
          <div className="space-y-1">
            <p className="section-label">{t.portalLabel}</p>
            <h1 className="hero-heading text-[clamp(1.5rem,5vw,2rem)]">
              {t.heading}
            </h1>
            <p className="text-sm leading-relaxed text-[var(--text-muted)]">
              {t.description}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="flex flex-col gap-2 text-[0.65rem] uppercase tracking-[0.2em] text-[var(--white-60)]">
              {t.refLabel}
              <input
                ref={inputRef}
                type="text"
                value={reference}
                onChange={(e) => setReference(e.target.value.toUpperCase())}
                required
                autoComplete="off"
                spellCheck={false}
                placeholder={t.refPlaceholder}
                className="min-h-14 w-full border border-[var(--white-20)] bg-[var(--surface-elevated)] px-5 py-4 font-mono text-base uppercase tracking-[0.2em] text-[var(--white-90)] outline-none transition-colors [-webkit-appearance:none] placeholder:normal-case placeholder:tracking-normal placeholder:text-[var(--white-30)] focus:border-[var(--white-80)]"
              />
            </label>

            <AnimatePresence>
              {status === "error" && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-sm text-red-400"
                >
                  {errorMsg}
                </motion.p>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full border border-[var(--white-40)] bg-transparent px-8 py-4 text-[0.7rem] uppercase tracking-[0.2em] text-[var(--white-90)] transition-colors hover:border-[var(--white-90)] hover:text-[var(--white-100)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {status === "loading" ? t.verifying : t.openPortal}
            </button>
          </form>

          {/* Footer note */}
          <p className="text-[0.65rem] leading-relaxed text-[var(--white-30)]">
            {t.footerNote}{" "}
            <a
              href={`mailto:${SITE_INQUIRY_EMAIL}`}
              className="text-[var(--white-50)] underline underline-offset-4 hover:text-[var(--white-80)]"
            >
              {SITE_INQUIRY_EMAIL}
            </a>
          </p>

          <a
            href={ADMIN_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-[0.6rem] uppercase tracking-[0.15em] text-[var(--white-30)] underline-offset-4 hover:text-[var(--white-60)] hover:underline"
          >
            {t.adminLogin} ↗
          </a>
        </motion.div>
      </div>
    </main>
  );
}

export default function ClientPortalPage() {
  const { dict } = useLocaleContext();
  const t = dict.clientPortalPage;
  const [portal, setPortal] = useState<Portal | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const fetchPortalData = useCallback(async (ref: string, silent = false) => {
    try {
      const res = await fetch(
        `/api/client-portal/${encodeURIComponent(ref)}`,
        { cache: "no-store" },
      );
      if (res.ok) {
        const data: Portal = await res.json();
        setPortal(data);
        return true;
      } else if (!silent) {
        sessionStorage.removeItem(STORAGE_KEY);
        setPortal(null);
      }
    } catch {
      // ignore
    }
    return false;
  }, []);

  const tryAutoLoad = useCallback(async () => {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (!saved) {
      setHydrated(true);
      return;
    }
    await fetchPortalData(saved);
    setHydrated(true);
  }, [fetchPortalData]);

  useEffect(() => {
    void Promise.resolve().then(tryAutoLoad);
  }, [tryAutoLoad]);

  useEffect(() => {
    function handleSync() {
      if (document.visibilityState === "visible") {
        const saved = sessionStorage.getItem(STORAGE_KEY);
        if (saved) {
          void fetchPortalData(saved, true);
        }
      }
    }

    window.addEventListener("focus", handleSync);
    document.addEventListener("visibilitychange", handleSync);
    return () => {
      window.removeEventListener("focus", handleSync);
      document.removeEventListener("visibilitychange", handleSync);
    };
  }, [fetchPortalData]);

  function handleSuccess(p: Portal, reference: string) {
    sessionStorage.setItem(STORAGE_KEY, reference);
    setPortal(p);
  }

  function handleLogout() {
    sessionStorage.removeItem(STORAGE_KEY);
    setPortal(null);
  }

  if (!hydrated) {
    return <div className="min-h-screen bg-[var(--background)]" />;
  }

  // Login view is full-screen with its own layout
  if (!portal) {
    return <LoginView onSuccess={handleSuccess} t={t} />;
  }

  return (
    <>
      <main className="section-gutter min-h-screen overflow-x-clip bg-[var(--background)] bg-grid pb-[max(2rem,env(safe-area-inset-bottom))] pt-[calc(5.5rem+env(safe-area-inset-top))] text-[var(--text)] sm:pb-10 sm:pt-24">
        <div className="mx-auto max-w-4xl">
          <SubpageNav backHref="/" />

          <div className="panel border border-[var(--white-20)] bg-[var(--surface)] p-5 md:p-10">
            <AnimatePresence mode="wait">
              <PortalView
                key="portal"
                portal={portal}
                onLogout={handleLogout}
                t={t}
              />
            </AnimatePresence>
          </div>
        </div>
      </main>
      <SiteFooter hideCta />
    </>
  );
}
