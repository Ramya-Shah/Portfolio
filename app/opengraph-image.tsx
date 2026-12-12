import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt ="Ramya Shah — Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const paper = "#f7f8f6";
const ink = "#1b2430";
const inkSoft = "#4a5566";
const signal = "#c43f1a";
const steel = "#dfe5ea";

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
          background: paper,
          padding: "72px 80px",
          borderTop: `14px solid ${signal}`,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 34, color: inkSoft, letterSpacing: 6, textTransform: "uppercase" }}>
            Software Engineer, Bangalore
          </div>
          <div style={{ fontSize: 132, fontWeight: 800, color: ink, lineHeight: 1, marginTop: 28 }}>
            Ramya Shah
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 40, color: ink, marginTop: 36, lineHeight: 1.3 }}>
            <span>Backend, full-stack, distributed systems,</span>
            <span>and AI-enabled infrastructure.</span>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: `2px solid ${steel}`,
            paddingTop: 28,
            fontSize: 30,
            color: inkSoft,
          }}
        >
          <span style={{ color: signal, fontWeight: 700 }}>ramya.is-a.dev</span>
          <span>Projects · Experience · Contact</span>
        </div>
      </div>
    ),
    size
  );
}
