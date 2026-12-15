type Metric = { value: string; label: string };
type MetricsProps = { title: string; items: Metric[] } & (
  { scope: "personal" } | { scope: "project"; project: string }
);
export function Metrics(props: MetricsProps) {
  return (
    <div className="metrics">
      <h3>
        {props.scope === "project" && <>{props.project} — </>}
        {props.title}
      </h3>
      <dl>
        {props.items.map(({ value, label }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
