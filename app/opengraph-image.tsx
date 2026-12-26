import { ImageResponse } from "next/og";

export const alt =
  "Iron Bridge Solutions — Proactive Tax Strategy & Forward Projections for Business Owners";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(135deg, #0a0e1a 0%, #11151f 58%, #1f1714 100%)",
          color: "#f5ebdc",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 76px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          position: "relative",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(245, 235, 220, 0.16)",
            paddingBottom: 24,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 99,
                background: "#d97757",
              }}
            />
            <div
              style={{
                fontSize: 24,
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#f5ebdc",
              }}
            >
              Iron Bridge Solutions
            </div>
          </div>
          <div
            style={{
              fontSize: 18,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#d97757",
            }}
          >
            Ogden, Utah · Nationwide
          </div>
        </div>

        {/* Center headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 22,
            maxWidth: 960,
          }}
        >
          <div
            style={{
              fontSize: 18,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "rgba(245, 235, 220, 0.65)",
            }}
          >
            Know sooner · Pay less · Keep more
          </div>
          <div
            style={{
              fontSize: 64,
              fontWeight: 600,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              color: "#f5ebdc",
            }}
          >
            Proactive Tax Strategy &amp; Forward Projections for Business Owners.
          </div>
          <div
            style={{
              fontSize: 24,
              lineHeight: 1.45,
              color: "rgba(245, 235, 220, 0.72)",
            }}
          >
            Real estate &amp; cost segregation · 1031 to DST · Entity design ·
            M&amp;A liquidity · Energy &amp; CFO strategy
          </div>
        </div>

        {/* Bottom metrics */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(245, 235, 220, 0.16)",
            paddingTop: 26,
          }}
        >
          <div style={{ display: "flex", gap: 48 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <div style={{ fontSize: 32, fontWeight: 600, color: "#d97757" }}>
                $15M+
              </div>
              <div style={{ fontSize: 15, color: "rgba(245, 235, 220, 0.6)" }}>
                Client tax savings
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <div style={{ fontSize: 32, fontWeight: 600, color: "#f5ebdc" }}>
                $780K
              </div>
              <div style={{ fontSize: 15, color: "rgba(245, 235, 220, 0.6)" }}>
                Year-one case study savings
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <div style={{ fontSize: 32, fontWeight: 600, color: "#f5ebdc" }}>
                Dec 31
              </div>
              <div style={{ fontSize: 15, color: "rgba(245, 235, 220, 0.6)" }}>
                Hard planning deadline
              </div>
            </div>
          </div>
          <div
            style={{
              fontSize: 20,
              color: "rgba(245, 235, 220, 0.75)",
              letterSpacing: "0.02em",
            }}
          >
            ironbridgesolution.com
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
