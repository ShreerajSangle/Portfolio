import type { Proof } from "../data/profile";
import { shots } from "../data/shots";
import { Flow } from "./Flow";
import { Icon } from "./Icon";
import { HorizonTable, LatencyTable, RiskTable } from "./ResultTables";
import { WeekChart } from "./WeekChart";

const files = import.meta.glob<string>("../assets/proof/*", { eager: true, query: "?url", import: "default" });

function url(file: string) {
  const found = files[`../assets/proof/${file}`];
  if (!found) throw new Error(`Missing proof file: ${file}`);
  return found;
}

const srcSet = (name: string, widths: number[], format: string) =>
  widths.map((w) => `${url(`${name}-${w}.${format}`)} ${w}w`).join(", ");

type ShotProps = { proof: Extract<Proof, { kind: "shot" }>; sizes: string; eager: boolean };

function Shot({ proof, sizes, eager }: ShotProps) {
  const { width, height, narrow } = shots[proof.name];
  const wide = [960, 1440, Math.min(width, 2240)];
  return (
    <picture>
      {narrow &&
        ["avif", "webp"].map((format) => (
          <source
            key={format}
            media="(max-width: 39.99rem)"
            type={`image/${format}`}
            srcSet={srcSet(`${proof.name}-narrow`, [480, 880], format)}
            sizes="85vw"
            width={narrow.width}
            height={narrow.height}
          />
        ))}
      <source type="image/avif" srcSet={srcSet(proof.name, wide, "avif")} sizes={sizes} />
      <img
        src={url(`${proof.name}-1440.webp`)}
        srcSet={srcSet(proof.name, wide, "webp")}
        sizes={sizes}
        width={width}
        height={height}
        alt={proof.alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding="async"
        className="shot"
      />
    </picture>
  );
}

function Evidence({ proof, sizes, eager }: { proof: Proof; sizes: string; eager: boolean }) {
  switch (proof.kind) {
    case "shot":
      return <Shot proof={proof} sizes={sizes} eager={eager} />;
    case "video":
      return (
        <video
          controls
          muted
          playsInline
          preload="none"
          width={1280}
          height={800}
          poster={url(`${proof.name}-poster.webp`)}
          src={url(`${proof.name}.mp4`)}
          aria-label={proof.label}
          className="shot"
        />
      );
    case "notebook":
      return (
        <img
          src={url("bicycles-random-forest.webp")}
          width={1005}
          height={547}
          alt={proof.alt}
          loading="lazy"
          decoding="async"
          className="shot"
        />
      );
    case "week":
      return <WeekChart />;
    case "horizons":
      return <HorizonTable />;
    case "latency":
      return <LatencyTable />;
    case "risk":
      return <RiskTable />;
    case "flow":
      return <Flow steps={proof.steps} />;
  }
}

type ProofFigureProps = {
  proof: Proof;
  gradient: string;
  /** How wide the figure is drawn, for picking an image size. */
  sizes: string;
  /** The page's main image loads first; everything else waits until it is near. */
  eager?: boolean;
  /** Marks the figure that moves between the homepage and the case study. */
  lead?: boolean;
};

/** One piece of evidence with the caption that says what it is. */
export function ProofFigure({ proof, gradient, sizes, eager = false, lead = false }: ProofFigureProps) {
  const captured = proof.kind === "shot" || proof.kind === "video" || proof.kind === "notebook";
  return (
    <figure className="min-w-0">
      <div
        data-panel={lead || undefined}
        className={`panel ${captured ? `panel-mat bg-linear-to-tr ${gradient}` : "panel-chart"}`}
      >
        <Evidence proof={proof} sizes={sizes} eager={eager} />
      </div>
      <figcaption className="mt-3 max-w-[70ch] text-sm text-gray-light">
        {proof.caption}
        {proof.source && (
          <>
            {" "}
            <a href={proof.source.href} target="_blank" rel="noreferrer" className="source-link">
              {proof.source.label}
              <Icon name="external" className="ml-0.5 inline size-3.5 align-[-0.15em]" />
            </a>
          </>
        )}
      </figcaption>
    </figure>
  );
}
