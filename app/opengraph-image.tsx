import { ImageResponse } from "next/og";

import { siteConfig } from "@/content/site";

export const runtime = "nodejs";

export const alt = `${siteConfig.name} | ${siteConfig.tagline}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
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
      {/* Top Header Row with Logo & Badge */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        {/* Brand Logo & Name */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          {/* Neo-brutalist faceted gem icon */}
          <div
            style={{
              width: "56px",
              height: "56px",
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
                width: "28px",
                height: "28px",
                backgroundColor: "#fb0f0c",
                transform: "rotate(45deg)",
              }}
            />
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "40px",
              fontWeight: 900,
              color: "#1a0505",
              letterSpacing: "-0.04em",
            }}
          >
            RedPledge
          </div>
        </div>

        {/* Agency Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: "8px 20px",
            backgroundColor: "#ffd84d",
            border: "3px solid #1a0505",
            borderRadius: "8px",
            fontSize: "18px",
            fontWeight: 800,
            color: "#1a0505",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            boxShadow: "3px 3px 0 #1a0505",
          }}
        >
          The 5-Day Automation Sprint
        </div>
      </div>

      {/* Center Headline */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div
          style={{
            display: "flex",
            fontSize: "56px",
            fontWeight: 900,
            color: "#1a0505",
            lineHeight: 1.1,
            letterSpacing: "-0.04em",
            maxWidth: "1050px",
          }}
        >
          We automate one painful workflow in your business in 5 days.
        </div>
        <div
          style={{
            display: "flex",
            fontSize: "24px",
            fontWeight: 600,
            color: "#630000",
            maxWidth: "950px",
            lineHeight: 1.3,
          }}
        >
          Fixed price. Built in n8n and AI. If it doesn&apos;t work, you
          don&apos;t pay.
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
            gap: "12px",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              backgroundColor: "#9be8c8",
              border: "2px solid #1a0505",
            }}
          />
          <div
            style={{
              display: "flex",
              fontSize: "18px",
              fontWeight: 700,
              color: "#1a0505",
              fontFamily: "monospace",
            }}
          >
            Direct Founder Access • 14 Days Post-Launch Support
          </div>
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
          redpledge.tech
        </div>
      </div>
    </div>,
    {
      ...size,
    }
  );
}
