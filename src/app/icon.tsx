import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** The lamp, reduced to its smallest possible form. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#08090d",
        }}
      >
        <div
          style={{
            width: 15,
            height: 15,
            borderRadius: 99,
            background: "#f3b45c",
            boxShadow: "0 0 10px 3px rgba(243,180,92,0.75)",
          }}
        />
      </div>
    ),
    size,
  );
}
