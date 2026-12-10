"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { trackEvent } from "@/lib/analytics/events";
import { getInvitation } from "@/lib/share/share-copy";
import { getDurationLabel } from "@/lib/tests/duration";
import { testThemeStyle } from "@/lib/tests/theme";
import type { TestDefinition } from "@/lib/tests/types";

// Tarjeta "Siguiente test" del resultado, en el color de ese test: uno que la
// persona no ha hecho.
export function NextTestCard({
  nextTest,
  alreadyDidAll,
  sessionId
}: {
  nextTest: TestDefinition;
  alreadyDidAll: boolean;
  sessionId: string;
}) {
  const invitation = getInvitation(nextTest.slug, nextTest.title);

  return (
    <Link
      className="focus-ring grid gap-2.5 rounded-[18px] border-[3px] border-test bg-white p-4 text-ink transition duration-200 ease-out hover:-translate-y-1 hover:shadow-[0_14px_30px_-12px_rgba(23,18,15,0.35)] sm:p-5"
      href={`/tests/${nextTest.slug}/start`}
      onClick={() => trackEvent("next_test_click", { testSlug: nextTest.slug, sessionId })}
      style={testThemeStyle(nextTest.slug)}
    >
      <span className="text-[11px] font-black uppercase tracking-[0.09em] text-test-text">
        {alreadyDidAll ? "Otro test" : "Siguiente test"}
      </span>
      <span className="display text-[22px] sm:text-3xl">{invitation.question}</span>
      <span className="text-[13px] font-bold">
        {nextTest.title} · {nextTest.questions.length} preguntas · {getDurationLabel(nextTest)}
      </span>
      <span className="inline-flex w-fit items-center gap-1.5 rounded-xl bg-test px-4 py-2.5 text-sm font-black uppercase text-test-on">
        {invitation.cta}
        <ArrowRight aria-hidden="true" size={18} strokeWidth={2.8} />
      </span>
    </Link>
  );
}
