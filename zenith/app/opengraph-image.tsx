import { ImageResponse } from "next/og";

export const alt = "Zenith Safety Solutions: safety officer training in Trichy and online";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0b4ea2", color: "#fff", padding: 72 }}>
        <div style={{ display: "flex", fontSize: 34 }}>Zenith Safety Solutions, Trichy</div>
        <div style={{ display: "flex", fontSize: 104, lineHeight: 1.05, letterSpacing: -3, maxWidth: 900 }}>Everyone goes home safe.</div>
        <div style={{ display: "flex", alignSelf: "flex-start", background: "#e3f12b", color: "#10203a", fontSize: 34, padding: "18px 28px", borderRadius: 12 }}>
          IOSH, OSHA, ISO and diploma courses
        </div>
      </div>
    ),
    size
  );
}
