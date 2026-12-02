import { ArrowRight, ExternalLink, FileUp, Headphones, ListChecks } from 'lucide-react';
import { NOTEBOOKLM_STEPS } from '../../data/slidesData';

const STEP_ICONS = [FileUp, ListChecks, Headphones];

export function Slide05NotebookLM() {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 md:px-10 py-4">
      <div className="rounded-2xl bg-[#172554] text-white p-6 md:p-8 mb-6 shadow-md">
        <span className="inline-block rounded-md bg-[#D4EB68] text-[#172554] px-2.5 py-0.5 text-xs font-bold tracking-wide mb-2.5">
          Bloque 2 · Demo en vivo
        </span>
        <h2 className="font-display text-2xl md:text-4xl font-bold text-white tracking-tight [text-wrap:balance] max-w-4xl">
          DEMO: Convierte tus guías en un{' '}
          <span className="italic font-semibold text-[#D4EB68]">asistente de estudio</span> con
          NotebookLM
        </h2>
      </div>

      {/* Visual Step-by-Step */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
        {NOTEBOOKLM_STEPS.map((item, idx) => {
          const Icon = STEP_ICONS[idx] ?? FileUp;
          const isMiddle = idx === 1;
          return (
            <div
              key={item.step}
              className="relative flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between gap-4 mb-5">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center border ${
                    isMiddle
                      ? 'bg-[#7546C8]/10 border-[#7546C8]/25 text-[#7546C8]'
                      : 'bg-[#2457FF]/10 border-[#2457FF]/25 text-[#2457FF]'
                  }`}
                >
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <span className="font-mono text-2xl font-bold text-slate-300 tabular-nums">
                  {item.step}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-[#172554] mb-2.5">
                {item.title}
              </h3>

              <p className="text-sm md:text-[15px] leading-relaxed text-slate-600">
                {item.description}
              </p>

              {idx < NOTEBOOKLM_STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-[#172554] border-2 border-[#F7F8FC] items-center justify-center text-[#D4EB68] shadow-sm"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Prominent Button to NotebookLM */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-sm">
        <div>
          <p className="font-display text-lg font-bold text-[#172554]">
            Explora la herramienta en vivo
          </p>
          <p className="text-sm text-slate-600 mt-0.5">
            Abre NotebookLM en una pestaña nueva para cargar tu primer PDF o guía docente.
          </p>
        </div>

        <a
          href="https://notebooklm.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#2457FF] hover:bg-[#1B46D9] text-white font-semibold text-sm md:text-base shadow-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457FF]"
        >
          <span>Abrir NotebookLM</span>
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
