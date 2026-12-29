import { horizons, latency, riskChecks } from "../data/evidence";

/** A bar inside a table cell. The number beside it carries the value. */
function Bar({ value, max, mark }: { value: number; max: number; mark?: number }) {
  return (
    <svg aria-hidden="true" width="100%" height="14" className="mt-2 block">
      <rect y="2" width="100%" height="10" rx="4" className="fill-line" />
      <rect y="2" width={`${(value / max) * 100}%`} height="10" rx="4" className="fill-orange" />
      {mark !== undefined && (
        <rect x={`${(mark / max) * 100}%`} width="2" height="14" className="fill-paper" />
      )}
    </svg>
  );
}

export function HorizonTable() {
  return (
    <table className="data-table">
      <thead>
        <tr>
          <th scope="col">Forecast</th>
          <th scope="col">Typical error</th>
          <th scope="col">Direction right</th>
        </tr>
      </thead>
      <tbody>
        {horizons.map((h) => (
          <tr key={h.days}>
            <th scope="row" className="whitespace-nowrap">
              {h.days} {h.days === 1 ? "day" : "days"}
            </th>
            <td>
              ${h.rmse.toFixed(2)}
              <Bar value={h.rmse} max={30} />
            </td>
            <td>
              {h.direction}%
              <Bar value={h.direction} max={100} mark={50} />
            </td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <td colSpan={3} className="text-sm text-gray-light">
            The white line marks 50%, the same as guessing.
          </td>
        </tr>
      </tfoot>
    </table>
  );
}

export function LatencyTable() {
  return (
    <table className="data-table">
      <thead>
        <tr>
          <th scope="col">Users at once</th>
          <th scope="col">1</th>
          <th scope="col">5</th>
          <th scope="col">10</th>
        </tr>
      </thead>
      <tbody>
        {latency.map((row) => (
          <tr key={row.name}>
            <th scope="row">{row.name}</th>
            {row.ms.map((ms) => (
              <td key={ms}>{ms.toLocaleString("en-IE")}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function RiskTable() {
  return (
    <ul className="divide-y divide-line">
      {riskChecks.map((r) => (
        <li key={r.text} className="py-5 first:pt-0 last:pb-0">
          <p className="text-paper">&ldquo;{r.text}&rdquo;</p>
          <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 text-sm sm:grid-cols-[1fr_2fr_2fr]">
            <div>
              <dt className="text-gray">Emotion</dt>
              <dd>{r.emotion}</dd>
            </div>
            <div>
              <dt className="text-gray">Words found</dt>
              <dd>{r.found}</dd>
            </div>
            <div>
              <dt className="text-gray">Crisis flag</dt>
              <dd className={r.flags ? "font-medium text-orange-bright" : ""}>{r.flags ? `Flagged: ${r.flags}` : "None"}</dd>
            </div>
          </dl>
        </li>
      ))}
    </ul>
  );
}
