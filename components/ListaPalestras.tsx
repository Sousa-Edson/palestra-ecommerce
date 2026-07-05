import React from "react"
import { Palestra } from "@/domain/entities/Palestra"
import { CardPalestra } from "./CardPalestra"
import { ValidadorConflito } from "@/domain/services/ValidadorConflito"

interface ListaPalestrasProps {
  palestras: Palestra[];
  itensNoCarrinho: Palestra[];
  onAdicionar: (palestra: Palestra) => void;
  onRemover: (id: string | number) => void;
}

export const ListaPalestras: React.FC<ListaPalestrasProps> = ({
  palestras,
  itensNoCarrinho,
  onAdicionar,
  onRemover,
}) => {
  const cartFull = itensNoCarrinho.length >= 5;

  if (palestras.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center border border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl bg-white/50 dark:bg-zinc-900/50">
        <p className="text-zinc-500 dark:text-zinc-400">Nenhuma palestra encontrada para este dia.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {palestras.map((palestra) => {
        const noCarrinho = itensNoCarrinho.some((item) => item.id === palestra.id)
        
        // Verifica se conflita com alguma palestra no carrinho
        const itemConflitante = itensNoCarrinho.find((item) =>
          ValidadorConflito.temConflito(palestra, item)
        )
        const conflita = !!itemConflitante

        return (
          <CardPalestra
            key={palestra.id}
            palestra={palestra}
            noCarrinho={noCarrinho}
            conflita={conflita}
            conflitoCom={itemConflitante?.titulo}
            cartFull={cartFull}
            onAdicionar={onAdicionar}
            onRemover={onRemover}
          />
        )
      })}
    </div>
  )
}
