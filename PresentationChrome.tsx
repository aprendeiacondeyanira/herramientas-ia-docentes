import { ChevronLeft, ChevronRight, Maximize2, Minimize2 } from 'lucide-react';
import { SLIDES_META } from '../data/slidesData';
import { BrandLogoSlot } from './BrandLogoSlot';

interface TopBarProps {
  onGoToSlide: (index: number) => void;
}

export function TopBar({ onGoToSlide }: TopBarProps) {
  return (
    <header className="fixed top-0 inset-x-0 z-40 h-16 md:h-[72px] px-5 md:px-10 flex items-center justify-between gap-6 bg-white/95 backdrop-blur-md border-b border-slate-200/90">
      <div className="flex items-center gap-4 min-w-0">
        <BrandLogoSlot variant="light" size="sm" onLogoClick={() => onGoToSlide(0)} />

        <span aria-hidden="true" className="hidden lg:inline text-slate-300">
          |
        </span>

        <button
          type="button"
          onClick={() => onGoToSlide(0)}
          className="hidden lg:inline-block text-left font-display text-sm md:text-base font-bold text-[#172554] hover:text-[#2457FF] transition-colors whitespace-nowrap truncate cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457FF]"
        >
          Herramientas de IA para docentes
        </button>
      </div>

      <div className="flex items-center gap-3 text-xs md:text-sm font-medium whitespace-nowrap shrink-0">
        <span className="font-semibold text-[#7546C8]">Presentación Interactiva</span>
        <span aria-hidden="true" className="text-slate-300">
          ·
        </span>
        <span className="text-slate-600 tabular-nums">15 min</span>
      </div>
    </header>
  );
}

interface BottomBarProps {
  currentIndex: number;
  totalSlides: number;
  isFullscreen: boolean;
  onPrev: () => void;
  onNext: () => void;
  onGoToSlide: (index: number) => void;
  onToggleFullscreen: () => void;
}

export function BottomBar({
  currentIndex,
  totalSlides,
  isFullscreen,
  onPrev,
  onNext,
  onGoToSlide,
  onToggleFullscreen,
}: BottomBarProps) {
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === totalSlides - 1;

  return (
    <footer className="fixed bottom-0 inset-x-0 z-40 h-16 px-4 md:px-10 flex items-center justify-between gap-4 bg-white/95 backdrop-blur-md border-t border-slate-200/90">
      {/* Slide Counter & Current Title */}
      <div className="flex items-center gap-3 min-w-0">
        <span className="font-mono text-sm font-semibold text-[#172554] tabular-nums whitespace-nowrap shrink-0">
          {currentIndex + 1} / {totalSlides}
        </span>
        <span aria-hidden="true" className="hidden sm:inline text-slate-300">
          /
        </span>
        <span className="hidden sm:inline text-sm font-medium text-slate-600 truncate max-w-[200px] md:max-w-xs">
          {SLIDES_META[currentIndex]?.shortTitle}
        </span>
      </div>

      {/* Clickable Progress Dots */}
      <nav
        aria-label="Progreso de diapositivas"
        className="hidden md:flex items-center gap-1.5"
      >
        {SLIDES_META.map((slide, idx) => {
          const active = idx === currentIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => onGoToSlide(idx)}
              title={`${slide.id}. ${slide.shortTitle}`}
              aria-label={`Ir a lámina ${slide.id}: ${slide.shortTitle}`}
              aria-current={active ? 'step' : undefined}
              className="group p-2 flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457FF] rounded-full"
            >
              <span
                className={`block rounded-full transition-all duration-200 ${
                  active
                    ? 'w-7 h-2.5 bg-[#2457FF]'
                    : 'w-2.5 h-2.5 bg-slate-300 group-hover:bg-[#7546C8]'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Controls: Fullscreen, Prev, Next */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onToggleFullscreen}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs md:text-sm font-medium text-[#172554] bg-[#F7F8FC] hover:bg-slate-100 border border-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457FF]"
        >
          {isFullscreen ? (
            <Minimize2 className="w-4 h-4 text-[#2457FF]" aria-hidden="true" />
          ) : (
            <Maximize2 className="w-4 h-4 text-[#2457FF]" aria-hidden="true" />
          )}
          <span className="hidden sm:inline">
            {isFullscreen ? 'Salir de Pantalla Completa' : 'Pantalla Completa'}
          </span>
        </button>

        <button
          type="button"
          onClick={onPrev}
          disabled={isFirst}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs md:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed bg-white hover:bg-slate-50 text-[#172554] border border-slate-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457FF]"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          <span>Anterior</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={isLast}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs md:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed bg-[#2457FF] hover:bg-[#1B46D9] text-white shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457FF]"
        >
          <span>Siguiente</span>
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
