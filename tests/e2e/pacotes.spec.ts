import { expect, test } from "./fixtures";

test.describe("pacotes para negócios locais", () => {
  test("rotas: atalho sem idioma, inglês redireciona e slug inexistente é 404", async ({ page }) => {
    await page.goto("/pacotes");
    await expect(page).toHaveURL(/\/pt-BR\/pacotes$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("no ar em 48 horas");

    await page.goto("/en/pacotes");
    await expect(page).toHaveURL(/\/en\/contratar$/);
    await page.goto("/en/pacotes/demo-studio");
    await expect(page).toHaveURL(/\/pt-BR\/pacotes\/demo-studio$/);

    const response = await page.goto("/pt-BR/pacotes/nao-existe");
    expect(response?.status()).toBe(404);
  });

  test("sem Price ID do Stripe, os planos contratam pelo WhatsApp com pacote e valor", async ({ page }) => {
    await page.goto("/pt-BR/pacotes");
    const plans = page.locator("#planos");
    await expect(plans.getByText("R$ 497", { exact: false }).first()).toBeVisible();
    await expect(plans.getByText("R$ 697", { exact: false }).first()).toBeVisible();

    const essencial = plans.getByRole("link", { name: /Contratar pelo WhatsApp\s?: Pacote Essencial/ });
    const href = decodeURIComponent((await essencial.getAttribute("href")) ?? "");
    expect(href).toMatch(/^https:\/\/wa\.me\/\d+\?text=/);
    expect(href).toContain("*Pacote Essencial*");
    expect(href).toContain("pagamento único, entrega em 48 horas");
  });

  test("simulador: abas acessíveis e triagem por IA até o resumo do cliente", async ({ page }) => {
    await page.goto("/pt-BR/pacotes#simulador");
    const chatTab = page.getByRole("tab", { name: "Triagem IA WhatsApp" });
    await page.getByRole("tab", { name: "Página no celular" }).focus();
    await page.keyboard.press("ArrowRight");
    await expect(chatTab).toHaveAttribute("aria-selected", "true");
    await expect(chatTab).toBeFocused();

    await page.getByRole("button", { name: "Qual o valor do design?" }).click();
    await page.getByRole("button", { name: "Sábado de manhã" }).click();
    const summary = page.getByRole("region", { name: "Resumo enviado para a dona do studio" });
    await expect(summary).toContainText("Design de sobrancelhas");
    await expect(summary).toContainText("Pronto para agendar");
  });

  test("FAQ em acordeão com aria-expanded", async ({ page }) => {
    await page.goto("/pt-BR/pacotes");
    const question = page.getByRole("button", { name: "Tem mensalidade?" });
    await expect(question).toHaveAttribute("aria-expanded", "false");
    await question.click();
    await expect(question).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByRole("region", { name: "Tem mensalidade?" })).toContainText("pagamento único");
  });

  test("demonstração do studio: noindex, agendamento pelo WhatsApp e volta aos pacotes", async ({ page }) => {
    await page.goto("/pt-BR/pacotes/demo-studio");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Sobrancelhas que valorizam o seu olhar");

    const book = page.getByRole("link", { name: /^Agendar\s?: Design com henna/ });
    expect(decodeURIComponent((await book.getAttribute("href")) ?? "")).toContain("Quero agendar *Design com henna* (R$");

    await page.getByRole("link", { name: /Quero uma assim/ }).click();
    await expect(page).toHaveURL(/\/pt-BR\/pacotes#planos$/);
  });
});
