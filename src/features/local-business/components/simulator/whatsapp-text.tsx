import { Fragment } from "react";

/** Mostra o texto com a formatação do WhatsApp: trechos entre *asteriscos* ficam em negrito. */
export function WhatsappText({ text }: { text: string }) {
  return text.split(/(\*[^*\n]+\*)/g).map((part, index) =>
    part.startsWith("*") && part.endsWith("*") && part.length > 2 ? (
      <strong key={index}>{part.slice(1, -1)}</strong>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}
