import { Palestra } from "../../domain/entities/Palestra";

export class RemoverPalestra {
  /**
   * Executa o caso de uso de remover uma palestra do carrinho pelo ID.
   */
  public execute(palestraId: string | number, itensAtuais: Palestra[]): Palestra[] {
    return itensAtuais.filter((item) => item.id !== palestraId);
  }
}
