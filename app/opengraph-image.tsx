import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#F5F0E6",
          color: "#594735",
          border: "18px solid #D8C7AD",
        }}
      >
        <div
          style={{
            fontSize: 112,
            letterSpacing: "0.22em",
            fontWeight: 700,
            fontFamily: "Georgia, serif",
          }}
        >
          {siteConfig.name}
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 44,
            fontStyle: "italic",
            fontFamily: "Georgia, serif",
            color: "#4C5840",
          }}
        >
          {siteConfig.tagline}
        </div>
        <div style={{ marginTop: 48, fontSize: 26, letterSpacing: "0.18em", color: "#665E51" }}>
          POOJA KITS · DAILY ESSENTIALS · SPIRITUAL GIFTING
        </div>
      </div>
    ),
    size,
  );
}
