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
          background: "#0a0e1a",
          borderRadius: 36,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          border: "6px solid #d97757",
        }}
      >
        <div
          style={{
            color: "#f5ebdc",
            fontSize: 82,
            fontWeight: 700,
            letterSpacing: "-0.05em",
            lineHeight: 1,
          }}
        >
          IB
        </div>
        <div
          style={{
            width: 78,
            height: 6,
            background: "#d97757",
            marginTop: 12,
            borderRadius: 3,
          }}
        />
      </div>
    ),
    { ...size }
  );
}
