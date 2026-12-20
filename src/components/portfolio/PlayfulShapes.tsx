import React from "react";

export function VermilionArc({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 220"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Dot cluster */}
      <g fill="currentColor" className="text-[#111111] dark:text-[#f5f3ee]">
        <circle cx="88" cy="22" r="2.6" />
        <circle cx="102" cy="18" r="2.2" />
        <circle cx="116" cy="24" r="2.8" />
        <circle cx="94" cy="36" r="2.1" />
        <circle cx="108" cy="33" r="3" />
        <circle cx="124" cy="38" r="2.3" />
        <circle cx="84" cy="49" r="2.5" />
        <circle cx="100" cy="48" r="2.2" />
        <circle cx="114" cy="52" r="2.7" />
        <circle cx="129" cy="54" r="1.9" />
        <circle cx="91" cy="64" r="2.3" />
        <circle cx="106" cy="66" r="2.1" />
        <circle cx="122" cy="68" r="2.5" />
      </g>
      {/* Coral ribbed arc */}
      <path
        d="M12 68C64 62 96 106 86 164C81 190 66 206 44 210C30 212 20 198 26 184C36 160 44 134 38 112C32 94 18 86 4 86L12 68Z"
        fill="#F04422"
      />
      <path
        d="M16 96C34 94 52 100 66 112M36 122C54 120 70 126 82 138M38 148C56 146 72 152 81 164M32 174C48 174 62 180 72 190"
        stroke="#111111"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.72"
      />
    </svg>
  );
}

