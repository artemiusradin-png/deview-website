import styles from "./graphic.module.css";

const f = (n: number) => n.toFixed(1);

/** Line drawings for the service cards, one per service, drawn from simple formulas. */
const DRAWINGS: string[][] = [
  // Product: stacked planes, one per layer of the application
  Array.from({ length: 9 }, (_, i) => {
    const y = 130 + i * 38;
    return `M250 ${y - 90}L450 ${y}L250 ${y + 90}L50 ${y}Z`;
  }),
  // AI: a twisting lattice
  Array.from({ length: 26 }, (_, i) => {
    const a = (i / 26) * Math.PI * 2;
    const b = a + 2.3;
    return `M${f(250 + 200 * Math.cos(a))} ${f(280 + 200 * Math.sin(a))}L${f(250 + 200 * Math.cos(b))} ${f(280 + 200 * Math.sin(b))}`;
  }),
  // Data: many streams settling into one
  Array.from({ length: 17 }, (_, i) => `M0 ${f(40 + i * 30)}C180 ${f(40 + i * 30)} 220 ${f(240 + i * 5)} 500 ${f(240 + i * 5)}`),
  // Cloud: rising arcs
  Array.from({ length: 13 }, (_, i) => {
    const r = 40 + i * 24;
    return `M${250 - r} 460A${r} ${r} 0 0 1 ${250 + r} 460`;
  }),
  // Platforms: blocks on one grid
  Array.from({ length: 16 }, (_, i) => {
    const x = 70 + (i % 4) * 96;
    const y = 100 + Math.floor(i / 4) * 96;
    return `M${x} ${y}h72v72h-72zM${x + 72} ${y + 36}h24M${x + 36} ${y + 72}v24`;
  }),
];

export function ServiceGraphic({ index }: { index: number }) {
  const lines = DRAWINGS[index % DRAWINGS.length];
  return (
    <div className={styles.frame} data-tone={index % 3} aria-hidden="true">
      <div className={styles.plate}><svg viewBox="0 30 500 500" fill="none">
        {lines.map((d, i) => (
          <path key={d} d={d} stroke="currentColor" strokeWidth="1.6" opacity={f(0.35 + (0.6 * i) / lines.length)} />
        ))}
        {lines.map((d, i) => (i % 3 === 0 ? <path key={`p${d}`} d={d} className={styles.pulse} style={{ animationDelay: `${i * -0.7}s` }} pathLength={100} /> : null))}
      </svg></div>
    </div>
  );
}
