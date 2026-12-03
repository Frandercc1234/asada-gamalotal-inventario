import Image from "next/image";
import { cn } from "@/lib/utils";

const tamanos = {
  xs: "h-9 w-9 p-0",
  sm: "h-11 w-11 p-0.5",
  md: "h-14 w-14 p-1",
  lg: "h-28 w-28 p-2",
  xl: "h-44 w-44 p-3 lg:h-64 lg:w-64 lg:p-4",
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
