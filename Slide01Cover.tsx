import { ArrowRight } from 'lucide-react';
import { TALK_BLOCKS } from '../../data/slidesData';
import { BrandLogoSlot } from '../BrandLogoSlot';

interface Slide01CoverProps {
  onGoToSlide: (index: number) => void;
}

export function Slide01Cover({ onGoToSlide }: Slide01CoverProps) {
  const blockTargetSlides = [2, 4, 5];

  return (
    <section className="w-full max-w-6xl mx-auto px-6 md:px-10 py-6 flex flex-col justify-center">
      <div className="relative rounded-3xl bg-[#172554] text-white p-8 md:p-14 shadow-2xl overflow-hidden border border-[#172554]">
        {/* Subtle brand glow accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-28 w-80 h-80 rounded-full bg-[#2457FF]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#7546C8]/25 blur-3xl"
        />

        <div className="relative z-10 max-w-4xl">
          {/* Logo slot for dark background + workshop tag */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-white/12">
            <BrandLogoSlot variant="dark" size="lg" />

            <span className="inline-block rounded-md bg-[#D4EB68] text-[#172554] px-3 py-1 text-xs md:text-sm font-bold tracking-wide">
              Taller práctico · Duración: 15 minutos
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.1] [text-wrap:balance] mb-5">
            Herramientas de IA{' '}
            <span className="italic font-semibold text-[#D4EB68]">para docentes</span>
          </h1>

          <p className="text-lg md:text-2xl text-slate-200 leading-relaxed max-w-3xl mb-10">
            Del prompt a la creación de recursos interactivos en 15 minutos
          </p>

          {/* 3 Talk Blocks */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            {TALK_BLOCKS.map((block, idx) => (
              <button
                key={block}
                type="button"
                onClick={() => onGoToSlide(blockTargetSlides[idx])}
                className="group text-left rounded-xl border border-white/15 bg-[#1F316E]/75 hover:bg-[#243980] hover:border-[#D4EB68]/70 p-5 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4EB68]"
              >
                <span className="inline-block font-mono text-xs font-bold text-[#D4EB68] mb-2">
                  Bloque 0{idx + 1}
                </span>
                <span className="flex items-center justify-between gap-2 font-display text-base md:text-lg font-bold text-white">
                  <span>{block}</span>
                  <ArrowRight
                    className="w-4 h-4 text-slate-300 group-hover:text-[#D4EB68] group-hover:translate-x-0.5 transition-all shrink-0"
                    aria-hidden="true"
                  />
                </span>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onGoToSlide(1)}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#2457FF] hover:bg-[#1B46D9] text-white font-semibold text-base shadow-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4EB68]"
            >
              <span>Comenzar presentación</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <span className="text-sm text-slate-300">
              Navega con las flechas ← → del teclado
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
