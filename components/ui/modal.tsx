"use client";

import { useEffect, useId, type MouseEvent, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export function Modal({
  open,
  onClose,
  title,
  children,
  className,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  const tituloId = useId();

  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  function detenerPropagacion(e: MouseEvent) {
    e.stopPropagation();
  }

  // En móvil es una hoja que sube desde abajo; en desktop, un diálogo centrado.
  return (
    <div
      className="fixed inset-0 z-50 flex animate-overlay-in items-end justify-center bg-text-primary/40 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={tituloId}
        className={cn(
          "flex max-h-[92dvh] w-full max-w-lg animate-modal-in flex-col overflow-hidden rounded-t-2xl bg-white ring-1 ring-border max-sm:origin-bottom sm:rounded-xl",
          className,
        )}
        onClick={detenerPropagacion}
      >
        <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3.5">
          <h2
            id={tituloId}
            className="text-base font-semibold text-text-primary"
          >
            {title}
          </h2>
          <button
            onClick={onClose}
            aria-label="Cerrar"
            className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-lg text-text-muted hover:bg-mist hover:text-text-primary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="overflow-y-auto px-5 py-4">{children}</div>
      </div>
    </div>
  );
}