export function CobaltGlobe({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="118" cy="110" r="96" fill="#3B82F6" />
      <ellipse
        cx="118"
        cy="110"
        rx="92"
        ry="42"
        transform="rotate(-24 118 110)"
        stroke="#111111"
        strokeWidth="2.4"
      />
      <ellipse
        cx="118"
        cy="110"
        rx="90"
        ry="58"
        transform="rotate(28 118 110)"
        stroke="#111111"
        strokeWidth="2.2"
      />
      <ellipse
        cx="118"
        cy="110"
        rx="44"
        ry="93"
        transform="rotate(14 118 110)"
        stroke="#111111"
        strokeWidth="2.2"
      />
      <path
        d="M42 152C76 110 132 76 204 82M36 86C92 124 150 148 198 144"
        stroke="#111111"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MintSplash({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 34C32 18 52 24 54 44C56 58 48 68 62 66C84 62 104 76 96 98C88 116 66 114 66 128C66 146 86 156 76 168C62 180 34 166 14 148C-2 134 -2 46 12 34Z"
        fill="#2ED5B4"
      />
      <path
        d="M44 102C68 78 106 58 134 52C146 50 152 62 142 74C122 98 88 118 56 122C42 124 36 112 44 102Z"
        fill="#F04422"
      />
      <path
        d="M62 106L72 118M80 94L92 108M98 82L110 96M116 68L128 82"
        stroke="#111111"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PinkOval({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 210 210"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <ellipse
        cx="132"
        cy="108"
        rx="74"
        ry="88"
        transform="rotate(-12 132 108)"
        fill="#FF8CE0"
      />
      <g fill="#FACC15">
        <ellipse cx="104" cy="64" rx="7" ry="12" transform="rotate(-18 104 64)" />
        <ellipse cx="146" cy="52" rx="6" ry="10" transform="rotate(14 146 52)" />
        <ellipse cx="122" cy="108" rx="8" ry="13" transform="rotate(-10 122 108)" />
        <ellipse cx="164" cy="102" rx="6" ry="12" transform="rotate(10 164 102)" />
        <ellipse cx="110" cy="152" rx="7" ry="11" transform="rotate(16 110 152)" />
        <ellipse cx="152" cy="154" rx="8" ry="12" transform="rotate(-16 152 154)" />
      </g>
      <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" className="text-[#111111] dark:text-[#f5f3ee]">
        <line x1="18" y1="68" x2="78" y2="28" />
        <line x1="28" y1="84" x2="94" y2="38" />
        <line x1="40" y1="98" x2="108" y2="50" />
        <line x1="62" y1="106" x2="116" y2="68" />
      </g>
    </svg>
  );
}

export function SunMintHalf({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 210 210"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g fill="currentColor" className="text-[#111111] dark:text-[#f5f3ee]">
        <circle cx="118" cy="36" r="2.6" />
        <circle cx="134" cy="28" r="2.1" />
        <circle cx="148" cy="38" r="2.8" />
        <circle cx="126" cy="52" r="2.2" />
        <circle cx="142" cy="50" r="2.9" />
        <circle cx="158" cy="56" r="2.3" />
        <circle cx="118" cy="68" r="2.5" />
        <circle cx="136" cy="66" r="2.1" />
        <circle cx="152" cy="72" r="2.6" />
        <circle cx="166" cy="70" r="1.9" />
        <circle cx="128" cy="84" r="2.3" />
        <circle cx="146" cy="86" r="2.1" />
      </g>
      <path d="M18 46C72 34 118 68 124 126L18 148Z" fill="#FACC15" />
      <path d="M18 148L124 126C128 168 96 202 54 202C36 202 24 194 18 186Z" fill="#2ED5B4" />
      <path
        d="M36 144L46 198M58 140L68 196M80 135L90 186M102 130L110 170"
        stroke="#111111"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CoralRibbon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 210 180"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M18 32C46 14 102 36 156 82C194 114 208 146 204 166C184 176 142 162 96 132C42 98 0 56 18 32Z"
        fill="#F04422"
      />
      <path
        d="M42 52C68 48 92 60 80 76C68 92 108 98 122 108C136 118 118 142 154 140C172 138 180 148 182 158"
        stroke="#111111"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LatestSticker({
  label = "Latest projects",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div className={`relative w-24 h-24 grid place-items-center select-none ${className}`}>
      <svg viewBox="0 0 120 120" className="absolute inset-0 w-full h-full drop-shadow-md" aria-hidden="true">
        <path
          d="M60 6C69 6 73 16 82 18C91 20 100 14 106 22C112 30 105 40 109 49C113 58 118 65 113 74C108 83 98 83 93 91C88 99 88 109 78 112C68 115 62 106 53 107C44 108 38 116 29 111C20 106 22 96 16 88C10 80 2 75 5 64C8 53 18 50 19 40C20 30 14 21 22 15C30 9 39 17 48 13C53 11 55 6 60 6Z"
          fill="#FF8CE0"
        />
      </svg>
      <span className="relative z-10 text-[11px] leading-[1.1] font-extrabold text-[#111111] text-center -rotate-6 px-3">
        {label}
      </span>
    </div>
  );
}

export function BlobBadge({
  variant,
  children,
}: {
  variant: 0 | 1 | 2 | 3;
  children: React.ReactNode;
}) {
  const fills = ["#2ED5B4", "#FF8CE0", "#3B82F6", "#FACC15"];
  const accents = ["#111111", "#FACC15", "#FF8CE0", "#F04422"];
  const fill = fills[variant % 4];
  const accent = accents[variant % 4];

  return (
    <div className="relative w-20 h-20 mx-auto grid place-items-center">
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" aria-hidden="true">
        {variant === 0 && (
          <>
            <path d="M52 10C76 8 92 28 88 54C84 78 64 94 40 90C18 86 8 66 12 42C16 20 30 12 52 10Z" fill={fill} />
            <circle cx="80" cy="22" r="5" fill="#F04422" />
          </>
        )}
        {variant === 1 && (
          <>
            <circle cx="50" cy="50" r="40" fill={fill} />
            <rect x="44" y="12" width="40" height="32" rx="8" fill={accent} transform="rotate(14 64 28)" />
          </>
        )}
        {variant === 2 && (
          <>
            <path d="M22 24C44 8 82 14 88 46C94 76 66 94 36 88C12 82 4 38 22 24Z" fill={fill} />
            <path d="M18 68C32 82 54 88 74 78" stroke="#111111" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          </>
        )}
        {variant === 3 && (
          <>
            <rect x="14" y="14" width="72" height="72" rx="28" fill={fill} transform="rotate(-10 50 50)" />
            <circle cx="76" cy="76" r="10" fill={accent} />
          </>
        )}
      </svg>
      <div className="relative z-10 text-[#111111] flex items-center justify-center">
        {children}
      </div>
    </div>
  );
}
