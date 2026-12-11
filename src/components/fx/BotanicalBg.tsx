/**
 * Delicate, fine-line pressed botanical & wildflower artwork tucked faintly
 * into backgrounds and section dividers — warm literary stationery feel.
 */

export function BotanicalCorner({
  position = "top-right",
  tone = "earth",
  className = ""
}: {
  position?: "top-right" | "bottom-left" | "top-left" | "bottom-right";
  tone?: "earth" | "sage" | "light";
  className?: string;
}) {
  const posCls = {
    "top-right": "top-0 right-0",
    "bottom-left": "bottom-0 left-0 rotate-180",
    "top-left": "top-0 left-0 -scale-x-100",
    "bottom-right": "bottom-0 right-0 -scale-y-100"
  }[position];

  const stroke =
    tone === "light"
      ? "#f7f1e8"
      : tone === "sage"
      ? "#5b6b54"
      : "#8c5c4a";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 420"
      fill="none"
      className={`pointer-events-none absolute w-80 sm:w-[28rem] h-auto opacity-[0.22] select-none ${posCls} ${className}`}
    >
      {/* Flowing main wildflower stem */}
      <path
        d="M410 -10 C 365 65, 340 120, 290 190 C 245 252, 200 295, 130 345"
        stroke={stroke}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Secondary arching branch */}
      <path
        d="M350 92 C 295 86, 250 105, 198 142"
        stroke={stroke}
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M275 210 C 285 260, 275 308, 250 355"
        stroke={stroke}
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* Open wildflower blossom #1 (cosmos / meadow flower) */}
      <g transform="translate(192 146) rotate(-18)" stroke={stroke} strokeWidth="1.05">
        <ellipse cx="0" cy="-22" rx="8.5" ry="18" />
        <ellipse cx="21" cy="-7" rx="8.5" ry="18" transform="rotate(72 21 -7)" />
        <ellipse cx="13" cy="18" rx="8.5" ry="18" transform="rotate(144 13 18)" />
        <ellipse cx="-13" cy="18" rx="8.5" ry="18" transform="rotate(216 -13 18)" />
        <ellipse cx="-21" cy="-7" rx="8.5" ry="18" transform="rotate(288 -21 -7)" />
        <circle cx="0" cy="0" r="6" fill={stroke} fillOpacity="0.18" />
      </g>

      {/* Open wildflower blossom #2 */}
      <g transform="translate(124 348) rotate(24)" stroke={stroke} strokeWidth="1.05">
        <ellipse cx="0" cy="-19" rx="7.5" ry="15" />
        <ellipse cx="18" cy="-6" rx="7.5" ry="15" transform="rotate(72 18 -6)" />
        <ellipse cx="11" cy="15" rx="7.5" ry="15" transform="rotate(144 11 15)" />
        <ellipse cx="-11" cy="15" rx="7.5" ry="15" transform="rotate(216 -11 15)" />
        <ellipse cx="-18" cy="-6" rx="7.5" ry="15" transform="rotate(288 -18 -6)" />
        <circle cx="0" cy="0" r="5" fill={stroke} fillOpacity="0.18" />
      </g>

      {/* Delicate bud on lower branch */}
      <g transform="translate(248 358) rotate(12)" stroke={stroke} strokeWidth="1">
        <path d="M0 0 C -9 -14, -6 -26, 0 -32 C 6 -26, 9 -14, 0 0 Z" />
        <path d="M0 -4 C -14 -8, -18 -18, -14 -24" />
        <path d="M0 -4 C 14 -8, 18 -18, 14 -24" />
      </g>

      {/* Pressed eucalyptus / olive leaves along stem */}
      <g stroke={stroke} strokeWidth="0.95">
        <path d="M332 125 C 310 112, 295 124, 286 142 C 308 144, 322 138, 332 125 Z" />
        <path d="M312 162 C 338 158, 355 170, 360 190 C 336 188, 322 178, 312 162 Z" />
        <path d="M242 250 C 218 238, 200 248, 192 268 C 214 270, 232 264, 242 250 Z" />
        <path d="M210 286 C 230 296, 238 314, 230 332 C 214 320, 208 304, 210 286 Z" />
        <path d="M286 92 C 276 72, 260 66, 244 70 C 254 86, 268 94, 286 92 Z" />
      </g>

      {/* Tiny drifting petals / seeds */}
      <circle cx="152" cy="212" r="2.2" fill={stroke} fillOpacity="0.35" />
      <circle cx="315" cy="252" r="1.8" fill={stroke} fillOpacity="0.3" />
      <circle cx="196" cy="86" r="2" fill={stroke} fillOpacity="0.3" />
    </svg>
  );
}

const RIM_FILL = {
  linen: "#f6efe3",
  sand: "#ebe0cf",
  earth: "#2c211d"
} as const;

/** A single pressed wildflower, drawn so it is never stretched. */
export function RimFlower({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={`h-8 w-8 ${className}`} aria-hidden="true">
      <g fill="#dfc7ba" stroke="#a6533b" strokeWidth="0.7">
        <ellipse cx="18" cy="8" rx="3.2" ry="6.2" />
        <ellipse cx="18" cy="8" rx="3.2" ry="6.2" transform="rotate(72 18 18)" />
        <ellipse cx="18" cy="8" rx="3.2" ry="6.2" transform="rotate(144 18 18)" />
        <ellipse cx="18" cy="8" rx="3.2" ry="6.2" transform="rotate(216 18 18)" />
        <ellipse cx="18" cy="8" rx="3.2" ry="6.2" transform="rotate(288 18 18)" />
      </g>
      <circle cx="18" cy="18" r="2.4" fill="#5b6b54" />
    </svg>
  );
}

/**
 * Hand-thrown clay rim. A smooth molded lip, with flowers resting on it,
 * between one surface and the next.
 */
export function BotanicalDivider({
  from = "linen",
  className = ""
}: {
  from?: keyof typeof RIM_FILL;
  className?: string;
}) {
  const fill = RIM_FILL[from];
  return (
    <div aria-hidden="true" className={`relative z-20 -mt-px -mb-10 h-14 pointer-events-none ${className}`}>
      <svg viewBox="0 0 1440 56" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path
          d="M0 0 H1440 V18 C1280 18 1180 40 980 36 C760 32 680 8 460 10 C260 12 160 34 0 30 Z"
          fill={fill}
        />
      </svg>
      <RimFlower className="absolute left-[16%] top-0" />
      <RimFlower className="absolute left-[47%] top-3 scale-75 opacity-80" />
      <RimFlower className="absolute left-[74%] top-0" />
    </div>
  );
}

/** Molded clay lip where the page meets the darker footer. */
export function FooterTear() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute -top-10 left-0 h-12 w-full">
      <svg viewBox="0 0 1440 48" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path
          d="M0 28 C 180 28 260 6 460 8 C 680 10 760 36 980 32 C 1180 28 1280 8 1440 14 V 48 H 0 Z"
          fill="#2c211d"
        />
      </svg>
      <RimFlower className="absolute left-[22%] -top-1" />
      <RimFlower className="absolute left-[68%] top-1 scale-75" />
    </div>
  );
}
