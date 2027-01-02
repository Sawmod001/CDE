import Image from "next/image";

/**
 * ImageFrame: a 4:5 photograph with crop marks at the top-left and
 * bottom-right corners (docs/19 §2 recipe). Server component — next/image
 * with explicit `sizes`; `priority` only when the image is the LCP element.
 * Alt text is required and describes the photograph itself.
 */
export function ImageFrame({
  src,
  alt,
  width,
  height,
  sizes,
  crop = true,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  /** Render the print-style crop marks (default on). */
  crop?: boolean;
  /** Only for the LCP image of a page. */
  priority?: boolean;
  className?: string;
}) {
  const classes = ["image-frame", crop ? "cropped" : "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <figure className={classes}>
      <div className="image-frame-media">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
        />
      </div>
    </figure>
  );
}
