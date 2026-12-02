import { FULL_ANATOMY_PROMPT, PROMPT_ANATOMY_BLOCKS } from '../../data/slidesData';
import { CopyPromptBox } from '../CopyPromptBox';

export function Slide04PromptAnatomy() {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 md:px-10 py-4">
      <div className="mb-6">
        <span className="inline-block rounded-md bg-[#D4EB68] text-[#172554] px-2.5 py-0.5 text-xs font-bold tracking-wide mb-2">
          Fundamento práctico
        </span>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-[#172554] tracking-tight [text-wrap:balance] mb-2.5">
          ¿Qué es un Prompt y{' '}
          <span className="italic text-[#7546C8]">cuál es su anatomía</span>?
        </h2>
        <p className="text-base md:text-lg text-slate-700 leading-relaxed max-w-4xl">
          Un prompt es la instrucción estructurada que le damos a la IA para obtener un resultado
          pedagógico preciso.
        </p>
      </div>

      {/* 5 Differentiated Visual Blocks */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 mb-6">
        {PROMPT_ANATOMY_BLOCKS.map((block, index) => {
          const isPurple = block.accent === 'violet';
          return (
            <div
              key={block.tag}
              className="flex flex-col rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm"
            >
              <div
                className={`h-1.5 w-full ${
                  isPurple ? 'bg-[#7546C8]' : 'bg-[#2457FF]'
                }`}
              />
              <div className="p-4 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`font-mono text-xs font-bold tracking-wide ${
                      isPurple ? 'text-[#7546C8]' : 'text-[#2457FF]'
                    }`}
                  >
                    {block.tag}
                  </span>
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    0{index + 1}
                  </span>
                </div>
                <p className="text-xs font-medium text-slate-500 mb-2">{block.label}</p>
                <p className="text-sm leading-relaxed text-[#172554] font-medium">
                  &ldquo;{block.content}&rdquo;
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Joined Prompt Box with Copy Complete Button */}
      <CopyPromptBox
        text={FULL_ANATOMY_PROMPT}
        buttonLabel="Copiar prompt completo"
        headerNote="Los 5 bloques integrados en un solo prompt"
      />
    </section>
  );
}
