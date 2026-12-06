import { afterEach, describe, expect, it, vi } from "vitest";
import { getServerEnv } from "@/lib/server/env";

afterEach(() => vi.unstubAllEnvs());

describe("variáveis de servidor", () => {
  it("lê os Price IDs dos pacotes de /pacotes", () => {
    vi.stubEnv("STRIPE_PRICE_PACOTE_ESSENCIAL", "price_1EssencialTeste");
    vi.stubEnv("STRIPE_PRICE_PACOTE_PRO", "");
    const env = getServerEnv();
    expect(env.STRIPE_PRICE_PACOTE_ESSENCIAL).toBe("price_1EssencialTeste");
    expect(env.STRIPE_PRICE_PACOTE_PRO).toBeUndefined();
  });

  it("um Price ID inválido desliga só aquele pacote, sem derrubar as demais variáveis", () => {
    vi.stubEnv("STRIPE_SECRET_KEY", "sk_test_123");
    vi.stubEnv("STRIPE_PRICE_PACOTE_PRO", "price_...");
    const env = getServerEnv();
    expect(env.STRIPE_PRICE_PACOTE_PRO).toBeUndefined();
    expect(env.STRIPE_SECRET_KEY).toBe("sk_test_123");
  });
});
