import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0a0e1a",
          borderRadius: 6,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          border: "1.5px solid #d97757",
        }}
      >
        <div
          style={{
            color: "#f5ebdc",
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 1,
          }}
        >
          IB
        </div>
        <div
          style={{
            width: 16,
            height: 2,
            background: "#d97757",
            marginTop: 2,
          }}
        />
      </div>
    ),
    { ...size }
  );
}
