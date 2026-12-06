import { describe, expect, it } from "vitest";
import { demoStudio, triageScript } from "@/content/pt-BR/demo-studio";
import { demoStudioPage, localBusinessPage } from "@/content/pt-BR/local-business";
import { fillTemplate, formatBrl, formatDuration, mergeLead, reachableSteps } from "@/features/local-business/format";

/** Intl usa espaço não separável entre "R$" e o valor. */
const plain = (value: string) => value.replace(/\u00a0/g, " ");

describe("textos com placeholders", () => {
  it("preenche a mensagem do pacote para o WhatsApp", () => {
    const message = fillTemplate(localBusinessPage.plans.whatsappMessage, { package: "Pacote Pro", price: "R$ 697", deadline: "72 horas" });
    expect(message).toContain("*Pacote Pro* (R$ 697, pagamento único, entrega em 72 horas)");
    expect(message).not.toMatch(/\{\w+\}/);
  });

  it("preenche a mensagem de agendamento do studio", () => {
    const message = fillTemplate(demoStudioPage.bookingMessage, { studio: "Studio Bella Vista", procedure: "Design com henna", price: "R$ 60" });
    expect(message.startsWith("Olá, Studio Bella Vista! Quero agendar *Design com henna* (R$ 60).")).toBe(true);
  });
});

describe("formatação", () => {
  it("mostra preço em reais e duração legível", () => {
    expect(plain(formatBrl(497))).toBe("R$ 497");
    expect(plain(formatBrl(490, "a partir de"))).toBe("a partir de R$ 490");
    expect(formatDuration(40)).toBe("40 min");
    expect(formatDuration(60)).toBe("1h");
    expect(formatDuration(80)).toBe("1h20");
    expect(formatDuration(150)).toBe("2h30");
  });
});

describe("roteiro da triagem por IA", () => {
  it("todos os passos são alcançáveis e as conversas terminam", () => {
    const steps = Object.keys(triageScript.steps);
    expect([...reachableSteps(triageScript)].sort()).toEqual([...steps].sort());
    const terminal = steps.filter((step) => triageScript.steps[step as keyof typeof triageScript.steps].replies.length === 0);
    expect(terminal.sort()).toEqual(["done", "later"]);
  });

  it("as perguntas rápidas iniciais cobrem valor, sábado e endereço", () => {
    expect(triageScript.steps.start.replies.map((reply) => reply.label)).toEqual(["Qual o valor do design?", "Tem horário sábado?", "Onde fica?"]);
  });

  it("acumula o que o cliente revelou ao longo da conversa", () => {
    const lead = mergeLead(mergeLead({}, { preference: "Sábado" }), { procedure: "Design com henna" });
    expect(lead).toEqual({ procedure: "Design com henna", preference: "Sábado" });
  });

  it("os preços citados pela IA batem com a tabela do studio", () => {
    const price = (id: string) => plain(formatBrl(demoStudio.procedures.find((item) => item.id === id)!.price));
    const text = triageScript.steps.price.bot.join(" ");
    for (const id of ["design", "design-henna", "micropigmentacao"]) expect(text).toContain(price(id));
  });
});
