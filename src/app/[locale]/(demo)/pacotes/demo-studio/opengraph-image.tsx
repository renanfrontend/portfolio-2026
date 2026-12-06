import { ImageResponse } from "next/og";
import { demoStudio } from "@/content/pt-BR/demo-studio";
import { demoStudioPage } from "@/content/pt-BR/local-business";

export const alt = demoStudioPage.meta.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Prévia ao enviar o link da demonstração pelo WhatsApp: visual do studio, não do portfólio. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px 88px",
          background: "linear-gradient(135deg, #fbf7f4 0%, #f5ebe6 60%, #ead2c8 100%)",
          color: "#2b1d1a",
          fontFamily: "serif",
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 6, color: "#7d5f31", fontFamily: "sans-serif" }}>{demoStudioPage.hero.eyebrow.toUpperCase()}</div>
        <div style={{ marginTop: 20, fontSize: 92, fontWeight: 700, lineHeight: 1.02 }}>{demoStudio.name}</div>
        <div style={{ marginTop: 18, fontSize: 44, color: "#8f4258" }}>{demoStudioPage.hero.title}</div>
        <div style={{ marginTop: 48, display: "flex", fontSize: 24, color: "#6b5752", fontFamily: "sans-serif" }}>
          Página de demonstração · renanaugusto.com.br/pacotes
        </div>
      </div>
    ),
    size,
  );
}
