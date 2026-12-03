import { cn } from "@/lib/utils";

// Anillos concéntricos irregulares, como curvas de nivel alrededor de una naciente.
// Determinista (sin azar) para que servidor y cliente generen lo mismo.
function anillo(radio: number, i: number) {
  const puntos: string[] = [];
  for (let k = 0; k <= 120; k++) {
    const t = (k / 120) * Math.PI * 2;
    const r =
      radio *
      (1 +
        0.09 * Math.sin(2 * t + 0.6 + i * 0.25) +
        0.05 * Math.sin(3 * t + 1.9 - i * 0.15) +
        0.025 * Math.sin(5 * t + i * 0.3));
    puntos.push(
      `${(400 + r * Math.cos(t)).toFixed(1)},${(400 + r * 0.82 * Math.sin(t)).toFixed(1)}`,
    );
  }
  return `M${puntos.join("L")}Z`;
}

export function CurvasNivel({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 800"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none", className)}
    >
      {Array.from({ length: 9 }, (_, i) => (
        <path
          key={i}
          d={anillo(70 + i * 34, i)}
          stroke="currentColor"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
          opacity={1 - i * 0.07}
        />
      ))}
    </svg>
  );
}
