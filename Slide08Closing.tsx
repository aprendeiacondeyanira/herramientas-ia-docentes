import { ArrowRight, ExternalLink, Instagram, QrCode, RotateCcw } from 'lucide-react';

interface Slide08ClosingProps {
  onRestart: () => void;
}

const WHATSAPP_QR_PATH =
  '/assets/aistudio/c_digo_QR_Comunidad_Whastapp__635674db.jpg';

export function Slide08Closing({ onRestart }: Slide08ClosingProps) {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 md:px-10 py-3">
      <div className="relative rounded-3xl bg-[#172554] text-white p-6 md:p-10 shadow-2xl overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-80 h-80 rounded-full bg-[#2457FF]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-0 w-72 h-72 rounded-full bg-[#7546C8]/25 blur-3xl"
        />

        <div className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Left Column: Closing Quote, 3-Step Summary, and 2-Day Challenge Invite */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-5">
              <div>
                <span className="inline-block rounded-md bg-[#D4EB68] text-[#172554] px-3 py-1 text-xs font-bold tracking-wide mb-4">
                  Cierre y próximos pasos
                </span>

                <blockquote className="font-display text-2xl sm:text-3xl md:text-[34px] font-bold text-white leading-[1.2] [text-wrap:balance] mb-4">
                  &ldquo;La IA no reemplaza al docente:{' '}
                  <span className="italic font-semibold text-[#D4EB68]">
                    amplifica su capacidad de diseñar experiencias activas.
                  </span>
                  &rdquo;
                </blockquote>

                <p className="text-sm md:text-[15px] font-medium text-[#D4EB68] bg-[#1F316E]/70 border border-white/12 rounded-xl px-4 py-3 leading-relaxed">
                  1. Estructura tu prompt → 2. Usa fuentes confiables (NotebookLM) → 3. Crea
                  experiencias interactivas (Google AI Studio)
                </p>
              </div>

              {/* Invitation Card: Reto Páginas de Ventas en 2 días con IA */}
              <div className="rounded-2xl border border-[#D4EB68]/40 bg-[#1F316E]/85 p-5 md:p-6 shadow-lg">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="inline-block rounded-md bg-[#7546C8] text-white px-2.5 py-0.5 text-xs font-bold tracking-wide">
                    Próximo paso · Invitación especial
                  </span>
                  <span className="font-mono text-xs text-[#D4EB68]">2 días en vivo</span>
                </div>

                <h3 className="font-display text-xl md:text-2xl font-bold text-white leading-snug mb-2">
                  Reto: Aprende a crear{' '}
                  <span className="italic text-[#D4EB68]">Páginas de Ventas en 2 días con IA</span>
                </h3>

                <p className="text-sm text-slate-200 leading-relaxed mb-4">
                  <strong className="text-[#D4EB68]">Si eres Docente, Médico o emprendedor,</strong>{' '}
                  lleva lo que aprendiste hoy al siguiente nivel y crea tu propia página de ventas
                  profesional paso a paso con herramientas de Inteligencia Artificial.
                </p>

                <div className="rounded-xl bg-[#D4EB68] text-[#172554] px-4 py-3 flex items-center justify-between gap-3 shadow-sm">
                  <p className="text-sm font-bold leading-snug">
                    Entra a mi comunidad en WhatsApp y allí te comparto toda la información
                  </p>
                  <ArrowRight className="w-5 h-5 shrink-0 text-[#172554]" aria-hidden="true" />
                </div>
              </div>
            </div>

            {/* Right Column: WhatsApp Community QR Card */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="flex-1 rounded-2xl bg-white text-[#172554] p-5 flex flex-col items-center justify-between text-center shadow-xl border border-white/20">
                <div className="w-full">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2457FF] mb-1">
                    <QrCode className="w-4 h-4" aria-hidden="true" />
                    <span>Comunidad en WhatsApp</span>
                  </div>
                  <h3 className="font-display text-lg md:text-xl font-bold text-[#172554]">
                    Escanea y sigue aprendiendo
                  </h3>
                </div>

                {/* Framed QR focusing cleanly on the WhatsApp QR card */}
                <div className="my-3 w-full max-w-[260px] aspect-[10/11] rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm">
                  <img
                    src={WHATSAPP_QR_PATH}
                    alt="Código QR de la Comunidad de WhatsApp Aprende IA con Deyanira"
                    className="w-full h-full object-cover object-[50%_50%]"
                  />
                </div>

                <p className="text-xs md:text-sm text-slate-600 leading-snug max-w-xs">
                  Abre la cámara de <strong className="text-[#172554]">WhatsApp</strong> y escanea
                  el código para recibir recursos, prompts y novedades de{' '}
                  <strong className="text-[#7546C8]">Aprende IA con Deyanira</strong>.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Bar inside Closing Card */}
          <div className="mt-6 pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-200">
              <span className="font-display font-bold text-white">Deyanira González</span>
              <span aria-hidden="true" className="text-slate-400">
                ·
              </span>
              <a
                href="https://instagram.com/aprendeiacondeyanira"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 border border-[#D4EB68]/40 font-semibold text-[#D4EB68] hover:text-lime-200 transition-colors"
              >
                <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Instagram: @aprendeiacondeyanira</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <button
              type="button"
              onClick={onRestart}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#2457FF] hover:bg-[#1B46D9] text-white text-sm font-semibold shadow-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4EB68]"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Volver al inicio</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
