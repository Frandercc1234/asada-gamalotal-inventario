import Image from "next/image";
import { cn } from "@/lib/utils";

const tamanos = {
  xs: "h-8 w-8 p-1",
  sm: "h-10 w-10 p-1.5",
  md: "h-14 w-14 p-2",
  lg: "h-28 w-28 p-4",
  xl: "h-40 w-40 p-6 lg:h-60 lg:w-60 lg:p-9",
} as const;

// El PNG del logo tiene fondo blanco opaco: lo mostramos como sello circular.
export function LogoSello({
  tamano,
  priority,
  className,
}: {
  tamano: keyof typeof tamanos;
  priority?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-border",
        tamanos[tamano],
        className,
      )}
    >
      <Image
        src="/images/logo-asada.png"
        alt="Logo de la ASADA Gamalotal"
        width={480}
        height={480}
        priority={priority}
        className="h-full w-full object-contain"
      />
    </span>
  );
}
