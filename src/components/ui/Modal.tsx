"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { colors } from "@/lib/theme";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export function Modal({ open, onClose, title, children }: ModalProps) {
  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div
        className="relative w-full max-w-lg rounded-2xl p-6 flex flex-col gap-4 max-h-[85vh] overflow-y-auto"
        style={{ backgroundColor: colors.surface, border: `1px solid ${colors.border}` }}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold" style={{ color: colors.ink, fontFamily: "var(--font-fraunces), serif" }}>
            {title}
          </h2>
          <button onClick={onClose} className="p-1 rounded-md hover:opacity-70" style={{ color: colors.inkFaint }}>
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
