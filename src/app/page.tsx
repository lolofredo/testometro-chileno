import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { HomeFeatured } from "@/components/home/HomeFeatured";
import { ResumeCard } from "@/components/home/ResumeCard";
import { TestTiles } from "@/components/home/TestCollection";
import { getOrderedTestCards } from "@/lib/tests/cards";
import { memes } from "@/data/memes";
import { absoluteUrl, siteConfig, siteOgImage } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Testómetro Chileno | Tests chilenos, memes y humor chileno",
  description:
    "Plataforma de tests chilenos, memes chilenos, humor y cultura popular chilena: Rotómetro Original, Rotómetro 2.0, Cuicómetro, Chantómetro, Farandulómetro y nostalgia del Chile actual.",
  alternates: {
    canonical: absoluteUrl("/")
  },
  openGraph: {
    title: "Testómetro Chileno",
    description:
      "Tests chilenos de humor, cultura popular chilena, memes, nostalgia, Rotómetro, Cuicómetro, Chantómetro y Farandulómetro.",
    url: absoluteUrl("/"),
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: "website",
    images: [siteOgImage]
  },
  twitter: {
    card: "summary_large_image",
    title: "Testómetro Chileno",
    description:
      "Tests chilenos, memes chilenos y cultura popular chilena para compartir.",
    images: [siteOgImage.url]
  }
};

export default function HomePage() {
  const cards = getOrderedTestCards();
  const featured = cards[0];
  const resumeTests = cards.map((card) => ({
    slug: card.slug,
    title: card.title,
    questionCount: card.questionCount
  }));
  const featuredMemes = memes.slice(0, 6);

  return (
    <div className="px-4 pb-10 pt-4 sm:px-6 lg:pt-8">
      {/* Primera pantalla: todos los tests a la vista, con el más jugado en
          grande. El h1 es la frase de "tests chilenos de humor" (lo que la
          gente busca); la marca va en el título de la página y en el logo. */}
      <section className="mx-auto max-w-6xl">
        <div className="mb-3 lg:mb-5">
          <p className="text-[11px] font-black uppercase tracking-[0.09em] text-muted lg:text-xs">
            Si no te gusta, anda al Sernac
          </p>
          <div className="display mt-1 text-[24px] sm:text-4xl lg:text-[44px]">
            Responde, comparte y <span className="text-tomato">compárate</span>
          </div>
          <h1 className="mt-1 text-[13px] font-semibold text-muted lg:mt-2 lg:text-base">
            Tests chilenos de humor: ¿flaite o cuico? Aquí no juzgamos (musho).
          </h1>
        </div>

        <div className="mb-3 empty:hidden">
          <ResumeCard tests={resumeTests} />
        </div>

        <div className="grid gap-3 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-4">
          <HomeFeatured card={featured} />
          <TestTiles cards={cards} featuredSlug={featured.slug} />
        </div>

        <div className="mt-1 flex items-center justify-between gap-3 lg:mt-2">
          <Link
            className="focus-ring inline-flex min-h-11 items-center gap-2 text-[13px] font-black uppercase underline decoration-2 underline-offset-4"
            href="/tests"
          >
            Ver todos los tests
            <ArrowRight aria-hidden="true" size={16} strokeWidth={2.8} />
          </Link>
        </div>
      </section>


      <section className="mx-auto mt-12 max-w-6xl">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.09em] text-tomato">Memes del archivo</p>
            <h2 className="display mt-1 text-3xl sm:text-5xl">Cultura para compartir</h2>
          </div>
          <Link
            className="focus-ring inline-flex min-h-11 items-center gap-2 text-[13px] font-black uppercase underline decoration-2 underline-offset-4"
            href="/memes"
          >
            Ver memes
            <ArrowRight aria-hidden="true" size={16} strokeWidth={2.8} />
          </Link>
        </div>

        <Link aria-label="Ver la galería completa de memes" className="focus-ring block rounded-2xl" href="/memes">
          <div className="flex snap-x gap-3 overflow-x-auto pb-2 [-webkit-overflow-scrolling:touch]">
            {featuredMemes.map((meme) => (
              <Image
                alt={meme.alt}
                className="aspect-square w-[72%] shrink-0 snap-start rounded-2xl bg-white object-contain sm:w-[300px] lg:w-[31%]"
                height={900}
                key={meme.slug}
                src={meme.imageSrc}
                width={900}
              />
            ))}
          </div>
        </Link>
      </section>

      <section className="mx-auto mt-12 max-w-6xl">
        <h2 className="mb-2 text-sm font-black uppercase text-ink/60">Sobre el Testómetro</h2>
        <p className="max-w-3xl text-sm font-semibold leading-relaxed text-ink/70">
          El Testómetro es una plataforma de humor chileno y cultura popular chilena, con tests sobre chilenidad, memes, nostalgia, internet antiguo, deporte, farándula, prejuicios sociales y rarezas del Chile actual.
        </p>
      </section>
    </div>
  );
}
