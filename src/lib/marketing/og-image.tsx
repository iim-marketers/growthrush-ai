import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const ogSize = { width: 1200, height: 630 };

export async function renderOgImage({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  const wordmark = await readFile(
    join(process.cwd(), "public/brand/wordmark-light.png"),
  );
  const wordmarkSrc = `data:image/png;base64,${wordmark.toString("base64")}`;
  const fontSize = title.length > 75 ? 54 : title.length > 50 ? 62 : 72;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 80px",
        background:
          "radial-gradient(circle at 85% 110%, rgba(91,127,255,0.35) 0%, rgba(91,127,255,0.08) 40%, #050814 70%)",
        backgroundColor: "#050814",
        color: "#ffffff",
      }}
    >
      <img src={wordmarkSrc} width={325} height={50} alt="" />

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            padding: "8px 18px",
            borderRadius: 999,
            border: "1px solid rgba(91,127,255,0.45)",
            backgroundColor: "rgba(91,127,255,0.15)",
            color: "#a8c0ff",
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize,
            fontWeight: 700,
            lineHeight: 1.1,
            maxWidth: 1040,
          }}
        >
          {title}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          fontSize: 26,
          color: "rgba(255,255,255,0.6)",
        }}
      >
        www.growthrush.ai
      </div>
    </div>,
    ogSize,
  );
}
