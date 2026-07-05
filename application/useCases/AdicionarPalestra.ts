import { Palestra } from "../../domain/entities/Palestra";
import { ValidadorConflito } from "../../domain/services/ValidadorConflito";
import { CarrinhoCheioError } from "../../domain/errors/CarrinhoCheioError";
import { ConflitoHorarioError } from "../../domain/errors/ConflitoHorarioError";

export class AdicionarPalestra {
  /**
   * Executa o caso de uso de adicionar uma palestra ao carrinho.
   * Lança erros de domínio se violar as regras de negócios.
   */
  public execute(palestra: Palestra, itensAtuais: Palestra[]): Palestra[] {
    // Validação 1: Capacidade do carrinho (máximo 5 palestras)
    if (itensAtuais.length >= 5) {
      throw new CarrinhoCheioError();
    }

    // Validação 2: Conflito de horários no mesmo dia
    for (const item of itensAtuais) {
      if (ValidadorConflito.temConflito(palestra, item)) {
        throw new ConflitoHorarioError(item);
      }
    }

    // Adiciona o item caso passe em todas as validações
    return [...itensAtuais, palestra];
  }
}
