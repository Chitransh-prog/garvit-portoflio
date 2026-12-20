import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Garvit Gupta — UI/UX and Product Designer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#FAF7F2",
          backgroundImage:
            "linear-gradient(to right, rgba(17,17,17,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,17,17,0.05) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          color: "#111111",
          position: "relative",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Top pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "12px 24px",
              borderRadius: "999px",
              background: "#111111",
              color: "#FAF7F2",
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "999px",
                background: "#F04422",
              }}
            />
            Garvit Gupta · Portfolio
          </div>

          <div
            style={{
              width: 112,
              height: 112,
              borderRadius: "999px",
              background: "#0B3AD6",
              border: "6px solid #111111",
            }}
          />
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 82,
              fontWeight: 800,
              lineHeight: 1.0,
              letterSpacing: "-0.04em",
              maxWidth: "920px",
            }}
          >
            Digital design with a twist.
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#57534E",
              maxWidth: "820px",
              lineHeight: 1.35,
            }}
          >
            UI/UX, Product, Web, App, Branding &amp; Packaging Design · New Delhi, India
          </div>
        </div>

        {/* Bottom strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "20px 32px",
            borderRadius: "999px",
            background: "#111111",
            color: "#FFFFFF",
            fontSize: 22,
            fontWeight: 600,
          }}
        >
          <span>UI Design</span>
          <span style={{ color: "#FACC15" }}>●</span>
          <span>UX Design</span>
          <span style={{ color: "#FACC15" }}>●</span>
          <span>Product Design</span>
          <span style={{ color: "#FACC15" }}>●</span>
          <span>Branding</span>
          <span style={{ color: "#FACC15" }}>●</span>
          <span>Packaging</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
