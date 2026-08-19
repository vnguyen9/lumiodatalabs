import { ImageResponse } from "next/og";
import { EMAIL, HERO_ACCENT, HERO_LEAD, ORG } from "@/lib/site";

export const alt = ORG;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The share card mirrors the hero: one warm light in a dark room. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#08090d",
          backgroundImage:
            "radial-gradient(48% 62% at 30% 52%, rgba(243,180,92,0.17) 0%, rgba(122,74,28,0.05) 45%, rgba(8,9,13,0) 72%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 21,
            letterSpacing: 5,
            textTransform: "uppercase",
            color: "#c9bfaf",
          }}
        >
          <div
            style={{
              width: 11,
              height: 11,
              borderRadius: 99,
              background: "#f3b45c",
            }}
          />
          {ORG}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: 940,
            fontSize: 58,
            lineHeight: 1.12,
            letterSpacing: -1.6,
            color: "#f5f1ea",
          }}
        >
          <div>{HERO_LEAD}</div>
          <div style={{ color: "#f3b45c" }}>{HERO_ACCENT}</div>
        </div>

        <div style={{ display: "flex", fontSize: 25, color: "#8c8578" }}>
          {EMAIL}
        </div>
      </div>
    ),
    size,
  );
}
