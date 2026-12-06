import Stripe from "stripe";
import { describe, expect, it } from "vitest";
import { buildCheckoutPayload } from "@/features/packages/checkout";
import { getCheckoutPackages, getLocalBusinessPackages, getPackages } from "@/features/packages/packages";
import { createMemoryOrderStore } from "@/features/packages/server/order-store";
import {
  buildCheckoutSessionParams,
  canCheckoutOnline,
  CHECKOUT_BRANDING,
  checkoutUrls,
  createStripeGateway,
  getStripePriceIds,
  isCheckoutSessionId,
  orderFromSession,
  type PaymentGateway,
} from "@/features/packages/server/payments";
import { processStripeWebhook } from "@/features/packages/server/stripe-webhook";
import { submitPreHire } from "@/features/packages/server/submit-pre-hire";
import { createTestAdapter } from "@/lib/server/email";
import type { Lead } from "@/lib/server/leads";
import { createMemoryRateLimiter } from "@/lib/server/rate-limit";

const input = {
  packageId: "diagnostico-tecnico",
  name: "Maria Souza",
  email: "maria@example.com",
  whatsapp: "(11) 98765-4321",
  message: "Quero melhorar a performance do meu site.",
  locale: "pt-BR" as const,
};
const pkg = (id: string) => getCheckoutPackages("pt-BR").find((item) => item.id === id)!;
const order = (id = "diagnostico-tecnico") => buildCheckoutPayload({ ...input, packageId: id }, pkg(id), new Date("2026-10-07T12:00:00Z"), "RA-TESTE1-ABC");
const urls = checkoutUrls("https://www.renanaugusto.com.br/", "pt-BR", "RA-TESTE1-ABC");

describe("sessão do Stripe Checkout", () => {
  it("cobra o valor do servidor em centavos, com Pix, boleto e cartão", () => {
    const params = buildCheckoutSessionParams(order(), urls);
    expect(params.mode).toBe("payment");
    expect(params.line_items?.[0].price_data?.unit_amount).toBe(190000);
    expect(params.line_items?.[0].price_data?.currency).toBe("brl");
    expect(params.allowed_payment_method_types).toEqual(["card", "pix", "boleto"]);
    expect(params.customer_email).toBe("maria@example.com");
    expect(params.metadata).toMatchObject({ order_id: "RA-TESTE1-ABC", customer_name: "Maria Souza", customer_whatsapp: "+5511987654321" });
    expect(params.payment_intent_data?.metadata?.order_id).toBe("RA-TESTE1-ABC");
  });

  it("monta as URLs de retorno com o id da sessão e o pedido", () => {
    expect(urls.success).toBe(
      "https://www.renanaugusto.com.br/pt-BR/contratar/sucesso?session_id={CHECKOUT_SESSION_ID}&order_id=RA-TESTE1-ABC",
    );
    expect(urls.cancel).toBe("https://www.renanaugusto.com.br/pt-BR/contratar?cancelado=1");
  });

  it("transforma o suporte mensal em assinatura só no cartão", () => {
    const params = buildCheckoutSessionParams(order("suporte-mensal"), urls);
    expect(params.mode).toBe("subscription");
    expect(params.line_items?.[0].price_data?.recurring).toEqual({ interval: "month" });
    expect(params.allowed_payment_method_types).toEqual(["card"]);
    expect(params.subscription_data?.metadata?.order_id).toBe("RA-TESTE1-ABC");
    expect(params.payment_intent_data).toBeUndefined();
  });

  it("liga o parcelamento só quando configurado e corta textos longos da metadata", () => {
    const long = { ...order(), message: "x".repeat(1500) };
    const params = buildCheckoutSessionParams(long, urls, { paymentMethods: ["card"], installments: true });
    expect(params.payment_method_options?.card?.installments?.enabled).toBe(true);
    expect(String(params.metadata?.message).length).toBe(500);
  });

  it("aplica o visual do site no checkout, que pode ser desligado", () => {
    expect(buildCheckoutSessionParams(order(), urls).branding_settings).toEqual(CHECKOUT_BRANDING);
    expect(CHECKOUT_BRANDING.icon?.url).toMatch(/^https:\/\/.+\/icon\.svg$/);
    const plain = buildCheckoutSessionParams(order(), urls, { paymentMethods: ["card"], installments: false, branding: false });
    expect(plain.branding_settings).toBeUndefined();
  });

  it("cobra pelo Price ID do Stripe quando o pacote usa o catálogo e volta para /pacotes ao cancelar", () => {
    const local = buildCheckoutPayload({ ...input, packageId: "pacote-pro" }, pkg("pacote-pro"), new Date(), "RA-TESTE2-XYZ", "price_1ProTeste");
    const params = buildCheckoutSessionParams(local, checkoutUrls("https://www.renanaugusto.com.br", "pt-BR", "RA-TESTE2-XYZ", "/pacotes"));
    expect(params.mode).toBe("payment");
    expect(params.line_items).toEqual([{ quantity: 1, price: "price_1ProTeste" }]);
    expect(params.allowed_payment_method_types).toEqual(["card", "pix", "boleto"]);
    expect(params.metadata).toMatchObject({ package_id: "pacote-pro", order_id: "RA-TESTE2-XYZ" });
    expect(params.cancel_url).toBe("https://www.renanaugusto.com.br/pt-BR/pacotes?cancelado=1");
    expect(params.success_url).toContain("/pt-BR/contratar/sucesso?session_id=");
  });

  it("aceita só ids de sessão no formato do Stripe", () => {
    expect(isCheckoutSessionId("cs_test_a1B2c3D4e5F6g7")).toBe(true);
    expect(isCheckoutSessionId("cs_test_../../x")).toBe(false);
    expect(isCheckoutSessionId("pi_123")).toBe(false);
  });
});

