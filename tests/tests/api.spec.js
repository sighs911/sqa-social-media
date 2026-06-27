const { test, expect } = require("@playwright/test");

test("cadastro de usuário com sucesso", async ({ request }) => {
	const response = await request.post("http://localhost:8080/auth/signup", {
		data: {
			email: "pedrobecker@gmail.com",
			password: "Pedro123%$#",
		},
	});

	expect(response.status()).toBe(200);
});

test("login com usuário válido", async ({ request }) => {
	const response = await request.post("http://localhost:8080/auth/signin", {
		data: {
			email: "pedrobecker@gmail.com",
			password: "Pedro123%$#",
		},
	});

	expect(response.status()).toBe(200);
});

test("cadastro com email duplicado retorna erro", async ({ request }) => {
	const response = await request.post("http://localhost:8080/auth/signup", {
		data: {
			email: "pedrobecker@gmail.com",
			password: "Pedro123%$#",
		},
	});

	expect(response.status()).not.toBe(200);
});

test("buscar posts retorna lista", async ({ request }) => {
	const response = await request.get("http://localhost:8080/posts");

	expect(response.ok()).toBeTruthy();
});
