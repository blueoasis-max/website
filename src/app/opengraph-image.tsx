import { ImageResponse } from "next/og";
import { FULL_LOGO } from "@/components/brand/logo-paths";
import { COMPANY } from "@/content/company";

export const alt = "Blue Oasis — Growth & Automations";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social sharing image (Blue_Oasis_Colours.md): the Oasis Blue logo on Warm Sand, the tagline in Deep Navy. */
export default function OpengraphImage() {
  const [, , vbW, vbH] = FULL_LOGO.vb.split(" ").map(Number);
  const logoWidth = 760;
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
          background: "#F3E6D3",
          color: "#0B1F3F",
          gap: 48,
        }}
      >
        <svg width={logoWidth} height={(logoWidth * vbH) / vbW} viewBox={FULL_LOGO.vb} fill="#004AAD">
          {FULL_LOGO.d.map((d) => (
            <path key={d.slice(0, 24)} d={d} />
          ))}
        </svg>
        <div style={{ fontSize: 34, letterSpacing: 1, color: "#0B1F3F", textAlign: "center", maxWidth: 1000 }}>
          {COMPANY.tagline}
        </div>
      </div>
    ),
    size,
  );
}