describe("pacotes para negócios locais", () => {
  it("custam R$ 497 e R$ 697, pagamento único, e ficam fora da página /contratar", () => {
    const local = getLocalBusinessPackages("pt-BR");
    expect(local.map((item) => [item.id, item.price, item.pricePeriod ?? null])).toEqual([
      ["pacote-essencial", 497, null],
      ["pacote-pro", 697, null],
    ]);
    expect(local.every((item) => item.stripePriceEnv && item.pagePath === "/pacotes")).toBe(true);
    expect(getPackages("pt-BR").map((item) => item.id)).not.toContain("pacote-essencial");
    expect(getPackages("pt-BR").map((item) => item.id)).not.toContain("pacote-pro");
  });

  it("só libera o checkout com a chave secreta e o Price ID do pacote", () => {
    const essencial = pkg("pacote-essencial");
    const env = { STRIPE_SECRET_KEY: "sk_test_x" };
    expect(canCheckoutOnline(essencial, env, {})).toBe(false);
    expect(canCheckoutOnline(essencial, env, { STRIPE_PRICE_PACOTE_PRO: "price_1Pro" })).toBe(false);
    expect(canCheckoutOnline(essencial, env, { STRIPE_PRICE_PACOTE_ESSENCIAL: "price_1Ess" })).toBe(true);
    expect(canCheckoutOnline(essencial, {}, { STRIPE_PRICE_PACOTE_ESSENCIAL: "price_1Ess" })).toBe(false);
    // Pacotes de /contratar continuam com o valor do servidor, sem Price ID.
    expect(canCheckoutOnline(pkg("diagnostico-tecnico"), env, {})).toBe(true);
    expect(canCheckoutOnline(pkg("setup-mvp"), env, {})).toBe(false);
  });

  it("lê só os Price IDs presentes no ambiente", () => {
    const env = { contactTo: "x@example.com", STRIPE_PRICE_PACOTE_PRO: "price_1Pro" };
    expect(getStripePriceIds(env)).toEqual({ STRIPE_PRICE_PACOTE_PRO: "price_1Pro" });
  });
});

describe("gateway do Stripe", () => {
  const options = { paymentMethods: ["card", "pix", "boleto"], installments: false };

  it("se o Stripe recusar o visual, cria a sessão com o visual padrão", async () => {
    const calls: Stripe.Checkout.SessionCreateParams[] = [];
    const sessions = {
      async create(params: Stripe.Checkout.SessionCreateParams) {
        calls.push(params);
        if (params.branding_settings) {
          throw new Stripe.errors.StripeInvalidRequestError({ type: "invalid_request_error", message: "The icon URL path must end with .png, .jpg or .svg" });
        }
        return { id: "cs_test_semvisual123", url: "https://checkout.stripe.com/c/pay/cs_test_semvisual123" };
      },
      async retrieve() {
        throw new Error("não usado");
      },
    };
    const gateway = createStripeGateway(sessions as never, options);
    await expect(gateway.createCheckout(order(), urls)).resolves.toEqual({
      id: "cs_test_semvisual123",
      url: "https://checkout.stripe.com/c/pay/cs_test_semvisual123",
    });
    expect(calls).toHaveLength(2);
    expect(calls[1].branding_settings).toBeUndefined();
  });

  it("outros erros do Stripe não são mascarados", async () => {
    const sessions = {
      async create() {
        throw new Stripe.errors.StripeInvalidRequestError({ type: "invalid_request_error", message: "Invalid amount", param: "line_items" });
      },
      async retrieve() {
        throw new Error("não usado");
      },
    };
    await expect(createStripeGateway(sessions as never, options).createCheckout(order(), urls)).rejects.toThrow("Invalid amount");
  });
});

