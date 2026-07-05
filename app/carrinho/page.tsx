"use client"

import React from "react"
import { useCarrinhoStore } from "@/store/carrinhoStore"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ArrowLeftIcon, CalendarIcon, ClockIcon, Trash2Icon, PrinterIcon, SparklesIcon, CalendarCheckIcon } from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"

export default function CarrinhoPage() {
  const { itens, removerPalestra, limparCarrinho } = useCarrinhoStore()

  const handleRemover = (id: string | number) => {
    removerPalestra(id)
    toast.info("Palestra removida da sua agenda.")
  }

  // Agrupa e ordena as palestras por dia e horário
  const palestrasAgrupadas = React.useMemo(() => {
    const agrupado: Record<number, typeof itens> = { 1: [], 2: [], 3: [] }
    itens.forEach((p) => {
      if (agrupado[p.dia]) {
        agrupado[p.dia].push(p)
      }
    })

    // Ordena cada dia por horário de início
    Object.keys(agrupado).forEach((diaKey) => {
      const diaNum = Number(diaKey)
      agrupado[diaNum].sort((a, b) => a.inicio.localeCompare(b.inicio))
    })

    return agrupado
  }, [itens])

  const totalPalestas = itens.length

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-zinc-50 to-zinc-100 dark:from-zinc-950 dark:to-zinc-900 transition-colors duration-300 print:bg-white print:text-black">
      {/* Header */}
      <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-xs print:hidden">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <Button variant="ghost" className="text-zinc-600 dark:text-zinc-400">
              <ArrowLeftIcon className="size-4 mr-2" />
              Voltar para Grade
            </Button>
          </Link>

          <h1 className="font-extrabold text-lg text-zinc-900 dark:text-white tracking-tight flex items-center gap-2">
            <CalendarCheckIcon className="size-5 text-indigo-500" />
            Meu Cronograma
          </h1>

          <div className="flex gap-2">
            {totalPalestas > 0 && (
              <>
                <Button variant="outline" size="sm" onClick={handlePrint}>
                  <PrinterIcon className="size-4 mr-2" />
                  Imprimir
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-red-950/30 dark:hover:bg-red-950/20 text-zinc-500"
                  onClick={() => {
                    limparCarrinho()
                    toast.info("Toda a sua agenda foi limpa.")
                  }}
                >
                  Limpar
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        {totalPalestas === 0 ? (
          <Card className="text-center p-12 space-y-6 border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xs">
            <CardHeader className="space-y-3">
              <div className="size-16 rounded-full bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center text-zinc-400 mx-auto">
                <CalendarIcon className="size-8" />
              </div>
              <CardTitle className="text-2xl font-bold">Nenhuma palestra agendada</CardTitle>
              <CardDescription className="max-w-md mx-auto text-zinc-500 dark:text-zinc-400">
                Você ainda não adicionou nenhuma palestra ao seu cronograma. Volte para a página principal para reservar seus horários.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/">
                <Button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold">
                  Explorar Grade de Palestras
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-8">
            {/* Resumo */}
            <div className="flex justify-between items-center bg-indigo-50/50 dark:bg-indigo-950/25 border border-indigo-100/50 dark:border-indigo-900/30 p-4 rounded-xl print:border-zinc-300">
              <div className="space-y-1">
                <h2 className="text-lg font-bold text-indigo-950 dark:text-indigo-200 flex items-center gap-1.5">
                  <SparklesIcon className="size-4 text-indigo-500" />
                  Agenda Confirmada
                </h2>
                <p className="text-xs text-indigo-900/70 dark:text-indigo-400/80">
                  Você escolheu {totalPalestas} das 5 palestras limite.
                </p>
              </div>
              <span className="text-2xl font-black text-indigo-600 dark:text-indigo-400">
                {totalPalestas} / 5
              </span>
            </div>

            {/* Linha do Tempo por Dia */}
            {[1, 2, 3].map((dia) => {
              const palestrasDoDia = palestrasAgrupadas[dia] || []
              if (palestrasDoDia.length === 0) return null

              return (
                <div key={dia} className="space-y-4">
                  <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2 print:border-zinc-300">
                    <span className="text-xs font-black uppercase tracking-widest bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 px-2.5 py-1 rounded">
                      Dia 0{dia}
                    </span>
                    <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      {palestrasDoDia.length} Palestra(s) reservada(s)
                    </span>
                  </div>

                  <div className="space-y-3 relative pl-4 border-l border-indigo-100 dark:border-indigo-950/60 print:border-zinc-200">
                    {palestrasDoDia.map((palestra, index) => (
                      <div
                        key={palestra.id}
                        className="group relative bg-white dark:bg-zinc-950 p-4 rounded-xl border border-zinc-200 dark:border-zinc-850 shadow-xs hover:shadow-md transition-all flex justify-between items-start gap-4 print:border-zinc-300"
                      >
                        {/* Indicador de Timeline Bullet */}
                        <div className="absolute -left-[21px] top-7 size-2.5 rounded-full bg-indigo-600 border border-white dark:border-zinc-950 group-hover:scale-125 transition-transform print:hidden" />

                        <div className="space-y-2 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="inline-flex items-center gap-1 text-xs font-extrabold text-indigo-600 dark:text-indigo-400">
                              <ClockIcon className="size-3.5" />
                              {palestra.inicio} - {palestra.fim}
                            </span>
                            <span className="text-zinc-300 dark:text-zinc-700 font-light">|</span>
                            <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                              Palestrante: {palestra.palestrante}
                            </span>
                          </div>

                          <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 leading-tight">
                            {palestra.titulo}
                          </h3>
                        </div>

                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 shrink-0 print:hidden"
                          onClick={() => handleRemover(palestra.id)}
                        >
                          <Trash2Icon className="size-4" />
                          <span className="sr-only">Remover palestra</span>
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}

            <div className="text-center text-xs text-zinc-400 dark:text-zinc-500 py-6 border-t border-zinc-150 dark:border-zinc-900 border-dashed print:block hidden">
              Tech Summit 2026 • Cronograma de Palestras de E-Commerce
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
