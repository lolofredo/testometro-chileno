import { getTestBySlug } from "@/data/tests";

// Test destacado: el Cuicómetro, el más jugado lejos (al 2026-12-10, 490 de
// 945 tests empezados en Supabase, el 81% lo termina y trae 116 de los 180
// clics de Google de los últimos 28 días). Decisión de Juan del 2026-12-10:
// destacar el que mejor funciona y no el más nuevo; la etiqueta "Nuevo" del
// catálogo sigue saliendo como chip en su tarjeta. Para cambiarlo, cambiar
// el slug aquí (y el texto de la etiqueta).
export const featuredSlug = "cuicometro";
export const featuredBadge = "El más jugado";

export function getFeaturedTest() {
  return getTestBySlug(featuredSlug) ?? getTestBySlug("cuicometro")!;
}
