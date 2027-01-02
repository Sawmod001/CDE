import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { ImageFrame } from "./ImageFrame";

/**
 * PageHero: the shared interior-page hero — mono label, serif h1, lead,
 * breadcrumb at the bottom edge, optionally a 4:5 photograph in a second
 * column on wide screens (7/5 split at lg, stacked on phones).
 * Server component; the h1 is server-rendered and never hidden behind JS
 * (AGENTS.md rule 5), so it stays the LCP element.
 */
export function PageHero({
  label,
  heading,
  lead,
  crumb,
  image,
}: {
  label: string;
  heading: string;
  lead?: string;
  crumb: { name: string; href: string };
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    sizes?: string;
  };
}) {
  return (
    <header className={`page-hero${image ? " page-hero--media" : ""}`}>
      <div className="container-page page-hero-grid">
        <div className="page-hero-copy">
          <p className="label">{label}</p>
          <h1>{heading}</h1>
          {lead ? <p className="page-hero-lead">{lead}</p> : null}
        </div>
        {image ? (
          <div className="page-hero-media">
            <ImageFrame
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes={image.sizes ?? "(min-width: 64rem) 40vw, 100vw"}
            />
          </div>
        ) : null}
      </div>
      <Breadcrumb items={[crumb]} />
    </header>
  );
}
