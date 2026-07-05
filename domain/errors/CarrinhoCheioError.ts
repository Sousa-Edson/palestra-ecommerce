export class CarrinhoCheioError extends Error {
  constructor() {
    super("O carrinho pode conter no máximo 5 palestras.");
    this.name = "CarrinhoCheioError";
    // Mantém o stack trace adequado em JS/TS
    Object.setPrototypeOf(this, CarrinhoCheioError.prototype);
  }
}
