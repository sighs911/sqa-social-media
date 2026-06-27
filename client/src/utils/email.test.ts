import { isEmailValid, getEmailValidationMessage } from "./email";

describe("testes email", () => {
	it("deve aceitar preenchimento de email valido", () => {
		expect(isEmailValid("teste@email.com")).toBe(true);
	});
	it("email deve ter endereço e domínio", () => {
		expect(isEmailValid("@")).toBe(false);
	});
});
