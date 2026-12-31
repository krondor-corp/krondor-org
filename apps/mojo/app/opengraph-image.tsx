import { site } from "@/lib/site";
import { ImageResponse } from "next/og";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Paper, ink and the brand square, in mojo's light theme.
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "hsl(34 80% 93%)",
        color: "hsl(21 22% 14%)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", fontSize: 40 }}>
        <div
          style={{
            width: 28,
            height: 28,
            marginRight: 20,
            background: "hsl(16 71% 59%)",
          }}
        />
        {site.name}
      </div>
      <div style={{ fontSize: 76, fontWeight: 600, lineHeight: 1.1 }}>
        {`${site.tagline}.`}
      </div>
      <div style={{ fontSize: 28, color: "hsl(20 7% 40%)" }}>
        {site.url.replace(/^https?:\/\//, "")}
      </div>
    </div>,
    size,
  );
}
