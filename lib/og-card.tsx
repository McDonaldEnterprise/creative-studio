import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

export async function OgImage() {
  const anton = await readFile(join(process.cwd(), "fonts/Anton-Regular.ttf"));
  const name = site.brandName.toUpperCase();
  const logo = (site.logoText.trim() || site.brandName).toUpperCase();
  const showMark = logo !== name;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#e7eef1",
          color: "#12171c",
          padding: "68px 76px",
          borderLeft: "18px solid #ff2f86",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              backgroundColor: "#12171c",
              color: "#f4f7fa",
              fontSize: 22,
              letterSpacing: 3,
              padding: "10px 14px",
            }}
          >
            {showMark ? logo : site.kicker.toUpperCase()}
          </div>
          <div style={{ display: "flex", width: 28, height: 28, backgroundColor: "#2434e6" }} />
        </div>
        <div
          style={{
            display: "flex",
            fontSize: name.length > 18 ? 78 : 104,
            lineHeight: 0.86,
            letterSpacing: 0,
            maxWidth: 980,
          }}
        >
          {name}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", width: 148, height: 10, backgroundColor: "#19d0e2", marginBottom: 22 }} />
          <div style={{ display: "flex", fontSize: 32, letterSpacing: 0 }}>{site.tagline}</div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [{ name: "Anton", data: anton, style: "normal", weight: 400 }],
    },
  );
}

export const ogAlt = `${site.brandName} — ${site.tagline}`;
