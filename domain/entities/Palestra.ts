export interface Palestra {
  id: string | number;
  titulo: string;
  palestrante: string;
  dia: number;
  inicio: string; // Formato "HH:MM", ex: "09:00"
  fim: string;    // Formato "HH:MM", ex: "10:00"
}
