const DEFAULT_LIGHT_LOGO =
  '/assets/aistudio/02-logo-horizontal-fondo-claro_f1e2b526.png';
const DEFAULT_DARK_LOGO =
  '/assets/aistudio/03-logo-horizontal-fondo-oscuro_231bd6cf.png';

interface BrandLogoSlotProps {
  variant: 'light' | 'dark';
  size?: 'sm' | 'lg';
  onLogoClick?: () => void;
}

export function BrandLogoSlot({
  variant,
  size = 'sm',
  onLogoClick,
}: BrandLogoSlotProps) {
  const activeLogoSrc =
    variant === 'light' ? DEFAULT_LIGHT_LOGO : DEFAULT_DARK_LOGO;
  const isLarge = size === 'lg';

  const imgHeightClass = isLarge
    ? 'h-20 sm:h-24 md:h-28 max-w-[440px] rounded-xl'
    : 'h-12 md:h-14 max-w-[260px] rounded-md';

  const logoElement = (
    <img
      src={activeLogoSrc}
      alt="Logotipo Aprende IA con Deyanira"
      className={`${imgHeightClass} w-auto object-contain`}
    />
  );

  if (onLogoClick) {
    return (
      <button
        type="button"
        onClick={onLogoClick}
        className="inline-flex items-center shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457FF] rounded"
      >
        {logoElement}
      </button>
    );
  }

  return <div className="inline-flex items-center shrink-0">{logoElement}</div>;
}
