import React from "react";

export function BotanicalCornerBranch({
  className = "",
  color = "#86B970",
  accent = "#E86A2C",
  vein = "#143321",
}: {
  className?: string;
  color?: string;
  accent?: string;
  vein?: string;
}) {
  return (
    <svg
      viewBox="0 0 260 220"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Main graceful arching stem */}
      <path
        data-gsap="line-draw"
        d="M8 212C34 156 84 102 152 62C188 41 224 26 254 18"
        stroke="#EAD9B7"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.72"
      />

      {/* Leaves alternating along stem */}
      <g opacity="0.92">
        {/* Leaf 1 (bottom-left) */}
        <path
          d="M52 154C26 142 12 118 14 96C36 98 58 118 58 146Z"
          fill={color}
          opacity="0.78"
        />
        <path d="M54 150C40 132 28 116 18 102" stroke={vein} strokeWidth="1.2" strokeLinecap="round" opacity="0.45" />

        {/* Leaf 2 (lower right) */}
        <path
          d="M68 142C94 156 122 154 142 140C128 122 98 120 72 136Z"
          fill={color}
          opacity="0.6"
        />

        {/* Leaf 3 (mid-left) */}
        <path
          d="M104 102C78 86 64 60 72 34C96 42 114 68 108 98Z"
          fill="#9FD184"
          opacity="0.7"
        />
        <path d="M106 98C94 78 84 58 76 40" stroke={vein} strokeWidth="1.2" strokeLinecap="round" opacity="0.4" />

        {/* Leaf 4 (mid-right, warm saffron accent) */}
        <path
          d="M124 88C152 96 182 88 202 68C184 52 154 54 128 80Z"
          fill={accent}
          opacity="0.82"
        />
        <path d="M128 84C152 78 176 74 196 68" stroke="#FAF7F2" strokeWidth="1.1" strokeLinecap="round" opacity="0.45" />

        {/* Leaf 5 (upper-left) */}
        <path
          d="M168 54C148 36 142 16 150 2C168 12 178 30 172 52Z"
          fill="#EAD9B7"
          opacity="0.58"
        />

        {/* Leaf 6 (tip leaf) */}
        <path
          d="M208 34C224 18 242 10 258 10C254 26 238 40 212 40Z"
          fill={color}
          opacity="0.85"
        />

        {/* Tiny floating herbal buds */}
        <circle cx="90" cy="116" r="3.5" fill={accent} opacity="0.8" />
        <circle cx="144" cy="40" r="3" fill="#EAD9B7" opacity="0.75" />
        <circle cx="218" cy="56" r="2.8" fill={accent} opacity="0.65" />
      </g>
    </svg>
  );
}

export function LotusPetalCluster({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 140"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Back cream lotus petals */}
      <path
        d="M110 128C72 114 34 84 18 46C56 46 92 72 110 128Z"
        fill="#EAD9B7"
        opacity="0.16"
      />
      <path
        d="M110 128C148 114 186 84 202 46C164 46 128 72 110 128Z"
        fill="#EAD9B7"
        opacity="0.16"
      />
      {/* Mid sage petals */}
      <path
        d="M110 128C78 102 62 58 68 20C96 42 110 82 110 128Z"
        fill="#86B970"
        opacity="0.28"
      />
      <path
        d="M110 128C142 102 158 58 152 20C124 42 110 82 110 128Z"
        fill="#86B970"
        opacity="0.28"
      />
      {/* Center saffron outline petal */}
      <path
        d="M110 128C90 92 88 46 110 8C132 46 130 92 110 128Z"
        fill="#E86A2C"
        opacity="0.26"
        stroke="#EAD9B7"
        strokeWidth="1.2"
        strokeOpacity="0.45"
      />
      {/* Base delicate stem dots */}
      <circle cx="110" cy="132" r="3" fill="#FFAD75" opacity="0.7" />
    </svg>
  );
}

export function FloatingLeaf({
  className = "",
  fill = "#86B970",
  vein = "#FAF7F2",
}: {
  className?: string;
  fill?: string;
  vein?: string;
}) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <path
        d="M10 54C10 24 30 8 54 10C56 34 40 54 10 54Z"
        fill={fill}
      />
      <path
        d="M12 52C26 38 40 24 52 12"
        stroke={vein}
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.45"
      />
      <path
        d="M24 40L20 26M34 30L46 32"
        stroke={vein}
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.35"
      />
    </svg>
  );
}

