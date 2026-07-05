"use client"

import React from "react"
import { Palestra } from "@/domain/entities/Palestra"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ClockIcon, UserIcon, AlertTriangleIcon, CheckIcon, Trash2Icon } from "lucide-react"

interface CardPalestraProps {
  palestra: Palestra;
  noCarrinho: boolean;
  conflita: boolean;
  conflitoCom?: string;
  cartFull: boolean;
  onAdicionar: (palestra: Palestra) => void;
  onRemover: (id: string | number) => void;
}

export const CardPalestra: React.FC<CardPalestraProps> = ({
  palestra,
  noCarrinho,
  conflita,
  conflitoCom,
  cartFull,
  onAdicionar,
  onRemover,
}) => {
  // Determina o estado de exibição do card
  let borderClass = "border-zinc-200 dark:border-zinc-800"
  let bgClass = "bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xs"
  
  if (noCarrinho) {
    borderClass = "border-emerald-500 shadow-md ring-1 ring-emerald-500/20"
    bgClass = "bg-emerald-500/5 dark:bg-emerald-500/2"
  } else if (conflita) {
    borderClass = "border-amber-500/60 shadow-sm"
    bgClass = "bg-amber-500/3 dark:bg-amber-500/1"
  }

  return (
    <Card className={`flex flex-col h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 ${borderClass} ${bgClass}`}>
      <CardHeader className="flex-1 pb-3">
        <div className="flex justify-between items-start gap-2 mb-2">
          {/* Badge de Dia */}
          <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
            Dia {palestra.dia}
          </span>
          
          {/* Badges de Status */}
          {noCarrinho && (
            <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
              <CheckIcon className="size-3" /> Na Agenda
            </span>
          )}
          
          {conflita && !noCarrinho && (
            <span className="flex items-center gap-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
              <AlertTriangleIcon className="size-3" /> Conflito
            </span>
          )}
        </div>

        <CardTitle className="text-base font-bold leading-tight text-zinc-900 dark:text-zinc-100 line-clamp-2">
          {palestra.titulo}
        </CardTitle>
      </CardHeader>

      <CardContent className="pb-3 text-sm space-y-2 text-zinc-600 dark:text-zinc-400">
        {/* Palestrante */}
        <div className="flex items-center gap-2">
          <UserIcon className="size-4 text-zinc-400 shrink-0" />
          <span className="truncate font-medium">{palestra.palestrante}</span>
        </div>
        
        {/* Horário */}
        <div className="flex items-center gap-2">
          <ClockIcon className="size-4 text-zinc-400 shrink-0" />
          <span>
            {palestra.inicio} às {palestra.fim}
          </span>
        </div>

        {/* Feedback visual detalhado de conflito */}
        {conflita && !noCarrinho && conflitoCom && (
          <div className="mt-2 text-xs text-amber-600 dark:text-amber-400 bg-amber-500/10 p-2 rounded border border-amber-500/25 flex items-start gap-1.5 animate-fadeIn">
            <AlertTriangleIcon className="size-3.5 mt-0.5 shrink-0" />
            <span>
              Conflita com: <strong className="font-semibold">{conflitoCom}</strong>
            </span>
          </div>
        )}
      </CardContent>

      <CardFooter className="pt-2">
        {noCarrinho ? (
          <Button
            variant="outline"
            className="w-full border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-red-900/30 dark:hover:bg-red-950/20 text-zinc-600 dark:text-zinc-400 transition-all duration-200"
            onClick={() => onRemover(palestra.id)}
          >
            <Trash2Icon className="size-4 mr-2" />
            Remover da Agenda
          </Button>
        ) : conflita ? (
          <Button
            disabled
            variant="secondary"
            className="w-full bg-zinc-100 dark:bg-zinc-900 text-zinc-400 cursor-not-allowed opacity-80"
          >
            <AlertTriangleIcon className="size-4 mr-2" />
            Conflito de Horário
          </Button>
        ) : cartFull ? (
          <Button
            disabled
            variant="secondary"
            className="w-full bg-zinc-100 dark:bg-zinc-900 text-zinc-400 cursor-not-allowed opacity-80"
          >
            Agenda Cheia (Max 5)
          </Button>
        ) : (
          <Button
            className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white shadow-xs hover:shadow-md transition-all duration-200"
            onClick={() => onAdicionar(palestra)}
          >
            Adicionar à Agenda
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}
