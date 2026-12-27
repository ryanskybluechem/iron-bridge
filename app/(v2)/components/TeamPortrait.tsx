/**
 * Headshot plate for team cards. Uses pre-encoded static WebP assets served
 * directly from CDN edge (zero serverless /_next/image invocations).
 */
export default function TeamPortrait({
  src,
  name,
  role,
  tone = "copper",
  priority = false,
}: {
  src: string;
  name: string;
  role: string;
  tone?: "copper" | "steel" | "sand";
  priority?: boolean;
}) {
  const webpSrc = src.replace(/\.(jpe?g|png)$/i, ".webp");
  return (
    <div className={`team-portrait team-portrait--${tone}`}>
      <img
        src={webpSrc}
        alt={`${name}, ${role} at Iron Bridge Solutions`}
        width={560}
        height={840}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className="team-photo"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      />
    </div>
  );
}
