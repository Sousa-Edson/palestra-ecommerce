import { IPalestraRepository } from "../../domain/repositories/IPalestraRepository";
import { Palestra } from "../../domain/entities/Palestra";
import { mockPalestras } from "../mocks/palestras";

export class PalestraRepository implements IPalestraRepository {
  /**
   * Lista todas as palestras disponíveis do mock.
   */
  public async listarTodas(): Promise<Palestra[]> {
    return mockPalestras;
  }

  /**
   * Busca uma palestra específica por ID.
   */
  public async buscarPorId(id: string | number): Promise<Palestra | undefined> {
    const targetId = typeof id === "string" ? Number(id) : id;
    return mockPalestras.find((p) => p.id === targetId);
  }
}
