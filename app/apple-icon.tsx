import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0b1020",
        }}
      >
        <svg width="120" height="120" viewBox="0 0 32 32">
          <path d="M9 22.5 15.2 9.5h1.6L23 22.5" fill="none" stroke="#e8ebf2" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M12 17.5h8" stroke="#8b9dff" strokeWidth="2.4" />
        </svg>
      </div>
    ),
    size,
  );
}
