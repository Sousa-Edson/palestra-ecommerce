import { Palestra } from "../entities/Palestra";

export interface IPalestraRepository {
  listarTodas(): Promise<Palestra[]>;
  buscarPorId(id: string | number): Promise<Palestra | undefined>;
}
