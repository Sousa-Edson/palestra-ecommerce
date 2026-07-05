"use client"

import React from "react"
import { useCarrinhoStore } from "@/store/carrinhoStore"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Trash2Icon, CalendarIcon, ClockIcon, SparklesIcon } from "lucide-react"
import { toast } from "sonner"
import Link from "next/link"

interface CarrinhoSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const CarrinhoSheet: React.FC<CarrinhoSheetProps> = ({ open, onOpenChange }) => {
  const { itens, removerPalestra, limparCarrinho } = useCarrinhoStore()

  const totalPalestras = itens.length
  const limit = 5

  const handleCheckout = () => {
    toast.success("Agenda confirmada com sucesso!", {
      description: "Seu cronograma de palestras foi reservado no sistema.",
      action: {
        label: "Ver Agenda",
        onClick: () => {
          // Ação extra se necessário
        }
      }
    })
    limparCarrinho()
    onOpenChange(false)
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-md flex flex-col h-full bg-white dark:bg-zinc-950 border-l border-zinc-200 dark:border-zinc-800">
        <SheetHeader className="pb-4 border-b border-zinc-100 dark:border-zinc-900">
          <SheetTitle className="text-xl font-bold flex items-center gap-2 text-zinc-900 dark:text-zinc-50">
            <SparklesIcon className="size-5 text-indigo-500" />
            Minha Agenda
          </SheetTitle>
          <SheetDescription className="text-zinc-500 dark:text-zinc-400">
            Personalize seu cronograma com até 5 palestras.
          </SheetDescription>
        </SheetHeader>

        {/* Progresso do Carrinho */}
        <div className="px-4 py-3 bg-zinc-50 dark:bg-zinc-900/50 rounded-lg mx-4 mt-2 space-y-1.5 border border-zinc-100 dark:border-zinc-800/40">
          <div className="flex justify-between items-center text-xs font-semibold text-zinc-700 dark:text-zinc-300">
            <span>Slots Preenchidos</span>
            <span>{totalPalestras} / {limit} palestras</span>
          </div>
          <div className="w-full h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 rounded-full ${
                totalPalestras === limit
                  ? "bg-amber-500"
                  : totalPalestras > 0
                  ? "bg-gradient-to-r from-violet-500 to-indigo-500"
                  : "bg-transparent"
              }`}
              style={{ width: `${(totalPalestras / limit) * 100}%` }}
            />
          </div>
        </div>

        {/* Lista de Itens */}
        <div className="flex-1 overflow-y-auto px-4 py-2 space-y-4">
          {totalPalestras === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center p-8 space-y-3">
              <div className="size-12 rounded-full bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center text-zinc-400">
                <CalendarIcon className="size-6" />
              </div>
              <div>
                <p className="font-semibold text-zinc-800 dark:text-zinc-200">Sua agenda está vazia</p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  Explore as palestras e adicione-as para construir seu cronograma personalizado.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {itens.map((palestra) => (
                <div
                  key={palestra.id}
                  className="flex items-start justify-between gap-3 p-3 rounded-lg border border-zinc-150 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
                >
                  <div className="min-w-0 space-y-1">
                    <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded">
                      Dia {palestra.dia}
                    </span>
                    <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100 line-clamp-2 mt-1">
                      {palestra.titulo}
                    </h4>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {palestra.palestrante}
                    </p>
                    <div className="flex items-center gap-1.5 text-xs text-zinc-400 mt-1.5">
                      <ClockIcon className="size-3.5" />
                      <span>{palestra.inicio} às {palestra.fim}</span>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-zinc-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-zinc-100 dark:hover:bg-zinc-900/60 shrink-0"
                    onClick={() => {
                      removerPalestra(palestra.id)
                      toast.info("Palestra removida da sua agenda.")
                    }}
                  >
                    <Trash2Icon className="size-4" />
                    <span className="sr-only">Remover</span>
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer com Ações */}
        {totalPalestras > 0 && (
          <SheetFooter className="p-4 border-t border-zinc-100 dark:border-zinc-900 bg-zinc-50/50 dark:bg-zinc-950/50">
            <div className="w-full space-y-2">
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                  onClick={() => {
                    limparCarrinho()
                    toast.info("Sua agenda foi limpa.")
                  }}
                >
                  Limpar Agenda
                </Button>
                <Link href="/carrinho" onClick={() => onOpenChange(false)} className="flex-1">
                  <Button variant="outline" className="w-full">
                    Ver Dashboard
                  </Button>
                </Link>
              </div>
              <Button
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-5"
                onClick={handleCheckout}
              >
                Confirmar Minha Agenda
              </Button>
            </div>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  )
}
