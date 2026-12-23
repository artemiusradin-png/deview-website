import { T } from "@/lib/i18n/locale-context";
import styles from "./diagram.module.css";

export type DiagramSpec =
  | { type: "flow"; steps: readonly string[] }
  | { type: "hub"; center: string; around: readonly string[] }
  | { type: "boundary"; label: string; inside: readonly string[]; outside: string }
  | { type: "chart"; label: string; note: string }
  | { type: "search"; query: string; results: readonly string[] };

/** Simple moving diagrams on a white plate, for services that have no product screen to show. */
export function Diagram({ spec }: { spec: DiagramSpec }) {
  return (
    <div className={styles.plate} data-type={spec.type}>
      {spec.type === "flow" ? (
        <ol>{spec.steps.map((step, index) => <li key={step}><i>{String(index + 1).padStart(2, "0")}</i><T>{step}</T></li>)}</ol>
      ) : null}
      {spec.type === "hub" ? (
        <>
          <svg viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
            {spec.around.map((name, index) => {
              const x = index % 2 ? 330 : 70;
              const y = 50 + Math.floor(index / 2) * 100;
              return <path key={name} d={`M${x} ${y}C200 ${y} 200 150 200 150`} pathLength={100} />;
            })}
          </svg>
          <ul>{spec.around.map((name) => <li key={name}><T>{name}</T></li>)}</ul>
          <strong><T>{spec.center}</T></strong>
        </>
      ) : null}
      {spec.type === "boundary" ? (
        <>
          <div>
            <strong><T>{spec.label}</T></strong>
            <ul>{spec.inside.map((name) => <li key={name}><T>{name}</T></li>)}</ul>
          </div>
          <span><T>{spec.outside}</T></span>
        </>
      ) : null}
      {spec.type === "chart" ? (
        <>
          <strong><T>{spec.label}</T></strong>
          <svg viewBox="0 0 400 180" fill="none" aria-hidden="true">
            {[30, 75, 120, 165].map((y) => <path key={y} d={`M0 ${y}H400`} className={styles.grid} />)}
            <path d="M0 150C40 146 60 128 95 132S150 112 185 104S235 118 262 92S320 60 345 44S385 34 400 26" className={styles.line} pathLength={100} />
            <circle cx="345" cy="44" r="7" />
          </svg>
          <span><T>{spec.note}</T></span>
        </>
      ) : null}
      {spec.type === "search" ? (
        <>
          <p><svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="9" cy="9" r="5.5" /><path d="m13 13 4 4" /></svg><T>{spec.query}</T></p>
          <ol>{spec.results.map((name) => <li key={name}><T>{name}</T><i /><i /></li>)}</ol>
        </>
      ) : null}
    </div>
  );
}
