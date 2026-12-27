import { describe, expect, it } from "vitest";
import { brandSignature } from "@/lib/brand";

describe("brandSignature", () => {
  it("assina no idioma da página", () => {
    expect(brandSignature("pt-BR").full).toBe("RA Labs por Renan Augusto");
    expect(brandSignature("en").full).toBe("RA Labs by Renan Augusto");
  });
});
