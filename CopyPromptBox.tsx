import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyPromptBoxProps {
  text: string;
  buttonLabel?: string;
  scrollable?: boolean;
  maxHeightClass?: string;
  headerNote?: string;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function CopyPromptBox({
  text,
  buttonLabel = 'Copiar',
  scrollable = false,
  maxHeightClass = 'max-h-[42vh]',
  headerNote,
}: CopyPromptBoxProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const success = await copyToClipboard(text);
    if (success) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div className="relative rounded-2xl border border-[#172554]/15 bg-[#172554] shadow-lg overflow-hidden">
      <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-white/10 bg-[#111C42]">
        <span className="text-xs font-medium tracking-wide text-[#D4EB68] truncate">
          {headerNote ?? 'Prompt listo para copiar'}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? '¡Copiado!' : buttonLabel}
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4EB68] ${
            copied
              ? 'bg-[#D4EB68] text-[#172554] border border-[#D4EB68]'
              : 'bg-[#2457FF] hover:bg-[#1B46D9] text-white border border-white/15 shadow-sm'
          }`}
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              <span>¡Copiado!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{buttonLabel}</span>
            </>
          )}
        </button>
      </div>

      <div
        className={`p-5 ${
          scrollable ? `${maxHeightClass} overflow-y-auto prompt-scroll` : ''
        }`}
      >
        <pre className="font-mono text-sm md:text-[15px] leading-relaxed text-slate-100 whitespace-pre-wrap break-words">
          {text}
        </pre>
      </div>
    </div>
  );
}
