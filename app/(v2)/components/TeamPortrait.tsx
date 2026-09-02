import Image from "next/image";

/**
 * Headshot plate for team cards. The tone sets the surround behind the
 * photo so the card still reads on-brand while the image loads.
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
  return (
    <div className={`team-portrait team-portrait--${tone}`}>
      <Image
        src={src}
        alt={`${name}, ${role} at Iron Bridge Solutions`}
        fill
        sizes="(max-width: 900px) 100vw, 400px"
        className="team-photo"
        priority={priority}
      />
    </div>
  );
}
