import { ImageResponse } from "next/og";

export const alt = "bugen — We don't fix bugs. We create them.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "radial-gradient(ellipse at 85% 30%, #2c3a18 0%, #090a09 60%)", color: "white", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", fontSize: 44, fontWeight: 700, letterSpacing: -2 }}>
          <span style={{ color: "#d9fa57" }}>bug</span><span>en</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, fontWeight: 800, letterSpacing: -5, lineHeight: 1.02 }}>
          <span>We don't fix bugs.</span>
          <span style={{ color: "#d9fa57" }}>We create them.</span>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#a6aa9f", letterSpacing: 4 }}>AI ANIMATION STUDIO · BUGVERSE</div>
      </div>
    ),
    size,
  );
}
