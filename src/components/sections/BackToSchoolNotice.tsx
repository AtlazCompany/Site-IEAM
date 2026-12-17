import { useState } from 'react';
import { CalendarDays, Backpack, Sparkles, ArrowRight } from 'lucide-react';
import { Container, Button, Reveal } from '@/components/ui';
import { useEnrollmentModal } from '@/hooks/useEnrollmentModal';
import { BACK_TO_SCHOOL } from '@/constants/schoolCalendar';

/**
 * Aviso de retorno das aulas. Some sozinho depois do primeiro dia de aula,
 * então não precisa ser removido à mão.
 */
export function BackToSchoolNotice() {
  const { openEnrollment } = useEnrollmentModal();
  const [expired] = useState(() => {
    const endOfDay = new Date(BACK_TO_SCHOOL.date);
    endOfDay.setHours(23, 59, 59, 999);
    return Date.now() > endOfDay.getTime();
  });
  if (expired) return null;

  return (
    <section
      aria-labelledby="volta-as-aulas"
      className="relative overflow-hidden border-b border-gold-200/60 bg-gradient-to-br from-gold-50 via-white to-brand-50"
    >
      <div
        className="pointer-events-none absolute -left-16 -top-20 h-64 w-64 rounded-full bg-gold-200/40 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-brand-200/50 blur-3xl"
        aria-hidden="true"
      />
      <Backpack
        className="pointer-events-none absolute -right-6 top-1/2 hidden h-48 w-48 -translate-y-1/2 -rotate-12 text-brand-800/[0.05] lg:block"
        strokeWidth={1.25}
        aria-hidden="true"
      />

      <Container className="relative py-10 sm:py-12">
        <Reveal
          direction="up"
          className="flex flex-col items-center gap-7 text-center sm:flex-row sm:gap-10 sm:text-left"
        >
          <div
            className="relative shrink-0 rotate-[-3deg] overflow-hidden rounded-3xl bg-white shadow-[0_18px_40px_-16px_rgba(23,48,31,0.45)] ring-1 ring-brand-900/10 transition-transform duration-500 motion-safe:hover:rotate-0"
            aria-hidden="true"
          >
            <div className="flex items-center justify-center gap-1.5 bg-brand-800 px-8 py-2 text-gold-200">
              <CalendarDays className="h-3.5 w-3.5" />
              <span className="label-mono text-[11px] tracking-widest">{BACK_TO_SCHOOL.month.toUpperCase()}</span>
            </div>
            <div className="px-8 pb-4 pt-2 text-center">
              <p className="font-display text-7xl font-bold leading-none text-brand-900 sm:text-8xl">
                {BACK_TO_SCHOOL.day}
              </p>
              <p className="label-mono mt-1 text-[11px] text-gold-600">{BACK_TO_SCHOOL.year}</p>
            </div>
          </div>

          <div className="max-w-xl">
            <p className="label-mono inline-flex items-center gap-1.5 text-xs text-gold-600">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Aviso importante
            </p>
            <h2
              id="volta-as-aulas"
              className="mt-2 font-display text-3xl font-semibold leading-tight text-brand-900 sm:text-4xl"
            >
              Volta às aulas: <span className="text-gold-600">25 de janeiro</span>
            </h2>
            <p className="mt-3 text-base text-ink-600 sm:text-lg">
              {BACK_TO_SCHOOL.weekday}, 25 de janeiro de {BACK_TO_SCHOOL.year}. Vamos receber todos os alunos de
              volta para começar o ano letivo com energia, novidades e muita vontade de aprender.
            </p>
          </div>

          <Button
            type="button"
            variant="secondary"
            size="lg"
            className="w-full shrink-0 justify-center sm:ml-auto sm:w-auto"
            icon={<ArrowRight className="h-4 w-4" />}
            onClick={() => openEnrollment({ origin: 'home-aviso-volta-as-aulas' })}
          >
            Matricule-se
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
