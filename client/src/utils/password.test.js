import { isPasswordValid } from "./password";

describe("Senha 8 caracteres", () => {
  it("deve aceitar senha com exatamente 8 caracteres", () => {
    expect(
      isPasswordValid("Abc123@#")
    ).toBe(true);
  });
});