import { ImageResponse } from "next/og";
import { localBusinessPackages } from "@/content/local-business-packages";
import { localBusinessPage } from "@/content/pt-BR/local-business";
import { formatBrl } from "@/features/local-business/format";

export const alt = localBusinessPage.meta.ogAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Prévia do link no WhatsApp e no Instagram: oferta, prazo e preços reais do catálogo. */
export default function OpengraphImage() {
  const { hero } = localBusinessPage;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #0a0d0d 0%, #0c1f2a 55%, #1f1236 100%)",
          color: "#ecf3f1",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, color: "#a2b2ae" }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, background: "#4ade80" }} />
          Studios, salões e comércio · atendimento online para todo o Brasil
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, fontWeight: 800, letterSpacing: -2, lineHeight: 1.05, maxWidth: 1040 }}>Site profissional + WhatsApp com IA</div>
          <div style={{ marginTop: 16, fontSize: 52, fontWeight: 800, color: "#67e8f9" }}>{hero.titleHighlight}</div>
        </div>
        <div style={{ display: "flex", gap: 20 }}>
          {localBusinessPackages.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                flexDirection: "column",
                padding: "18px 26px",
                borderRadius: 24,
                border: item.badge === "popular" ? "2px solid #22d3ee" : "2px solid #2e3c3a",
                background: "rgba(19, 26, 25, 0.85)",
              }}
            >
              <div style={{ fontSize: 24, color: "#a2b2ae" }}>{item.copy["pt-BR"].name}</div>
              <div style={{ fontSize: 44, fontWeight: 800 }}>{formatBrl(item.price ?? 0)}</div>
            </div>
          ))}
          <div style={{ display: "flex", alignItems: "center", marginLeft: "auto", fontSize: 26, color: "#a2b2ae" }}>renanaugusto.com.br</div>
        </div>
      </div>
    ),
    size,
  );
}
