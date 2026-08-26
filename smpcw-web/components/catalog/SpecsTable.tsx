import type { Especificaciones, EspecificacionValor } from "@/lib/types/catalog";

interface SpecRow {
  label: string;
  value: string | string[];
}

function formatLabel(key: string): string {
  return key
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function flattenSpecs(specs: Especificaciones, prefix = ""): SpecRow[] {
  const rows: SpecRow[] = [];
  for (const [key, value] of Object.entries(specs)) {
    const label = prefix ? `${prefix} — ${formatLabel(key)}` : formatLabel(key);
    rows.push(...flattenValue(label, value));
  }
  return rows;
}

function flattenValue(label: string, value: EspecificacionValor): SpecRow[] {
  if (typeof value === "string") return [{ label, value }];
  if (Array.isArray(value)) return [{ label, value }];
  return flattenSpecs(value, label);
}

export default function SpecsTable({ specs }: { specs: Especificaciones }) {
  const rows = flattenSpecs(specs);

  return (
    <div
      className="overflow-x-auto rounded-xl"
      style={{ border: "1px solid rgba(255,255,255,0.08)" }}
    >
      <table
        className="w-full text-left text-[12px] sm:text-[14px]"
        style={{ fontFamily: "var(--font-inter-var)" }}
      >
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={row.label}
              style={{
                background: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent",
              }}
            >
              <th
                scope="row"
                className="px-4 py-3 align-top w-2/5"
                style={{
                  color: "rgba(240,244,255,0.55)",
                  fontFamily: "var(--font-dm-sans)",
                  fontWeight: 600,
                }}
              >
                {row.label}
              </th>
              <td className="px-4 py-3 align-top text-cream">
                {Array.isArray(row.value) ? (
                  row.value.length > 3 ? (
                    <ul className="list-disc list-inside space-y-1">
                      {row.value.map((v) => (
                        <li key={v}>{v}</li>
                      ))}
                    </ul>
                  ) : (
                    row.value.join(", ")
                  )
                ) : (
                  row.value
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
