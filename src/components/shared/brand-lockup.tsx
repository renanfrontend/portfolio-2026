import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";
import { brandSignature } from "@/lib/brand";
import { cn } from "@/lib/cn";

type BrandLockupProps = {
  locale: Locale;
  /** No cabeçalho, o texto some em telas muito estreitas e fica só o símbolo. */
  compact?: boolean;
  className?: string;
};

/** Assinatura visual única do site: símbolo RA + "RA Labs" + "por Renan Augusto". */
export function BrandLockup({ locale, compact = false, className }: BrandLockupProps) {
  const { connector } = brandSignature(locale);

  return (
    <span className={cn("flex items-center gap-3", className)}>
      <span
        aria-hidden
        className="brand-mark grid size-9 shrink-0 place-items-center rounded-[0.6rem] font-mono text-sm font-bold transition-transform group-hover:-rotate-6 motion-reduce:transition-none"
      >
        RA
      </span>
      <span className={cn("flex flex-col leading-none", compact && "max-[359px]:hidden")}>
        <span className="font-display text-base font-bold text-fg">{siteConfig.brand}</span>{" "}
        <span className="mt-1 whitespace-nowrap text-xs text-fg-muted">
          {connector} {siteConfig.name}
        </span>
      </span>
    </span>
  );
}
