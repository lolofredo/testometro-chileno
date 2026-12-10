import type { QuestionFormat } from "@/lib/review-mode";
import type { TestDefinition } from "@/lib/tests/types";
import { canWriteData } from "@/lib/data-writes";
import { getAnalyticsClient } from "./events";

// Avance anónimo por pregunta, solo como contadores (ver supabase/progress.sql).
// La primera vez que alguien responde una pregunta se manda el test, su
// versión, el formato, la posición de la pregunta (desde 1) y, en el formato
// "una", cuántos milisegundos tardó. La base solo suma; no guarda ninguna
// fila por persona. Si Supabase falla, se pierde sin afectar el sitio.

export function questionPosition(test: TestDefinition, questionOrder: number) {
  const index = test.questions.findIndex((question) => question.displayOrder === questionOrder);
  return index === -1 ? null : index + 1;
}

export function recordQuestionAnswered(
  test: TestDefinition,
  format: QuestionFormat,
  questionOrder: number,
  ms: number | null
) {
  if (!canWriteData()) return;
  const position = questionPosition(test, questionOrder);
  if (position === null) return;
  const supabase = getAnalyticsClient();
  if (!supabase) return;

  void supabase
    .rpc("record_question", {
      p_test_slug: test.slug,
      p_test_version: test.version,
      p_format: format,
      p_question: position,
      p_ms: ms === null ? null : Math.round(ms)
    })
    .then(({ error }) => {
      if (error) console.warn("Could not record question", error.message);
    });
}
