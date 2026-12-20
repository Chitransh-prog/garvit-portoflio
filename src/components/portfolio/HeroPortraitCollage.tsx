import React from "react";

export function HeroPortraitCollage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div
      className={`relative select-none ${className}`}
      aria-label={`Editorial portrait of ${alt}`}
    >
      {/* Back Layer: Cobalt blue organic tilted blob + starburst */}
      <svg
        viewBox="0 0 360 340"
        fill="none"
        aria-hidden="true"
        className="w-full h-auto block overflow-visible"
      >
        {/* Rich editorial cobalt blob */}
        <path
          d="M18 296C6 226 32 140 94 94C158 46 250 38 308 86C358 128 362 216 326 286C306 324 256 336 184 334C96 332 28 332 18 296Z"
          fill="#0B3AD6"
        />

        {/* Subtle coral offset accent behind lower-left edge */}
        <circle cx="44" cy="248" r="10" fill="#F04422" />

        {/* Sharp cream 16-ray starburst in upper right of the blue blob */}
        <g
          transform="translate(278 134)"
          data-gsap="spin-slow"
          style={{ transformOrigin: "0px 0px" }}
        >
          {Array.from({ length: 16 }).map((_, i) => {
            const angle = (i * 360) / 16;
            const inner = 7;
            const outer = i % 2 === 0 ? 34 : 26;
            return (
              <line
                key={angle}
                x1="0"
                y1={-inner}
                x2="0"
                y2={-outer}
                stroke="#FAF7F2"
                strokeWidth="3.2"
                strokeLinecap="round"
                transform={`rotate(${angle})`}
              />
            );
          })}
        </g>
      </svg>

      {/* Middle Layer: Real transparent portrait cutout breaking out above the cobalt blob */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-[2%] h-[116%] flex items-end justify-center overflow-hidden"
        style={{
          borderBottomLeftRadius: "42% 20%",
          borderBottomRightRadius: "42% 20%",
        }}
      >
        <img
          src={src}
          alt={alt}
          fetchPriority="high"
          decoding="async"
          className="w-[82%] h-auto max-h-full object-contain object-bottom -translate-x-3"
          style={{
            filter:
              "contrast(1.07) saturate(1.08) brightness(1.01) drop-shadow(0 16px 26px rgba(11, 24, 72, 0.34))",
          }}
        />
      </div>

      {/* Front Layer: Playful thin cream looping scribble across lower-right shoulder */}
      <svg
        viewBox="0 0 360 340"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
      >
        <path
          data-gsap="line-draw"
          d="M206 322C242 292 276 266 292 240C302 224 292 212 278 218C262 226 260 252 280 264C304 278 336 268 358 248"
          stroke="#FAF7F2"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.96"
        />
        {/* Tiny black accent dot cluster at top-left outside blob */}
        <g fill="currentColor" className="text-[#111111] dark:text-[#f5f3ee]">
          <circle cx="52" cy="72" r="2.2" />
          <circle cx="66" cy="60" r="2.8" />
          <circle cx="42" cy="88" r="1.9" />
          <circle cx="78" cy="72" r="2" />
        </g>
      </svg>
    </div>
  );
}
