// Barra de "nivel de tanque": cuánto stock hay respecto del mínimo.
// La marca del medio es el mínimo; llena al 100% cuando hay el doble.
export function NivelStock({
  actual: actualRaw,
  minimo: minimoRaw,
}: {
  actual: number | null;
  minimo: number | null;
}) {
  const actual = actualRaw ?? 0;
  const minimo = minimoRaw ?? 0;
  const lleno = minimo > 0 ? Math.min(actual / (minimo * 2), 1) * 100 : 100;
  const tono =
    actual === 0
      ? "fill-danger"
      : actual <= minimo
        ? "fill-warning"
        : "fill-success";

  return (
    <svg
      viewBox="0 0 100 6"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="h-1.5 w-full"
    >
      <rect width="100" height="6" rx="3" className="fill-mist-strong" />
      <rect width={lleno} height="6" rx="3" className={tono} />
      <rect x="49.5" width="1" height="6" className="fill-text-secondary" />
    </svg>
  );
}
