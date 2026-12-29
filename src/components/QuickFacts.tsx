import { quickFacts } from "../data/profile";

export function QuickFacts() {
  return (
    <section aria-label="Quick facts" className="wrap">
      <dl className="grid grid-cols-3 gap-x-4 border-t border-line pt-8 sm:gap-x-6">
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
