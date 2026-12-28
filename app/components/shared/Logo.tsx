import Image from "next/image";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

export interface LogoProps {
  className?: string;
}

/** The brand name, or its image once `BRAND.logoSrc` has a path. LTR in every language. */
export function Logo({ className }: LogoProps) {
  if (BRAND.logoSrc) {
    return <Image src={BRAND.logoSrc} alt={BRAND.name} width={160} height={40} className={cn("h-8 w-auto", className)} />;
  }

  return (
    <span dir="ltr" className={cn("whitespace-nowrap font-brand text-heading font-semibold", className)}>
      {BRAND.name}
    </span>
  );
}
