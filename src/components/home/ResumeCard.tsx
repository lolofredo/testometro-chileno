"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getActiveSessionId, getStoredSession } from "@/lib/tests/storage";
import { testThemeStyle } from "@/lib/tests/theme";

type ResumeTest = { slug: string; title: string; questionCount: number };
type Resume = { slug: string; title: string; href: string; answered: number; position: number; total: number };

// "Sigue donde quedaste": el test a medias más reciente de este celular.
function findResume(tests: ResumeTest[]): Resume | null {
  let best: (Resume & { updatedAt: string }) | null = null;
  try {
    for (const test of tests) {
      const sessionId = getActiveSessionId(test.slug);
      const session = sessionId ? getStoredSession(sessionId) : null;
      if (!session || session.completedAt) continue;
      const answered = Object.keys(session.answers).length;
      if (answered === 0) continue;
      if (best && best.updatedAt >= session.updatedAt) continue;
      best = {
        slug: test.slug,
        title: test.title,
        href: `/tests/${test.slug}/play?session=${session.sessionId}`,
        answered,
        position: Math.min(answered + 1, test.questionCount),
        total: test.questionCount,
        updatedAt: session.updatedAt
      };
    }
  } catch {
    return null;
  }
  return best;
}

// Tarjeta delgada en azul petróleo (como el encabezado), con una barra de
// avance en el color del test y el botón "Seguir" en amarillo. Elegida por
// Juan el 2026-12-10. Solo aparece si hay un test a medias en este celular.
export function ResumeCard({ tests }: { tests: ResumeTest[] }) {
  const [resume, setResume] = useState<Resume | null>(null);

  useEffect(() => {
    setResume(findResume(tests));
  }, [tests]);

  if (!resume) return null;

  const progress = Math.min(1, resume.answered / Math.max(1, resume.total));

  return (
    <Link
      className="resume-card focus-ring group flex items-center gap-3 rounded-xl bg-petrol py-2.5 pl-4 pr-2.5 text-paper transition hover:-translate-y-0.5"
      href={resume.href}
      style={testThemeStyle(resume.slug)}
    >
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-black uppercase tracking-[0.08em] text-paper/70">Sigue donde quedaste</p>
        <p className="flex items-baseline justify-between gap-2">
          <span className="truncate text-sm font-extrabold">{resume.title}</span>
          <span className="shrink-0 text-[12px] font-bold text-paper/70">
            {resume.position} de {resume.total}
          </span>
        </p>
        <span aria-hidden="true" className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-paper/20">
          <span className="resume-bar block h-full rounded-full bg-test" style={{ width: `${progress * 100}%` }} />
        </span>
      </div>
      <span className="resume-cta inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg bg-mustard px-3.5 text-[13px] font-black uppercase tracking-[0.03em] text-ink">
        Seguir
        <ArrowRight aria-hidden="true" size={15} strokeWidth={2.8} />
      </span>
    </Link>
  );
}
