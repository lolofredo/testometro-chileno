"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { TestCardData } from "@/lib/tests/cards";
import { getCompletedTestSlugs } from "@/lib/tests/storage";
import { testThemeStyle } from "@/lib/tests/theme";
import { featuredBadge, featuredSlug } from "@/lib/tests/featured";

function useCompletedSlugs() {
  const [done, setDone] = useState<Set<string> | null>(null);
  useEffect(() => {
    setDone(getCompletedTestSlugs());
  }, []);
  return done;
}

function ActionLabel({ done }: { done: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[13px] font-black uppercase tracking-[0.03em]">
      {done ? "Repetir" : "Empezar"}
      <ArrowRight aria-hidden="true" size={16} strokeWidth={2.8} />
    </span>
  );
}

function DoneStamp() {
  return (
    <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-ink px-2 py-1 text-[10px] font-black uppercase tracking-[0.05em] text-paper">
      <Check aria-hidden="true" size={12} strokeWidth={3} />
      Hecho
    </span>
  );
}

// Etiqueta chica de las tarjetas de la home ("Nuevo" o "Hecho").
function TileTag({ children, accent = false }: { children: string; accent?: boolean }) {
  return (
    <span
      className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-[0.05em] ${
        accent ? "bg-ink text-paper" : "bg-ink/10 text-ink"
      }`}
    >
      {children}
    </span>
  );
}

// Tarjetas de la home, sin el destacado (que va al lado en grande): fondo
// blanco con borde y una franja gris, sin el color del test (el color queda
// para el destacado y para el modo juego), para que se vean sobrias y quepan
// todas en la primera pantalla. Toda la
// tarjeta es el link. Con un número impar de tests, la última va a lo ancho.
export function TestTiles({ cards, featuredSlug }: { cards: TestCardData[]; featuredSlug?: string }) {
  const done = useCompletedSlugs();
  const shown = cards.filter((card) => card.slug !== featuredSlug);

  return (
    <div className="grid h-full grid-cols-1 gap-2.5 min-[360px]:grid-cols-2 lg:gap-4">
      {shown.map((card, index) => {
        const isDone = Boolean(done?.has(card.slug));
        const wide = shown.length % 2 === 1 && index === shown.length - 1;
        return (
          <Link
            className={`home-tile focus-ring relative flex min-h-[92px] flex-col justify-between gap-2 overflow-hidden rounded-xl border border-ink/15 bg-white p-3 pl-3.5 text-ink transition duration-200 ease-out hover:-translate-y-1 hover:shadow-[0_10px_24px_-10px_rgba(23,18,15,0.35)] hover:border-ink/40 lg:min-h-0 lg:p-5 lg:pl-6 ${
              wide ? "min-[360px]:col-span-2" : ""
            }`}
            href={card.href}
            key={card.slug}
            style={testThemeStyle(card.slug)}
          >
            <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-ink/15 lg:w-1.5" />
            <h3 className="[container-type:inline-size]">
              <span className="display block text-[clamp(12px,9.5cqi,22px)] leading-tight">{card.title}</span>
              <span className="mt-1 block text-[12.5px] font-bold leading-snug text-ink/75 lg:text-[15px]">{card.headline}</span>
            </h3>
            <p className="flex items-center justify-between gap-2 text-[12px] font-bold text-muted lg:text-[13px]">
              <span className="min-w-0 truncate">{card.durationLabel}</span>
              {isDone ? (
                <TileTag>Hecho</TileTag>
              ) : card.label === "Nuevo" ? (
                <TileTag accent>Nuevo</TileTag>
              ) : (
                <ArrowRight aria-hidden="true" className="shrink-0 text-ink" size={16} strokeWidth={2.8} />
              )}
            </p>
          </Link>
        );
      })}
    </div>
  );
}

// Filas del catálogo: misma familia que las tarjetas de la home (blancas, con
// borde y franja gris). El destacado lleva el borde del color del test.
export function TestRows({ cards }: { cards: TestCardData[] }) {
  const done = useCompletedSlugs();

  return (
    <div className="grid gap-3 md:grid-cols-2 md:gap-4">
      {cards.map((card) => {
        const isDone = Boolean(done?.has(card.slug));
        const featured = card.slug === featuredSlug;
        return (
          <Link
            className={`focus-ring relative flex items-end justify-between gap-3 overflow-hidden rounded-2xl bg-white p-4 pl-5 text-ink transition duration-200 ease-out hover:-translate-y-1 hover:shadow-[0_10px_24px_-10px_rgba(23,18,15,0.35)] sm:p-5 sm:pl-6 ${
              featured ? "border-[3px] border-test" : "border border-ink/15 hover:border-ink/40"
            }`}
            href={card.href}
            key={card.slug}
            style={testThemeStyle(card.slug)}
          >
            {featured ? null : <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-ink/15" />}
            {isDone ? <DoneStamp /> : null}
            <div className="min-w-0 flex-1">
              <h2 className={`[container-type:inline-size] ${isDone ? "pr-16" : ""}`}>
                <span className="display block text-[clamp(16px,9.5cqi,26px)]">{card.title}</span>
                <span className="mt-1 block text-[14px] font-extrabold text-ink/80 sm:text-base">{card.headline}</span>
                <span className="mt-1 block text-[13px] font-bold text-muted">
                  {card.durationLabel}
                  {featured ? ` · ${featuredBadge}` : card.label === "Nuevo" ? " · Nuevo" : ""}
                </span>
              </h2>
            </div>
            <span className="shrink-0">
              <ActionLabel done={isDone} />
            </span>
          </Link>
        );
      })}
    </div>
  );
}
