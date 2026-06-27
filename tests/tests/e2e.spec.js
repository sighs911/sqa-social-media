const { test, expect } = require("@playwright/test");

test("usuário consegue abrir página de login", async ({ page }) => {
	await page.goto("http://localhost:3000");
	await page.getByText("Entrar").click();
	await expect(page).toHaveURL(/signin/);
});

test("usuário logado pode acessar a aba curtidos", async ({ page }) => {
	await page.goto("http://localhost:3000/signin");
	await page.fill("input[type=email]", "iskuroda@minha.fag.edu.br");
	await page.fill("input[type=password]", "Abc123%$#");
	await page.click("button[type=submit]");
	await page.waitForLoadState("networkidle");
	await page.getByText("Posts Curtidos").click();
	await expect(page).toHaveURL(/liked/);
});
