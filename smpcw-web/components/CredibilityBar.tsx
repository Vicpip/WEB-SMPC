import { CheckCircle, ShieldCheck, Wrench, Clock, Award } from "lucide-react";

const items = [
  { icon: CheckCircle, label: "Partner Autorizado Zebra" },
  { icon: ShieldCheck, label: "Soporte Técnico Certificado" },
  { icon: Wrench, label: "Servicio en Planta" },
  { icon: Clock, label: "Respuesta en 24 horas" },
  { icon: Award, label: "Registered Reseller" },
];

export default function CredibilityBar() {
  return (
    <div
      className="w-full py-4 overflow-x-auto"
      style={{ background: "#0F1B3D" }}
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="flex items-center justify-between gap-6 min-w-max mx-auto lg:min-w-0">
          {/* Items */}
          <div className="flex items-center gap-6">
            {items.map((item, i) => (
              <div key={item.label} className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <item.icon
                    size={16}
                    style={{ color: "#00A7E1" }}
                    aria-hidden="true"
                  />
                  <span
                    className="text-[12px] uppercase whitespace-nowrap"
                    style={{
                      fontFamily: "var(--font-dm-sans)",
                      color: "rgba(240,244,255,0.70)",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {item.label}
                  </span>
                </div>
                {i < items.length - 1 && (
                  <span
                    className="text-[12px]"
                    style={{ color: "rgba(240,244,255,0.30)" }}
                  >
                    ·
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Registered Reseller Badge (text fallback since no image exists) */}
          <div
            className="hidden lg:flex flex-shrink-0 items-center gap-2 rounded-lg px-3 py-1.5"
            style={{
              border: "1px solid rgba(27,95,187,0.40)",
              background: "rgba(27,95,187,0.12)",
            }}
          >
            <Award size={14} style={{ color: "#00A7E1" }} aria-hidden="true" />
            <span
              className="text-[11px] uppercase tracking-widest font-semibold"
              style={{
                fontFamily: "var(--font-dm-sans)",
                color: "#00A7E1",
              }}
            >
              Zebra Registered Reseller
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
