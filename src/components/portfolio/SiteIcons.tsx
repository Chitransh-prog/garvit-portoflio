import React from "react";

const ICON_PATHS: Record<string, string> = {
  tel: "M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2z",
  mail: "M3 7l9 7 9-7M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z",
  wa: "M3 21l1.6-5A9 9 0 1 1 8 19.4zM9 8c0 4 3 7 7 7l1-2-3-1-1 1-2-2 1-1-1-3z",
  be: "M3 6h5a3 3 0 0 1 0 6H3zm0 6h6a3 3 0 0 1 0 6H3zM14 7h6M13 14h8a4 4 0 1 0-1 3",
  ig: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM17 7h.01",
};

export function SiteIcon({ name }: { name: "tel" | "mail" | "wa" | "be" | "ig" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}
