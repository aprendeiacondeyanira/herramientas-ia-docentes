import { ExternalLink } from 'lucide-react';
import { SIMULATOR_TEMPLATE_PROMPT } from '../../data/slidesData';
import { CopyPromptBox } from '../CopyPromptBox';

export function Slide06SimulatorTemplate() {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 md:px-10 py-4">
      <div className="mb-5">
        <span className="inline-block rounded-md bg-[#D4EB68] text-[#172554] px-2.5 py-0.5 text-xs font-bold tracking-wide mb-2">
          Bloque 3 · ¡Manos a la obra!
        </span>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-[#172554] tracking-tight [text-wrap:balance] mb-2">
          Crea tu propio simulador{' '}
          <span className="italic text-[#2457FF]">con un prompt</span>
        </h2>
        <p className="text-base md:text-lg text-slate-700">
          Copia esta plantilla, cámbiale el tema y pégala en Google AI Studio:
        </p>
      </div>

      <div className="mb-5">
        <CopyPromptBox
          text={SIMULATOR_TEMPLATE_PROMPT}
          buttonLabel="Copiar"
          scrollable
          maxHeightClass="max-h-[39vh]"
          headerNote="Plantilla reutilizable de simulador educativo (HTML único)"
        />
      </div>

      {/* Bottom card with link to Google AI Studio */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div>
          <p className="font-display text-base md:text-lg font-bold text-[#172554]">
            ¿Listo para generar tu primer simulador?
          </p>
          <p className="text-sm text-slate-600">
            Abre Google AI Studio, pega la plantilla y reemplaza el tema entre corchetes.
          </p>
        </div>

        <a
          href="https://aistudio.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#2457FF] hover:bg-[#1B46D9] text-white font-semibold text-sm md:text-base shadow-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457FF]"
        >
          <span>Ir a Google AI Studio</span>
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
