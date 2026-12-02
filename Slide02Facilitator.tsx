import { useRef, useState, type ChangeEvent } from 'react';
import { Award, Cpu, ExternalLink, GraduationCap, RefreshCw, RotateCcw } from 'lucide-react';

const PHOTO_STORAGE_KEY = 'deyanira_facilitator_photo_v2';
const DEFAULT_FACILITATOR_PHOTO =
  '/assets/aistudio/Deyanira_Foto_con_lentes_c45b9845.jpeg';

const CREDENTIAL_HIGHLIGHTS = [
  {
    icon: GraduationCap,
    metric: 'PhD · UCV',
    label: 'Magna Cum Laude & Mención Excelencia',
  },
  {
    icon: Award,
    metric: '20 años',
    label: 'Docente e Investigadora · Medicina UCV',
  },
  {
    icon: Cpu,
    metric: 'BioquiBot · IA',
    label: 'Google Cloud Gen AI & Diplomado ULA',
  },
];

export function Slide02Facilitator() {
  const [customPhotoSrc, setCustomPhotoSrc] = useState<string | null>(() => {
    try {
      return window.localStorage.getItem(PHOTO_STORAGE_KEY);
    } catch {
      return null;
    }
  });
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activePhotoSrc = customPhotoSrc ?? DEFAULT_FACILITATOR_PHOTO;

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('Por favor selecciona un archivo de imagen válido.');
      return;
    }

    setUploadError(null);
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : null;
      if (result) {
        setCustomPhotoSrc(result);
        try {
          window.localStorage.setItem(PHOTO_STORAGE_KEY, result);
        } catch {
          // Ignore storage quota errors cleanly
        }
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleRestoreDefault = () => {
    setCustomPhotoSrc(null);
    setUploadError(null);
    try {
      window.localStorage.removeItem(PHOTO_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <section className="w-full max-w-6xl mx-auto px-6 md:px-10 py-3">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
        {/* Left Column */}
        <div className="lg:col-span-8 flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 md:p-8 shadow-sm">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <span className="inline-block rounded-md bg-[#D4EB68] text-[#172554] px-2.5 py-1 text-xs font-bold tracking-[0.14em] uppercase">
                TU FACILITADORA
              </span>
              <span className="text-xs font-semibold text-[#7546C8]">
                Cátedra de Bioquímica · UCV
              </span>
            </div>

            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#172554] tracking-tight [text-wrap:balance] mb-1.5">
              Hola, soy{' '}
              <span className="italic text-[#2457FF]">Deyanira González</span>
            </h2>

            <p className="text-sm md:text-base font-semibold text-[#7546C8] mb-5">
              Bióloga · Doctora en Ciencias · Docente Universitaria e Innovadora en IA
            </p>

            {/* Key CV & Brand Anchors */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
              {CREDENTIAL_HIGHLIGHTS.map((item, idx) => {
                const Icon = item.icon;
                const isPurple = idx === 1;
                return (
                  <div
                    key={item.metric}
                    className="rounded-xl border border-slate-200/90 bg-[#F7F8FC] p-3.5"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isPurple ? 'text-[#7546C8]' : 'text-[#2457FF]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="font-display text-base font-bold text-[#172554] tabular-nums">
                        {item.metric}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-snug">{item.label}</p>
                  </div>
                );
              })}
            </div>

            {/* 5 Highlighted CV Points */}
            <ol className="space-y-2.5 mb-5">
              <li className="flex items-start gap-3">
                <span className="font-mono text-xs font-bold tabular-nums rounded-md px-2 py-0.5 mt-0.5 shrink-0 bg-[#2457FF]/10 text-[#2457FF] border border-[#2457FF]/20">
                  01
                </span>
                <p className="text-sm leading-relaxed text-slate-700">
                  Licenciada en Biología (<strong className="text-[#172554]">Magna Cum Laude</strong>) y{' '}
                  <strong className="text-[#172554]">Doctora en Ciencias</strong>, mención Biología
                  Celular (<strong className="text-[#2457FF]">Mención Excelencia, UCV</strong>).
                </p>
              </li>

              <li className="flex items-start gap-3">
                <span className="font-mono text-xs font-bold tabular-nums rounded-md px-2 py-0.5 mt-0.5 shrink-0 bg-[#7546C8]/10 text-[#7546C8] border border-[#7546C8]/20">
                  02
                </span>
                <p className="text-sm leading-relaxed text-slate-700">
                  <strong className="text-[#172554]">Profesora e Investigadora</strong> de la Cátedra
                  de Bioquímica, Escuela de Medicina &apos;Luis Razetti&apos; (UCV), con{' '}
                  <strong className="text-[#7546C8]">20 años de experiencia docente</strong>.
                </p>
              </li>

              <li className="flex items-start gap-3">
                <span className="font-mono text-xs font-bold tabular-nums rounded-md px-2 py-0.5 mt-0.5 shrink-0 bg-[#2457FF]/10 text-[#2457FF] border border-[#2457FF]/20">
                  03
                </span>
                <p className="text-sm leading-relaxed text-slate-700">
                  <strong className="text-[#172554]">Formación en IA:</strong> Introducción a la IA
                  Generativa, Comunicación Científica con IA y{' '}
                  <strong className="text-[#172554]">
                    Diplomado en Marketing Digital en Redes Sociales con IA (ULA)
                  </strong>
                  , además de capacitación en{' '}
                  <strong className="text-[#2457FF]">Google Cloud Gen AI</strong>.
                </p>
              </li>

              <li className="flex items-start gap-3">
                <span className="font-mono text-xs font-bold tabular-nums rounded-md px-2 py-0.5 mt-0.5 shrink-0 bg-[#7546C8]/10 text-[#7546C8] border border-[#7546C8]/20">
                  04
                </span>
                <p className="text-sm leading-relaxed text-slate-700">
                  <strong className="text-[#172554]">
                    Investigadora en innovación educativa con IA:
                  </strong>{' '}
                  proyectos de tutoría virtual,{' '}
                  <strong className="text-[#7546C8]">BioquiBot</strong>, Gamma.app y NotebookLM
                  aplicados a la enseñanza.
                </p>
              </li>
            </ol>
          </div>

          {/* Highlighted Personal Brand Card */}
          <div className="rounded-xl bg-[#172554] text-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start sm:items-center gap-3">
              <span className="font-mono text-xs font-bold tabular-nums rounded-md px-2 py-1 shrink-0 bg-[#D4EB68] text-[#172554]">
                05
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D4EB68]">
                  Marca Personal
                </p>
                <p className="font-display text-base font-bold text-white">
                  Creadora de &apos;Aprende IA{' '}
                  <span className="italic font-semibold text-[#D4EB68]">con Deyanira</span>&apos;
                </p>
              </div>
            </div>

            <a
              href="https://instagram.com/aprendeiacondeyanira"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2457FF] hover:bg-[#1B46D9] text-white text-xs md:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4EB68]"
            >
              <span>@aprendeiacondeyanira</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right Column: Vertical Photo Frame with Embedded Portrait & Replace Control */}
        <div className="lg:col-span-4 flex flex-col">
          <div className="flex-1 flex flex-col rounded-2xl border border-slate-200/90 bg-white p-4 shadow-md">
            <div className="relative flex-1 min-h-[340px] lg:min-h-[400px] rounded-xl overflow-hidden bg-[#172554] border border-slate-200 flex items-center justify-center">
              <img
                src={activePhotoSrc}
                alt="Fotografía de Deyanira González"
                className="w-full h-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#172554]/90 via-[#172554]/45 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                <p className="font-display text-base font-bold leading-tight">
                  Dra. Deyanira González
                </p>
                <p className="text-xs text-[#D4EB68] font-medium mt-0.5">
                  Biología Celular · UCV · @aprendeiacondeyanira
                </p>
              </div>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              aria-label="Seleccionar fotografía de la facilitadora"
            />

            {uploadError && (
              <p className="mt-2.5 text-xs text-rose-600 text-center" role="alert">
                {uploadError}
              </p>
            )}

            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#2457FF] hover:bg-[#1B46D9] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457FF]"
              >
                <RefreshCw className="w-4 h-4" aria-hidden="true" />
                <span>Reemplazar foto</span>
              </button>

              {customPhotoSrc && (
                <button
                  type="button"
                  onClick={handleRestoreDefault}
                  title="Restaurar fotografía oficial"
                  aria-label="Restaurar fotografía oficial"
                  className="inline-flex items-center justify-center p-2.5 rounded-xl bg-[#F7F8FC] hover:bg-slate-100 text-slate-600 hover:text-[#172554] border border-slate-200 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457FF]"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
