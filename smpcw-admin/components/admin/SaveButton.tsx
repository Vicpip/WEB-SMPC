"use client";

import { Check, Loader2, X } from "lucide-react";

export type SaveStatus = "idle" | "loading" | "success" | "error";

interface SaveButtonProps {
  status: SaveStatus;
  onClick: () => void;
  label?: string;
  disabled?: boolean;
}

const STATUS_LABEL: Record<SaveStatus, string> = {
  idle: "Guardar cambios",
  loading: "Guardando...",
  success: "Guardado",
  error: "Error al guardar",
};

export default function SaveButton({ status, onClick, label, disabled }: SaveButtonProps) {
  const isLoading = status === "loading";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium text-white transition-colors disabled:cursor-not-allowed disabled:opacity-70 ${
        status === "error" ? "bg-error" : status === "success" ? "bg-success" : "bg-accent"
      }`}
    >
      {status === "loading" && <Loader2 size={16} className="animate-spin" />}
      {status === "success" && <Check size={16} />}
      {status === "error" && <X size={16} />}
      {label ?? STATUS_LABEL[status]}
    </button>
  );
}
