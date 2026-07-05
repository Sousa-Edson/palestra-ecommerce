"use client"

import React, { useEffect, useState } from "react"
import { useCarrinhoStore } from "@/store/carrinhoStore"
import { PalestraRepository } from "@/infrastructure/repository/PalestraRepository"
import { Palestra } from "@/domain/entities/Palestra"
import { ListaPalestras } from "@/components/ListaPalestras"
import { CarrinhoSheet } from "@/components/CarrinhoSheet"
import { Button } from "@/components/ui/button"
import { CalendarRangeIcon, SparklesIcon, CalendarDaysIcon, ListTodoIcon } from "lucide-react"
import { toast } from "sonner"

const repo = new PalestraRepository()

export default function Home() {
  const { itens, adicionarPalestra, removerPalestra } = useCarrinhoStore()
  const [palestras, setPalestras] = useState<Palestra[]>([])
  const [diaAtivo, setDiaAtivo] = useState<number>(1)
  const [carrinhoAberto, setCarrinhoAberto] = useState<boolean>(false)

  // Carrega as palestras do repositório (Infraestrutura)
  useEffect(() => {
    const carregar = async () => {
      const dados = await repo.listarTodas()
      setPalestras(dados)
    }
    carregar()
  }, [])

  const palestrasFiltradas = palestras.filter((p) => p.dia === diaAtivo)

  const handleAdicionar = (palestra: Palestra) => {
    try {
      adicionarPalestra(palestra)
      toast.success("Palestra adicionada!", {
        description: `"${palestra.titulo}" foi salva em sua agenda.`,
      })
    } catch (err: any) {
      toast.error("Não foi possível adicionar", {
        description: err.message || "Erro desconhecido.",
      })
    }
  }

  const handleRemover = (id: string | number) => {
    removerPalestra(id)
    toast.info("Palestra removida da sua agenda.")
  }

  // Títulos descritivos para dar um ar premium
  const getSubtituloDia = (dia: number) => {
    switch (dia) {
      case 1:
        return "Frontend Avançado & Arquitetura de Software"
      case 2:
        return "Inteligência Artificial, Spring Boot & DevOps"
      case 3:
        return "Cloud Native, Mobile & Desenvolvimento Ágil"
      default:
        return "Programação do Evento"
    }
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-zinc-50 to-zinc-100 dark:from-zinc-950 dark:to-zinc-900 transition-colors duration-300">
      {/* Header Fixo */}
      <header className="sticky top-0 z-40 w-full border-b border-zinc-200/80 dark:border-zinc-800/80 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 text-white p-2 rounded-lg shadow-sm">
              <CalendarRangeIcon className="size-5" />
            </div>
            <div>
              <h1 className="font-extrabold text-lg text-zinc-900 dark:text-white tracking-tight flex items-center gap-1.5">
                Tech Summit 2026
                <span className="text-[10px] bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Live
                </span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Indicador de agenda rápida */}
            <div className="hidden md:flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400">
              <ListTodoIcon className="size-4" />
              <span>{itens.length} / 5 Selecionadas</span>
            </div>

            {/* Gatilho do Carrinho */}
            <Button
              onClick={() => setCarrinhoAberto(true)}
              className="relative bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-50 dark:hover:bg-zinc-200 dark:text-zinc-950 font-semibold shadow-xs"
            >
              <CalendarDaysIcon className="size-4 mr-2" />
              Minha Agenda
              {itens.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-indigo-600 text-white text-[10px] font-black size-5 rounded-full flex items-center justify-center border-2 border-white dark:border-zinc-950 animate-bounce">
                  {itens.length}
                </span>
              )}
            </Button>
          </div>
        </div>
      </header>

      {/* Seção Hero */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <section className="text-center max-w-2xl mx-auto space-y-3 py-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 text-xs font-semibold border border-indigo-100 dark:border-indigo-900/30">
            <SparklesIcon className="size-3.5" />
            <span>Monte seu cronograma sem conflito de horários</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Grade de Palestras
          </h2>
          <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400">
            Explore 45 palestras exclusivas em 3 dias. Adicione até 5 eventos à sua agenda e nosso motor avisará se houver qualquer sobreposição de horário.
          </p>
        </section>

        {/* Abas de Navegação (Dias) */}
        <div className="flex flex-col items-center gap-4">
          <div className="bg-zinc-200/60 dark:bg-zinc-900/60 p-1.5 rounded-full flex gap-1 border border-zinc-200 dark:border-zinc-800 backdrop-blur-xs">
            {[1, 2, 3].map((dia) => (
              <button
                key={dia}
                onClick={() => setDiaAtivo(dia)}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 ${
                  diaAtivo === dia
                    ? "bg-white dark:bg-zinc-950 text-indigo-600 dark:text-indigo-400 shadow-md scale-102"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                }`}
              >
                Dia {dia}
              </button>
            ))}
          </div>

          <div className="text-center animate-fadeIn">
            <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-200">
              {getSubtituloDia(diaAtivo)}
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
              15 Palestras • Manhã e Tarde
            </p>
          </div>
        </div>

        {/* Grade de Palestras */}
        <ListaPalestras
          palestras={palestrasFiltradas}
          itensNoCarrinho={itens}
          onAdicionar={handleAdicionar}
          onRemover={handleRemover}
        />
      </main>

      {/* Sidebar do Carrinho */}
      <CarrinhoSheet open={carrinhoAberto} onOpenChange={setCarrinhoAberto} />
    </div>
  )
}
