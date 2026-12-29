import { quickFacts } from "../data/profile";

export function QuickFacts() {
  return (
    <section aria-label="Quick facts" className="wrap">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 md:grid-cols-4">
        {quickFacts.map((f) => (
          <div key={f.label} className="flex flex-col-reverse justify-end">
            <dt className="mt-1 text-sm text-gray-light">{f.label}</dt>
            <dd className="text-h3 tabular-nums">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