const fakeGateway = (behavior: "ok" | "fail"): PaymentGateway & { calls: number } => ({
  name: "fake",
  calls: 0,
  async createCheckout(checkout) {
    this.calls += 1;
    if (behavior === "fail") throw new Error("Stripe fora do ar");
    return { id: "cs_test_fake123456", url: `https://checkout.stripe.com/c/pay/${checkout.orderId}` };
  },
  async retrieveOrder() {
    return null;
  },
});

describe("pré-contratação com pagamento", () => {
  const deps = (payments: PaymentGateway | null, email = createTestAdapter()) => ({
    email,
    limiter: createMemoryRateLimiter(5, 600),
    to: "renan@example.com",
    payments,
    appUrl: "https://example.com",
  });
  const body = { ...input, website: "" };

  it("vira lead no CRM com o pedido e a origem da visita, sem quebrar se o CRM falhar", async () => {
    const sent: Lead[] = [];
    const leads = { async send(lead: Lead) { sent.push(lead); } };
    const acquisition = { landingPage: "/pt-BR/contratar", referrerHost: "www.instagram.com", source: "instagram", medium: "social", campaign: "reels_checkout" };
    const d = { ...deps(fakeGateway("ok")), leads };
    const result = await submitPreHire({ ...body, acquisition }, "ip", d);
    expect(result.status).toBe(200);
    expect(sent).toHaveLength(1);
    expect(sent[0].order).toMatchObject({ packageId: "diagnostico-tecnico", amountInCents: 190000, currency: "BRL", checkout: "stripe" });
    expect(sent[0].order?.id).toBe(result.body.ok ? result.body.checkout.orderId : "");
    expect(sent[0].contact).toMatchObject({ phone: "+5511987654321", service: "consultoria-frontend", package: "diagnostico-tecnico", acquisition });
    expect(d.email!.outbox[0].text).toContain("UTM source: instagram");

    const failing = { async send() { throw new Error("CRM fora do ar"); } };
    expect((await submitPreHire(body, "ip", { ...deps(null), leads: failing })).status).toBe(200);
  });

  it("devolve a URL do checkout e avisa o Renan com a sessão", async () => {
    const d = deps(fakeGateway("ok"));
    const result = await submitPreHire(body, "ip", d);
    expect(result.status).toBe(200);
    expect(result.body.ok && result.body.checkoutUrl).toMatch(/^https:\/\/checkout\.stripe\.com\//);
    expect(d.email!.outbox[0].text).toContain("cs_test_fake123456");
  });

  it("se o Stripe falhar, registra o pedido e cai no WhatsApp (checkoutUrl null)", async () => {
    const d = deps(fakeGateway("fail"));
    const result = await submitPreHire(body, "ip", d);
    expect(result.status).toBe(200);
    expect(result.body.ok && result.body.checkoutUrl).toBeNull();
    expect(d.email!.outbox[0].text).toContain("FALHOU");
  });

  it("pacote local sem Price ID não abre o checkout: registra o pedido e segue pelo WhatsApp", async () => {
    const gateway = fakeGateway("ok");
    const d = deps(gateway);
    const result = await submitPreHire({ ...body, packageId: "pacote-essencial" }, "ip", d);
    expect(result.status).toBe(200);
    expect(result.body.ok && result.body.checkoutUrl).toBeNull();
    expect(gateway.calls).toBe(0);
    expect(d.email!.outbox[0].subject).toContain("Pacote Essencial");
    expect(d.email!.outbox[0].text).toContain("STRIPE_PRICE_PACOTE_ESSENCIAL não configurado");
  });

  it("pacote local com Price ID vai ao Stripe com o preço do catálogo", async () => {
    const received: Parameters<PaymentGateway["createCheckout"]>[] = [];
    const gateway: PaymentGateway = {
      name: "fake",
      async createCheckout(...args) {
        received.push(args);
        return { id: "cs_test_local123456", url: "https://checkout.stripe.com/c/pay/cs_test_local123456" };
      },
      async retrieveOrder() {
        return null;
      },
    };
    const result = await submitPreHire({ ...body, packageId: "pacote-pro" }, "ip", {
      ...deps(gateway),
      stripePrices: { STRIPE_PRICE_PACOTE_PRO: "price_1ProTeste" },
    });
    expect(result.body.ok && result.body.checkoutUrl).toMatch(/^https:\/\/checkout\.stripe\.com\//);
    const [checkout, returnUrls] = received[0];
    expect(checkout.package).toMatchObject({ id: "pacote-pro", amountInCents: 69700, stripePriceId: "price_1ProTeste" });
    expect(returnUrls.cancel).toBe("https://example.com/pt-BR/pacotes?cancelado=1");
  });

  it("segue para o pagamento mesmo sem e-mail, mas sem nenhum dos dois responde 503", async () => {
    const onlyStripe = await submitPreHire(body, "ip", { ...deps(fakeGateway("ok")), email: null });
    expect(onlyStripe.status).toBe(200);
    const nothing = await submitPreHire(body, "ip", { ...deps(fakeGateway("fail")), email: null });
    expect(nothing.status).toBe(503);
  });
});

const SECRET = "whsec_teste";

function session(overrides: Partial<Stripe.Checkout.Session> = {}): Stripe.Checkout.Session {
  return {
    id: "cs_test_abcdef123456",
    object: "checkout.session",
    amount_total: 190000,
    currency: "brl",
    mode: "payment",
    status: "complete",
    payment_status: "paid",
    customer_email: "maria@example.com",
    customer_details: null,
    metadata: {
      order_id: "RA-TESTE1-ABC",
      package_id: "diagnostico-tecnico",
      package_name: "Diagnóstico Técnico",
      customer_name: "Maria Souza",
      customer_whatsapp: "+5511987654321",
      locale: "pt-BR",
    },
    ...overrides,
  } as Stripe.Checkout.Session;
}

function signed(type: string, object: Stripe.Checkout.Session) {
  const payload = JSON.stringify({ id: `evt_${Math.random()}`, object: "event", type, data: { object } });
  return { payload, signature: Stripe.webhooks.generateTestHeaderString({ payload, secret: SECRET }) };
}

describe("webhook do Stripe", () => {
  const deps = () => ({
    email: createTestAdapter(),
    store: createMemoryOrderStore(),
    to: "renan@example.com",
    schedulingUrl: "https://cal.com/renan/kickoff",
    whatsappNumber: "5511965781243",
  });

  it("recusa assinatura inválida ou ausente", async () => {
    const { payload } = signed("checkout.session.completed", session());
    expect((await processStripeWebhook(payload, "t=1,v1=errado", SECRET, deps())).status).toBe(400);
    expect((await processStripeWebhook(payload, null, SECRET, deps())).status).toBe(400);
    expect((await processStripeWebhook(payload, "x", undefined, deps())).status).toBe(503);
  });

  it("marca o pedido como pago e avisa o Renan e o cliente uma única vez", async () => {
    const d = deps();
    const { payload, signature } = signed("checkout.session.completed", session());
    expect((await processStripeWebhook(payload, signature, SECRET, d)).status).toBe(200);
    expect(await d.store.getStatus("RA-TESTE1-ABC")).toBe("paid");
    expect(d.email.outbox.map((message) => message.to)).toEqual(["renan@example.com", "maria@example.com"]);
    expect(d.email.outbox[1].subject).toBe("Pagamento confirmado: pedido RA-TESTE1-ABC");
    expect(d.email.outbox[1].text).toContain("https://cal.com/renan/kickoff");

    // O Stripe reenviou o mesmo evento: nada de e-mail duplicado.
    await processStripeWebhook(payload, signature, SECRET, d);
    expect(d.email.outbox).toHaveLength(2);
  });

  it("Pix/boleto: fica pendente e só vira pago no evento assíncrono", async () => {
    const d = deps();
    const pending = signed("checkout.session.completed", session({ payment_status: "unpaid" }));
    await processStripeWebhook(pending.payload, pending.signature, SECRET, d);
    expect(await d.store.getStatus("RA-TESTE1-ABC")).toBe("pending");
    expect(d.email.outbox).toHaveLength(1); // só o Renan

    const paid = signed("checkout.session.async_payment_succeeded", session());
    await processStripeWebhook(paid.payload, paid.signature, SECRET, d);
    expect(await d.store.getStatus("RA-TESTE1-ABC")).toBe("paid");
    expect(d.email.outbox.at(-1)?.to).toBe("maria@example.com");
  });

  it("ignora sessões que não vieram do site", async () => {
    const d = deps();
    const { payload, signature } = signed("checkout.session.completed", session({ metadata: {} }));
    expect((await processStripeWebhook(payload, signature, SECRET, d)).status).toBe(200);
    expect(d.email.outbox).toHaveLength(0);
  });

  it("converte a sessão no pedido do site", () => {
    expect(orderFromSession(session())).toMatchObject({ orderId: "RA-TESTE1-ABC", status: "paid", amountInCents: 190000, currency: "BRL" });
    expect(orderFromSession(session({ payment_status: "unpaid" }))?.status).toBe("pending");
  });
});
