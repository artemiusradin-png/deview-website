import type { DepthSection } from "@/lib/solutions/depth";
import styles from "./depth.module.css";

/** A process drawn left to right (top to bottom on phones). Real text, so it can be read and indexed. */
export function FlowFigure({ flow }: { flow: NonNullable<DepthSection["flow"]> }) {
  return (
    <figure className={styles.flow}>
      <ol>
        {flow.steps.map(([title, detail], index) => (
          <li key={title}>
            <span className={styles.step}>{String(index + 1).padStart(2, "0")}</span>
            <strong>{title}</strong>
            <span>{detail}</span>
          </li>
        ))}
      </ol>
      <figcaption>{flow.caption}</figcaption>
    </figure>
  );
}

export function DepthTable({ table, label }: { table: NonNullable<DepthSection["table"]>; label: string }) {
  return (
    <div className={styles.tableWrap} role="region" aria-label={label} tabIndex={0}>
      <table className={styles.table}>
        <thead>
          <tr>
            {table.head.map((cell, i) =>
              cell ? (
                <th key={cell} scope="col">
                  {cell}
                </th>
              ) : (
                <td key={i} />
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row">
                    {cell}
                  </th>
                ) : (
                  <td key={i}>{cell}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
