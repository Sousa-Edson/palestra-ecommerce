import { describe, it, expect } from "vitest";
import { AdicionarPalestra } from "../application/useCases/AdicionarPalestra";
import { RemoverPalestra } from "../application/useCases/RemoverPalestra";
import { Palestra } from "../domain/entities/Palestra";
import { CarrinhoCheioError } from "../domain/errors/CarrinhoCheioError";
import { ConflitoHorarioError } from "../domain/errors/ConflitoHorarioError";

describe("Carrinho Use Cases", () => {
  const adicionarUseCase = new AdicionarPalestra();
  const removerUseCase = new RemoverPalestra();

  it("deve adicionar uma palestra com sucesso", () => {
    const palestra: Palestra = { id: 1, titulo: "React", palestrante: "A", dia: 1, inicio: "09:00", fim: "10:00" };
    const itens = adicionarUseCase.execute(palestra, []);
    expect(itens).toHaveLength(1);
    expect(itens[0]).toBe(palestra);
  });

  it("deve falhar ao tentar adicionar palestra com conflito de horário", () => {
    const p1: Palestra = { id: 1, titulo: "React", palestrante: "A", dia: 1, inicio: "09:00", fim: "11:00" };
    const p2: Palestra = { id: 2, titulo: "Docker", palestrante: "B", dia: 1, inicio: "10:00", fim: "12:00" };
    expect(() => adicionarUseCase.execute(p2, [p1])).toThrow(ConflitoHorarioError);
  });

  it("deve falhar ao tentar adicionar mais do que 5 palestras", () => {
    const palestras: Palestra[] = [
      { id: 1, titulo: "P1", palestrante: "A", dia: 1, inicio: "09:00", fim: "10:00" },
      { id: 2, titulo: "P2", palestrante: "B", dia: 1, inicio: "10:00", fim: "11:00" },
      { id: 3, titulo: "P3", palestrante: "C", dia: 1, inicio: "11:00", fim: "12:00" },
      { id: 4, titulo: "P4", palestrante: "D", dia: 1, inicio: "13:00", fim: "14:00" },
      { id: 5, titulo: "P5", palestrante: "E", dia: 1, inicio: "14:00", fim: "15:00" },
    ];
    const nova: Palestra = { id: 6, titulo: "P6", palestrante: "F", dia: 1, inicio: "15:00", fim: "16:00" };
    expect(() => adicionarUseCase.execute(nova, palestras)).toThrow(CarrinhoCheioError);
  });

  it("deve remover uma palestra com sucesso", () => {
    const p1: Palestra = { id: 1, titulo: "P1", palestrante: "A", dia: 1, inicio: "09:00", fim: "10:00" };
    const p2: Palestra = { id: 2, titulo: "P2", palestrante: "B", dia: 1, inicio: "10:00", fim: "11:00" };
    const itens = removerUseCase.execute(1, [p1, p2]);
    expect(itens).toHaveLength(1);
    expect(itens[0].id).toBe(2);
  });
});