export function AyurvedaCrestRing({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 360" fill="none" aria-hidden="true" className={className}>
      <circle
        cx="180"
        cy="180"
        r="168"
        stroke="#EAD9B7"
        strokeWidth="1.2"
        strokeDasharray="6 10"
        opacity="0.32"
      />
      <circle
        cx="180"
        cy="180"
        r="146"
        stroke="#86B970"
        strokeWidth="1"
        opacity="0.24"
      />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = i * 30;
        return (
          <circle
            key={angle}
            cx="180"
            cy="12"
            r="2.8"
            fill={i % 2 === 0 ? "#FFAD75" : "#EAD9B7"}
            opacity="0.48"
            transform={`rotate(${angle} 180 180)`}
          />
        );
      })}
    </svg>
  );
}

export function HerbalOutlineSprig({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 160" fill="none" aria-hidden="true" className={className}>
      <path
        data-gsap="line-draw"
        d="M20 150C46 102 88 54 156 14"
        stroke="#EAD9B7"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.35"
      />
      <path
        data-gsap="line-draw"
        d="M52 104C28 96 18 76 22 58C42 62 56 80 52 104Z"
        stroke="#86B970"
        strokeWidth="1.4"
        opacity="0.45"
      />
      <path
        data-gsap="line-draw"
        d="M84 72C112 76 132 68 144 50C122 40 98 48 84 72Z"
        stroke="#FFAD75"
        strokeWidth="1.4"
        opacity="0.45"
      />
      <path
        data-gsap="line-draw"
        d="M114 44C98 28 98 12 106 2C122 10 124 28 114 44Z"
        stroke="#EAD9B7"
        strokeWidth="1.4"
        opacity="0.42"
      />
    </svg>
  );
}

/**
 * Reusable layered botanical backdrop of petals, leaves,
 * arching branches, and rotating Ayurveda crest ring.
 */
export function BotanicalBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0">
      {/* Soft warm radial glow */}
      <div className="absolute -right-12 top-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full bg-[#86B970]/12 blur-3xl" />
      <div className="absolute -left-16 -bottom-20 w-80 h-80 rounded-full bg-[#E86A2C]/14 blur-3xl" />

      {/* Top-right arching botanical branch */}
      <div
        className="absolute -right-6 -top-8 w-52 sm:w-64 lg:w-72 -scale-x-100 -rotate-6 opacity-80"
        data-gsap="float"
        data-float-y="7"
        data-float-rot="2"
      >
        <BotanicalCornerBranch />
      </div>

      {/* Bottom-left delicate line-art herbal sprig */}
      <div
        className="absolute -left-4 -bottom-4 w-40 sm:w-48 opacity-85"
        data-gsap="float"
        data-float-y="6"
        data-float-rot="2.5"
      >
        <HerbalOutlineSprig />
      </div>

      {/* Rotating Ayurveda crest halo centered behind the fanned packaging */}
      <div
        className="hidden sm:block absolute right-6 lg:right-14 top-1/2 -translate-y-1/2 w-[310px] lg:w-[390px] opacity-80"
        data-gsap="spin-slow"
      >
        <AyurvedaCrestRing className="w-full h-auto" />
      </div>

      {/* Layered lotus petal cluster peeking beneath the cards */}
      <div
        className="hidden sm:block absolute right-[12%] -bottom-6 w-52 lg:w-64 opacity-85"
        data-gsap="float"
        data-float-y="5"
        data-float-rot="1.5"
      >
        <LotusPetalCluster className="w-full h-auto" />
      </div>

      {/* Individual drifting petals & leaves */}
      <div
        className="absolute left-[46%] top-6 w-9 sm:w-11 rotate-12 opacity-75"
        data-gsap="float"
        data-float-y="11"
        data-float-rot="9"
      >
        <FloatingLeaf fill="#86B970" />
      </div>
      <div
        className="absolute left-[38%] bottom-8 w-7 sm:w-9 -rotate-[32deg] opacity-70"
        data-gsap="float"
        data-float-y="9"
        data-float-rot="12"
      >
        <FloatingLeaf fill="#E86A2C" />
      </div>
      <div
        className="hidden md:block absolute right-10 bottom-10 w-8 rotate-[62deg] opacity-65"
        data-gsap="float"
        data-float-y="10"
        data-float-rot="8"
      >
        <FloatingLeaf fill="#EAD9B7" vein="#143321" />
      </div>
    </div>
  );
}
