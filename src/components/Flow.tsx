/** Steps of a real process, top to bottom, or left to right where there is room. */
export function Flow({ steps }: { steps: { title: string; detail: string }[] }) {
  return (
    <ol className="flow">
      {steps.map((s) => (
        <li key={s.title}>
          <span className="block font-medium text-paper">{s.title}</span>
          <span className="mt-0.5 block text-sm text-gray-light">{s.detail}</span>
        </li>
      ))}
    </ol>
  );
}
