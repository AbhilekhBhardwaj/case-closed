import type { Suspect } from "@/data/types";

/** A stylised noir silhouette portrait — no photos, just light and shadow. */
export function Portrait({
  suspect,
  size = 120,
  className = "",
}: {
  suspect: Pick<Suspect, "id" | "accent" | "look" | "initials" | "name">;
  size?: number;
  className?: string;
}) {
  const id = `p-${suspect.id}`;
  const c = suspect.accent;
  return (
    <svg
      viewBox="0 0 120 150"
      width={size}
      height={(size * 150) / 120}
      className={className}
      role="img"
      aria-label={`Portrait of ${suspect.name}`}
    >
      <defs>
        <radialGradient id={`${id}-bg`} cx="50%" cy="30%" r="80%">
          <stop offset="0%" stopColor={c} stopOpacity="0.55" />
          <stop offset="60%" stopColor="#1a181c" />
          <stop offset="100%" stopColor="#09080a" />
        </radialGradient>
        <linearGradient id={`${id}-fig`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2c2830" />
          <stop offset="100%" stopColor="#0c0b0d" />
        </linearGradient>
        <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={c} stopOpacity="0.9" />
          <stop offset="40%" stopColor={c} stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="120" height="150" fill={`url(#${id}-bg)`} />
      {/* shoulders */}
      <path d="M8 150 C12 112 36 104 60 104 C84 104 108 112 112 150 Z" fill={`url(#${id}-fig)`} />
      <path d="M8 150 C12 112 36 104 60 104" fill="none" stroke={`url(#${id}-rim)`} strokeWidth="1.5" />
      {/* collar */}
      <path d="M46 106 L60 128 L74 106 Z" fill="#e8dfca" opacity="0.85" />
      {/* neck */}
      <rect x="53" y="86" width="14" height="22" fill="#15131a" />
      {/* head */}
      <ellipse cx="60" cy="64" rx="22" ry="27" fill={`url(#${id}-fig)`} />
      <path d="M38 62 C38 38 82 38 82 62" fill="none" stroke={`url(#${id}-rim)`} strokeWidth="1.5" />
      {suspect.look === "bun" && (
        <>
          <path d="M37 62 C34 34 86 34 83 62 C80 46 40 46 37 62Z" fill="#0a090b" />
          <circle cx="60" cy="30" r="9" fill="#0a090b" />
        </>
      )}
      {suspect.look === "waves" && (
        <path
          d="M36 70 C30 40 44 33 60 33 C78 33 90 42 84 70 C82 52 76 46 60 46 C44 46 40 54 36 70Z"
          fill="#0a090b"
        />
      )}
      {suspect.look === "short" && (
        <path d="M38 58 C38 34 82 34 82 58 C76 46 44 46 38 58Z" fill="#0a090b" />
      )}
      {suspect.look === "bald" && (
        <path d="M39 56 C42 40 78 40 81 56" fill="none" stroke={c} strokeOpacity="0.35" strokeWidth="1" />
      )}
      {/* glasses glint for the doctor and secretary */}
      {(suspect.id === "whitlock" || suspect.id === "margaret") && (
        <g fill="none" stroke={c} strokeOpacity="0.8" strokeWidth="1">
          <circle cx="51" cy="64" r="5.5" />
          <circle cx="69" cy="64" r="5.5" />
          <path d="M56.5 64 L63.5 64" />
        </g>
      )}
      <text
        x="60"
        y="144"
        textAnchor="middle"
        fontFamily="var(--font-playfair), serif"
        fontSize="9"
        letterSpacing="3"
        fill={c}
        opacity="0.9"
      >
        {suspect.initials}
      </text>
    </svg>
  );
}
