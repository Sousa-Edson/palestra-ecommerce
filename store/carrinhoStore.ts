import { create } from "zustand";
import { Palestra } from "../domain/entities/Palestra";
import { AdicionarPalestra } from "../application/useCases/AdicionarPalestra";
import { RemoverPalestra } from "../application/useCases/RemoverPalestra";

interface CarrinhoState {
  itens: Palestra[];
  adicionarPalestra: (palestra: Palestra) => void;
  removerPalestra: (palestraId: string | number) => void;
  limparCarrinho: () => void;
}

const adicionarUseCase = new AdicionarPalestra();
const removerUseCase = new RemoverPalestra();

export const useCarrinhoStore = create<CarrinhoState>((set) => ({
  itens: [],

  adicionarPalestra: (palestra) => {
    let errorToThrow: any = null;
    
    set((state) => {
      try {
        const novosItens = adicionarUseCase.execute(palestra, state.itens);
        return { itens: novosItens };
      } catch (err) {
        errorToThrow = err;
        return state; // Mantém o estado atual sem alterações
      }
    });

    if (errorToThrow) {
      throw errorToThrow;
    }
  },

  removerPalestra: (palestraId) => {
    set((state) => {
      const novosItens = removerUseCase.execute(palestraId, state.itens);
      return { itens: novosItens };
    });
  },

  limparCarrinho: () => set({ itens: [] }),
}));
