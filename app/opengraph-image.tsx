import { ImageResponse } from "next/og";

export const alt = "The Only Retreats — Himalayan Heritage";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#F1E9D8",
        color: "#1D2B22",
      }}
    >
      <div
        style={{
          fontFamily: "Georgia, serif",
          fontSize: 88,
          letterSpacing: "-2px",
        }}
      >
        The Only Retreats
      </div>
      <div
        style={{
          marginTop: 28,
          fontFamily: "Georgia, serif",
          fontSize: 34,
          letterSpacing: "8px",
          textTransform: "uppercase",
        }}
      >
        Himalayan Heritage
      </div>
    </div>,
    size,
  );
}
