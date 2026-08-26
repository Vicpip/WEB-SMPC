export interface ModelBadgeProps {
  model: string;
  variant?: "default" | "accent";
}

export default function ModelBadge({ model, variant = "default" }: ModelBadgeProps) {
  const isAccent = variant === "accent";
  return (
    <span
      className="inline-block rounded-full px-3 py-1.5 text-[12px] font-medium tracking-wide"
      style={{
        fontFamily: "var(--font-dm-sans)",
        background: isAccent ? "rgba(0,167,225,0.12)" : "rgba(255,255,255,0.05)",
        color: isAccent ? "#00A7E1" : "rgba(240,244,255,0.75)",
        border: `1px solid ${isAccent ? "rgba(0,167,225,0.40)" : "rgba(255,255,255,0.12)"}`,
      }}
    >
      {model}
    </span>
  );
}
