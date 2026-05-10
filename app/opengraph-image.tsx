import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "edwin@fullstack — ~/portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0d1117",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "60px 80px",
          fontFamily: "ui-monospace, monospace",
        }}
      >
        {/* Terminal prompt line */}
        <div
          style={{
            display: "flex",
            fontSize: 20,
            marginBottom: 40,
            color: "#8b949e",
          }}
        >
          <span style={{ color: "#58a6ff" }}>edwin@fullstack</span>
          <span style={{ color: "#8b949e" }}>:</span>
          <span style={{ color: "#3fb950" }}>~</span>
          <span style={{ color: "#e6edf3" }}>$ cat about.txt</span>
        </div>

        {/* Name */}
        <div
          style={{
            display: "flex",
            color: "#58a6ff",
            fontSize: 72,
            fontWeight: 700,
            letterSpacing: "-1px",
            marginBottom: 24,
          }}
        >
          EDWIN ANAJEMBA
        </div>

        {/* Tagline */}
        <div
          style={{
            display: "flex",
            color: "#e6edf3",
            fontSize: 24,
            marginBottom: 16,
          }}
        >
          Full Stack Engineer · TypeScript · Python · NestJS · Django · React
        </div>

        {/* Location + company */}
        <div
          style={{
            display: "flex",
            color: "#3fb950",
            fontSize: 20,
          }}
        >
          Lagos, Nigeria · Founder @ Buzbit Technology Solutions
        </div>

        {/* Bottom blinking cursor decoration */}
        <div
          style={{
            position: "absolute",
            bottom: 60,
            right: 80,
            display: "flex",
            alignItems: "center",
            gap: 8,
            color: "#484f58",
            fontSize: 16,
          }}
        >
          <span>edwin.dev</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
