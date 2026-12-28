import { ImageResponse } from "next/og";
import { company } from "@/config/company";

export const dynamic = "force-static";

export const alt = `${company.name}: ${company.tagline}`;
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
          justifyContent: "center",
          padding: 88,
          background: "linear-gradient(135deg, #0b1222 0%, #16244a 60%, #2f4fe0 100%)",
          color: "white",
        }}
      >
        <div style={{ display: "flex", width: 96, height: 10, borderRadius: 5, background: "#6ee7c8" }} />
        <div style={{ display: "flex", fontSize: 112, fontWeight: 700, marginTop: 36 }}>
          {company.name}
        </div>
        <div style={{ display: "flex", fontSize: 42, marginTop: 16, color: "#d5ddf5" }}>
          {company.tagline}
        </div>
      </div>
    ),
    size,
  );
}
