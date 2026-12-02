import { useState } from 'react';
import { BookOpen, Cpu, Eye, LayoutGrid, Sparkles } from 'lucide-react';
import { AI_TOOLS, type AiToolItem } from '../../data/slidesData';

const TOOL_ICONS: Record<string, typeof Sparkles> = {
  gemini: Sparkles,
  notebooklm: BookOpen,
  'gamma-canva': LayoutGrid,
  'ai-studio': Cpu,
};

export function Slide03ToolsMap() {
  const [selectedIds, setSelectedIds] = useState<string[]>(['gemini']);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const toggleCard = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const revealAll = () => {
    if (selectedIds.length === AI_TOOLS.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(AI_TOOLS.map((t) => t.id));
    }
  };

  const allRevealed = selectedIds.length === AI_TOOLS.length;

  return (
    <section className="w-full max-w-6xl mx-auto px-6 md:px-10 py-4">
      <div className="rounded-2xl bg-[#172554] text-white p-6 md:p-8 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 shadow-md">
        <div>
          <span className="inline-block rounded-md bg-[#D4EB68] text-[#172554] px-2.5 py-0.5 text-xs font-bold tracking-wide mb-2.5">
            Bloque 1 · Ecosistema docente
          </span>
          <h2 className="font-display text-2xl md:text-4xl font-bold text-white tracking-tight [text-wrap:balance]">
            Mapa de herramientas de IA{' '}
            <span className="italic font-semibold text-[#D4EB68]">más útiles para docentes</span>
          </h2>
          <p className="text-sm md:text-base text-slate-300 mt-2">
            Haz clic o pasa el cursor sobre cada tarjeta para ver qué es y para qué sirve en clase.
          </p>
        </div>

        <button
          type="button"
          onClick={revealAll}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs md:text-sm font-semibold bg-[#2457FF] hover:bg-[#1B46D9] text-white shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4EB68]"
        >
          <Eye className="w-4 h-4" aria-hidden="true" />
          <span>{allRevealed ? 'Ocultar detalles' : 'Mostrar las 4 tarjetas'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {AI_TOOLS.map((tool: AiToolItem, idx: number) => {
          const isOpen = selectedIds.includes(tool.id) || hoveredId === tool.id;
          const Icon = TOOL_ICONS[tool.id] ?? Sparkles;
          const isPurple = tool.accent === 'violet';

          return (
            <button
              key={tool.id}
              type="button"
              onClick={() => toggleCard(tool.id)}
              onMouseEnter={() => setHoveredId(tool.id)}
              onMouseLeave={() => setHoveredId(null)}
              aria-expanded={isOpen}
              className={`group text-left rounded-2xl p-6 transition-all duration-200 cursor-pointer border bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457FF] ${
                isOpen
                  ? isPurple
                    ? 'border-[#7546C8] shadow-md ring-1 ring-[#7546C8]/20'
                    : 'border-[#2457FF] shadow-md ring-1 ring-[#2457FF]/20'
                  : 'border-slate-200 hover:border-slate-300 shadow-sm'
              }`}
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${
                      isPurple
                        ? 'bg-[#7546C8]/10 border-[#7546C8]/25 text-[#7546C8]'
                        : 'bg-[#2457FF]/10 border-[#2457FF]/25 text-[#2457FF]'
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-0.5">
                      <span className="font-mono font-semibold tabular-nums">0{idx + 1}</span>
                      <span aria-hidden="true">·</span>
                      <span>{tool.tagline}</span>
                    </div>
                    <h3 className="font-display text-xl md:text-2xl font-bold text-[#172554]">
                      {tool.name}
                    </h3>
                  </div>
                </div>

                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-md whitespace-nowrap shrink-0 ${
                    isOpen
                      ? 'bg-[#D4EB68] text-[#172554]'
                      : 'bg-[#F7F8FC] text-slate-500 border border-slate-200'
                  }`}
                >
                  {isOpen ? 'Activo' : 'Explorar'}
                </span>
              </div>

              {isOpen ? (
                <div className="mt-4 pt-4 border-t border-slate-100 space-y-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#2457FF] mb-1">
                      Qué es
                    </p>
                    <p className="text-sm md:text-[15px] leading-relaxed text-slate-700">
                      {tool.whatIs}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#7546C8] mb-1">
                      Para qué sirve en clase
                    </p>
                    <p className="text-sm md:text-[15px] leading-relaxed text-[#172554] font-medium">
                      {tool.classroomUse}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="mt-3 text-sm text-slate-500">
                  Pasa el cursor o haz clic para descubrir qué es y cómo usarla en tu clase.
                </p>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
