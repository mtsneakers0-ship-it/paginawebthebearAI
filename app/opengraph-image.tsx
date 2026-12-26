import { ImageResponse } from "next/og";

export const alt = "The Bear AI · Sistema CSC para clínicas de estética, dental y dermatología en México";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static"; // requerido por output: "export"

export default function ImagenOpenGraph() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#101214",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 56,
        }}
      >
        <svg width="320" height="320" viewBox="0 0 200 200">
          <rect x="40" y="68" width="24" height="28" rx="12" fill="#FFFFFF" />
          <rect x="72" y="58" width="24" height="38" rx="12" fill="#FFFFFF" />
          <rect x="104" y="48" width="24" height="48" rx="12" fill="#FFFFFF" />
          <rect x="136" y="38" width="24" height="58" rx="12" fill="#B4532A" />
          <path
            d="M100 106 C126 106 150 128 150 150 C150 170 134 178 118 174 C110 172 106 168 100 168 C94 168 90 172 82 174 C66 178 50 170 50 150 C50 128 74 106 100 106 Z"
            fill="#FFFFFF"
          />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", color: "#FFFFFF" }}>
          <div
            style={{
              fontSize: 76,
              fontWeight: 800,
              display: "flex",
            }}
          >
            The Bear AI
          </div>
          <div style={{ fontSize: 34, marginTop: 20, color: "#FFFFFF", display: "flex" }}>
            Captación, Seguimiento y Cierre
          </div>
          <div style={{ fontSize: 26, marginTop: 14, color: "#C3C7CA", display: "flex", flexDirection: "column" }}>
            <div>Pacientes para clínicas de estética,</div>
            <div>dental y dermatología en todo México</div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
