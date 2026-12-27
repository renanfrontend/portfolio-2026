"use client";

import { useState } from "react";
import { buttonClasses } from "@/components/ui/button";

/**
 * Salvamento/compartilhamento (técnica do prompt de crescimento): quem não
 * compra agora salva o contato ou manda para quem posta e não vende.
 */
export function ShareSaveActions() {
  const [copied, setCopied] = useState(false);

  async function share() {
    const data = {
      title: "RA Labs — site que vende + automação no WhatsApp",
      text: "Site a partir de R$ 497, automação no WhatsApp e gestão de redes para pequenos negócios, online para todo o Brasil.",
      url: "https://www.renanaugusto.com.br/pt-BR?utm_source=share&utm_medium=social&utm_campaign=ra-labs",
    };
    if (navigator.share) {
      try { await navigator.share(data); } catch { /* usuário cancelou */ }
      return;
    }
    await navigator.clipboard.writeText(data.url);
    setCopied(true);
  }

  const vcard = [
    "BEGIN:VCARD", "VERSION:3.0", "FN:Renan Augusto — RA Labs",
    "ORG:RA Labs", "TEL;TYPE=CELL:+5511935165951",
    "EMAIL:contato@renanaugusto.com.br", "URL:https://www.renanaugusto.com.br",
    "END:VCARD",
  ].join("\n");

  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <button type="button" onClick={share} className={buttonClasses("secondary", "md")}>
        {copied ? "Link copiado ✓" : "Compartilhar com quem posta e não vende"}
      </button>
      <a
        href={`data:text/vcard;charset=utf-8,${encodeURIComponent(vcard)}`}
        download="renan-augusto-ra-labs.vcf"
        className={buttonClasses("ghost", "md")}
      >
        Salvar contato
      </a>
    </div>
  );
}
