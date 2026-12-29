import type { ReactNode } from "react";
import { KeepHyphens } from "./KeepHyphens";

type SectionProps = {
  id: string;
  title: string;
  statement: string;
  /** Beside the content on wide screens, where it stays in view; or above it. */
  heading?: "beside" | "above";
  children: ReactNode;
};

export function Section({ id, title, statement, heading = "beside", children }: SectionProps) {
  const beside = heading === "beside";
  return (
    <section id={id} tabIndex={-1} aria-labelledby={`${id}-title`} className="wrap section">
      <div className={beside ? "lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-16" : ""}>
        <h2
          id={`${id}-title`}
          className={`text-h2 rise ${beside ? "max-w-xl lg:sticky lg:top-28 lg:self-start" : "max-w-3xl"}`}
        >
          {title}. <span className="text-gray">
            <KeepHyphens text={statement} />
          </span>
        </h2>
        <div className={beside ? "mt-10 lg:mt-1" : "mt-10 sm:mt-14"}>{children}</div>
      </div>
    </section>
  );
}
