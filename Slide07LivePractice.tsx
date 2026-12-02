import { ExternalLink } from 'lucide-react';
import { PROKARYOTE_TRANSLATION_PROMPT } from '../../data/slidesData';
import { CopyPromptBox } from '../CopyPromptBox';

export function Slide07LivePractice() {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 md:px-10 py-4">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
        <div>
          <span className="inline-block rounded-md bg-[#D4EB68] text-[#172554] px-2.5 py-0.5 text-xs font-bold tracking-wide mb-2">
            Bloque 3 · Práctica en vivo
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#172554] tracking-tight [text-wrap:balance] mb-2">
            Práctica en vivo:{' '}
            <span className="italic text-[#7546C8]">De un prompt a un simulador biológico</span>
          </h2>
          <p className="text-base md:text-lg text-slate-700">
            Copia este prompt y ejecútalo en Google AI Studio para generar el simulador:
          </p>
        </div>

        <a
          href="https://aistudio.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#7546C8] hover:bg-[#6337B3] text-white text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7546C8]"
        >
          <span>Abrir Google AI Studio</span>
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>

      <CopyPromptBox
        text={PROKARYOTE_TRANSLATION_PROMPT}
        buttonLabel="Copiar"
        scrollable
        maxHeightClass="max-h-[48vh]"
        headerNote="Prompt completo · Simulador de Traducción en Procariotes (Iniciación, Elongación y Terminación)"
      />
    </section>
  );
}
