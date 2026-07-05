import { Palestra } from "../entities/Palestra";

export class ConflitoHorarioError extends Error {
  public palestraConflitante: Palestra;

  constructor(palestraConflitante: Palestra) {
    super(
      `Conflito de horário com a palestra: "${palestraConflitante.titulo}" às ${palestraConflitante.inicio} no dia ${palestraConflitante.dia}`
    );
    this.name = "ConflitoHorarioError";
    this.palestraConflitante = palestraConflitante;
    Object.setPrototypeOf(this, ConflitoHorarioError.prototype);
  }
}
