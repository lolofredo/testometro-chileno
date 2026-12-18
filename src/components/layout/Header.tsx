import Link from "next/link";
import { Gauge } from "@/components/brand/Gauge";
import { HeaderNav } from "./HeaderNav";

// Encabezado azul petróleo (distinto del fondo claro de la página). En el
// celular solo va el logo, centrado (decisión de Juan del 2026-12-10; Tests y
// Rankings quedan en el pie). Desde 640 px: logo a la izquierda y dos links.
export function Header() {
  return (
    <header className="site-header sticky top-0 z-50 bg-petrol text-paper">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-center gap-3 px-4 sm:box-content sm:justify-between sm:px-6">
        <Link className="focus-ring inline-flex min-w-0 items-center gap-2 rounded-lg" href="/">
          <Gauge size={30} tone="dark" value={0.78} />
          <span className="site-logo-text font-display text-[15px] uppercase leading-none [text-shadow:2px_2px_0_#17120f] sm:text-lg">
            Testómetro <span className="text-mustard">Chileno</span>
          </span>
        </Link>
        <HeaderNav />
      </div>
    </header>
  );
}
