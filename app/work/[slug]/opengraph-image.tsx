import { ImageResponse } from "next/og";

import { getAllWorkEntries, getWorkEntryBySlug } from "@/content/work";

export const runtime = "nodejs";

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllWorkEntries().map((entry) => ({
    slug: entry.slug,
  }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getWorkEntryBySlug(slug, { includeDrafts: true });

  const title = entry ? entry.title : "Engineering Case Study";
  const client = entry ? entry.client : "Client Partnership";

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "60px 70px",
        backgroundColor: "#fff8f3",
        border: "12px solid #1a0505",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      {/* Top Header Row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              width: "50px",
              height: "50px",
              backgroundColor: "#630000",
              border: "4px solid #1a0505",
              borderRadius: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "4px 4px 0 #1a0505",
            }}
          >
            <div
              style={{
                width: "24px",
                height: "24px",
                backgroundColor: "#fb0f0c",
                transform: "rotate(45deg)",
              }}
            />
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "36px",
              fontWeight: 900,
              color: "#1a0505",
              letterSpacing: "-0.04em",
            }}
          >
            RedPledge
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: "8px 18px",
            backgroundColor: "#ffd84d",
            border: "3px solid #1a0505",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: 800,
            color: "#1a0505",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            boxShadow: "3px 3px 0 #1a0505",
          }}
        >
          Case Study
        </div>
      </div>

      {/* Center Content */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div
          style={{
            display: "flex",
            fontSize: "20px",
            fontWeight: 800,
            color: "#630000",
            fontFamily: "monospace",
            textTransform: "uppercase",
            letterSpacing: "0.06em",
          }}
        >
          {`Client: ${client}`}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: "52px",
            fontWeight: 900,
            color: "#1a0505",
            lineHeight: 1.12,
            letterSpacing: "-0.03em",
            maxWidth: "1050px",
          }}
        >
          {title}
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "3px solid #1a0505",
          paddingTop: "24px",
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: "18px",
            fontWeight: 700,
            color: "#1a0505",
            fontFamily: "monospace",
          }}
        >
          Architected & Delivered by RedPledge
        </div>

        <div
          style={{
            display: "flex",
            fontSize: "20px",
            fontWeight: 800,
            color: "#1a0505",
            fontFamily: "monospace",
          }}
        >
          redpledge.tech/work
        </div>
      </div>
    </div>,
    {
      ...size,
    }
  );
}
