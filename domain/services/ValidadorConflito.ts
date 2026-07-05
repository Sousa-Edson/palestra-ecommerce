import { Palestra } from "../entities/Palestra";

export class ValidadorConflito {
  private static timeToMinutes(timeStr: string): number {
    const [hours, minutes] = timeStr.split(":").map(Number);
    return hours * 60 + minutes;
  }

  /**
   * Verifica se há conflito de horários entre duas palestras no mesmo dia.
   * Regra matemática: inicioNova < fimExistente && fimNova > inicioExistente
   */
  public static temConflito(nova: Palestra, existente: Palestra): boolean {
    // Se forem em dias diferentes, não há conflito
    if (nova.dia !== existente.dia) {
      return false;
    }

    // Se forem a mesma palestra, não é considerado conflito (é ela mesma)
    if (nova.id === existente.id) {
      return false;
    }

    const inicioNova = this.timeToMinutes(nova.inicio);
    const fimNova = this.timeToMinutes(nova.fim);
    const inicioExistente = this.timeToMinutes(existente.inicio);
    const fimExistente = this.timeToMinutes(existente.fim);

    return inicioNova < fimExistente && fimNova > inicioExistente;
  }
}
