import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { TestCardData } from "@/lib/tests/cards";
import { featuredBadge, featuredSlug } from "@/lib/tests/featured";
import { testThemeStyle } from "@/lib/tests/theme";

// Destacado de la home: misma familia que las tarjetas de abajo (fondo
// blanco), pero más grande y con un borde completo, la etiqueta y el botón
// "Empezar" en el color del test. Es lo único de color en la primera
// pantalla (decisión de Juan del 2026-12-10: menos carga de color).
export function HomeFeatured({ card }: { card: TestCardData }) {
  const label = card.slug === featuredSlug ? featuredBadge : card.label === "Nuevo" ? "Nuevo" : "Destacado";

  return (
    <article
      className="home-featured relative grid h-full content-between gap-2.5 overflow-hidden rounded-[18px] border-[3px] border-test bg-white p-4 text-ink transition duration-200 ease-out hover:-translate-y-1 hover:shadow-[0_14px_30px_-12px_rgba(23,18,15,0.35)] sm:gap-3 sm:p-7 lg:p-8"
      style={testThemeStyle(card.slug)}
    >
      <p className="flex items-center gap-2">
        <span className="rounded-full bg-test px-2.5 py-1 text-[11px] font-black uppercase tracking-[0.06em] text-test-on">
          {label}
        </span>
        <span className="text-[11px] font-black uppercase tracking-[0.09em] text-muted">{card.durationLabel}</span>
      </p>
      <h2 className="[container-type:inline-size]">
        <span className="display block text-[clamp(24px,9.5cqi,56px)]">{card.title}</span>
        <span className="mt-1 block text-[17px] font-extrabold text-ink/80 sm:text-xl lg:text-2xl">{card.headline}</span>
      </h2>
      <div className="flex flex-row items-center gap-4 sm:gap-5">
        <Link
          className="home-featured-cta focus-ring flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-test px-6 text-[15px] font-black uppercase tracking-[0.03em] text-test-on shadow-lift transition hover:-translate-y-0.5 sm:min-h-[54px]"
          href={card.startHref}
        >
          Empezar
          <ArrowRight aria-hidden="true" size={18} strokeWidth={2.8} />
        </Link>
        <Link
          className="focus-ring inline-flex min-h-11 items-center justify-center text-[13px] font-black uppercase underline decoration-2 underline-offset-4"
          href={card.rankingHref}
        >
          Ver ranking
        </Link>
      </div>
    </article>
  );
}
