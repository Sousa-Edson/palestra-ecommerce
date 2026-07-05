import { describe, it, expect } from "vitest";
import { ValidadorConflito } from "../domain/services/ValidadorConflito";
import { Palestra } from "../domain/entities/Palestra";

describe("ValidadorConflito", () => {
  it("deve detectar conflito de horários sobrepostos", () => {
    const p1: Palestra = { id: 1, titulo: "React", palestrante: "A", dia: 1, inicio: "09:00", fim: "11:00" };
    const p2: Palestra = { id: 2, titulo: "Docker", palestrante: "B", dia: 1, inicio: "10:00", fim: "11:30" };
    expect(ValidadorConflito.temConflito(p1, p2)).toBe(true);
  });

  it("não deve detectar conflito se for em dias diferentes", () => {
    const p1: Palestra = { id: 1, titulo: "React", palestrante: "A", dia: 1, inicio: "09:00", fim: "11:00" };
    const p2: Palestra = { id: 2, titulo: "Docker", palestrante: "B", dia: 2, inicio: "10:00", fim: "11:30" };
    expect(ValidadorConflito.temConflito(p1, p2)).toBe(false);
  });

  it("não deve detectar conflito se uma palestra terminar exatamente quando a outra começa", () => {
    const p1: Palestra = { id: 1, titulo: "React", palestrante: "A", dia: 1, inicio: "09:00", fim: "10:00" };
    const p2: Palestra = { id: 2, titulo: "Docker", palestrante: "B", dia: 1, inicio: "10:00", fim: "11:00" };
    expect(ValidadorConflito.temConflito(p1, p2)).toBe(false);
  });

  it("não deve considerar conflito se for a mesma palestra comparada consigo mesma (por ID)", () => {
    const p1: Palestra = { id: 1, titulo: "React", palestrante: "A", dia: 1, inicio: "09:00", fim: "10:00" };
    expect(ValidadorConflito.temConflito(p1, p1)).toBe(false);
  });
});
