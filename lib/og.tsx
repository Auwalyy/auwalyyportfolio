import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const ogSize = { width: 1200, height: 630 };

type OgInput = { eyebrow: string; title: string; subtitle: string; tags?: string[] };

/** Shared Open Graph card used by the home page and each case study. */
export function renderOg({ eyebrow, title, subtitle, tags = [] }: OgInput) {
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
          background: "#080b12",
          backgroundImage:
            "radial-gradient(circle at 80% 0%, rgba(98,117,255,0.28), transparent 55%), linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 56px 56px, 56px 56px",
          color: "#e8ebf2",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 10,
              background: "#e8ebf2",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#080b12",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            A
          </div>
          <div style={{ fontSize: 28, fontWeight: 600, display: "flex" }}>
            Auwalu<span style={{ color: "#6d768c" }}>.dev</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 22, color: "#8b9dff", letterSpacing: 2, textTransform: "uppercase" }}>{eyebrow}</div>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.05, marginTop: 18, letterSpacing: -2, maxWidth: 1000 }}>
            {title}
          </div>
          <div style={{ fontSize: 28, color: "#9aa3b8", marginTop: 22, maxWidth: 950, lineHeight: 1.35 }}>{subtitle}</div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", gap: 10 }}>
            {tags.slice(0, 5).map((t) => (
              <div
                key={t}
                style={{
                  fontSize: 20,
                  color: "#9aa3b8",
                  border: "1px solid rgba(255,255,255,0.14)",
                  borderRadius: 6,
                  padding: "6px 12px",
                }}
              >
                {t}
              </div>
            ))}
          </div>
          <div style={{ fontSize: 22, color: "#6d768c" }}>{site.location}</div>
        </div>
      </div>
    ),
    ogSize,
  );
}
