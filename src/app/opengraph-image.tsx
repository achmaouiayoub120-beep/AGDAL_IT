import { ImageResponse } from "next/og";
import { SITE_URL } from "@/lib/site-url";

export const alt =
  "AGDAL IT — Votre entreprise a un angle mort. Nous l'éclairons. Scan BabScan gratuit de 60 minutes.";
export const size = {
  width: 1200,
  height: 630,
};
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
          justifyContent: "space-between",
          position: "relative",
          overflow: "hidden",
          padding: "56px 64px",
          backgroundColor: "#020817",
          backgroundImage: "linear-gradient(135deg, #020817 0%, #05142E 55%, #0A1D3D 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -150,
            top: -130,
            width: 620,
            height: 620,
            borderRadius: 999,
            border: "2px solid rgba(242,181,68,0.5)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -30,
            top: -10,
            width: 380,
            height: 380,
            borderRadius: 999,
            border: "1px solid rgba(255,216,121,0.35)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 130,
            top: 150,
            width: 60,
            height: 60,
            borderRadius: 999,
            backgroundColor: "rgba(255,154,60,0.45)",
            display: "flex",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: 14,
                background: "linear-gradient(135deg, #FFD879 0%, #FF9A3C 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#031029",
                fontSize: 30,
                fontWeight: 800,
              }}
            >
              A
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8, fontSize: 32, fontWeight: 800, letterSpacing: "-0.02em" }}>
                <span>AGDAL</span>
                <span style={{ color: "#F2B544" }}>IT</span>
              </div>
              <div style={{ fontSize: 15, color: "#B9C5E3", marginTop: 2 }}>
                La confiance comme infrastructure.
              </div>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: 999,
              border: "1px solid rgba(185,197,227,0.3)",
              fontSize: 16,
              letterSpacing: "0.12em",
              color: "#D7E0F1",
              textTransform: "uppercase",
            }}
          >
            {new URL(SITE_URL).host}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 880 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 17,
              letterSpacing: "0.16em",
              color: "#F2B544",
              textTransform: "uppercase",
              marginBottom: 18,
            }}
          >
            <div style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: "#FFD879", display: "flex" }} />
            Sidi Bennour — El Jadida
          </div>
          <div
            style={{
              fontSize: 78,
              lineHeight: 1,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Votre entreprise a</span>
            <span>un angle mort.</span>
          </div>
          <div
            style={{
              fontSize: 62,
              lineHeight: 1.1,
              fontWeight: 600,
              letterSpacing: "-0.02em",
              color: "#FFD879",
              marginTop: 10,
              display: "flex",
            }}
          >
            Nous l&apos;éclairons.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 12 }}>
            {["BabScan · Scan gratuit 60 min", "BabInfra", "AGDAL Care", "AGDAL Academy"].map((label, index) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  padding: "10px 18px",
                  borderRadius: 999,
                  fontSize: 17,
                  fontWeight: index === 0 ? 700 : 500,
                  backgroundColor: index === 0 ? "#F2B544" : "rgba(255,255,255,0.06)",
                  color: index === 0 ? "#031029" : "#D7E0F1",
                  border: index === 0 ? "1px solid #F2B544" : "1px solid rgba(255,255,255,0.14)",
                }}
              >
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
