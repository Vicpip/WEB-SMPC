"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { getSettings, updateSetting } from "@/lib/api";
import type { SettingValueLabel } from "@/lib/api";
import { getUser } from "@/lib/auth";
import FormSection from "@/components/admin/FormSection";
import AdminUsersSection from "@/components/admin/AdminUsersSection";

type SettingsData = Record<string, Record<string, SettingValueLabel>>;
type SaveState = "idle" | "loading" | "success" | "error";

const GROUP_ORDER = ["contacto", "empresa"];
const GROUP_LABELS: Record<string, string> = { contacto: "Contacto", empresa: "Empresa" };
const FIELD_NOTES: Record<string, string> = {
  whatsapp: "Solo número, sin espacios ni guiones. Ej: 5517834605",
};
const FIELD_TYPES: Record<string, string> = { email_ventas: "email" };

export default function SettingsPage() {
  const [data, setData] = useState<SettingsData | null>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  const [initialValues, setInitialValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saveState, setSaveState] = useState<Record<string, SaveState>>({});
  const isAdmin = getUser()?.role === "ADMIN";

  useEffect(() => {
    async function load() {
      try {
        const settings = await getSettings();
        setData(settings);
        const flat: Record<string, string> = {};
        for (const group of Object.values(settings)) {
          for (const [key, { value }] of Object.entries(group)) {
            flat[key] = value;
          }
        }
        setValues(flat);
        setInitialValues(flat);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error al cargar la configuración");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  function setValue(key: string, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSaveGroup(group: string, keys: string[]) {
    setSaveState((s) => ({ ...s, [group]: "loading" }));
    const changed = keys.filter((k) => values[k] !== initialValues[k]);
    try {
      await Promise.all(changed.map((k) => updateSetting(k, values[k])));
      setInitialValues((prev) => {
        const next = { ...prev };
        for (const k of changed) next[k] = values[k];
        return next;
      });
      setSaveState((s) => ({ ...s, [group]: "success" }));
      setTimeout(() => setSaveState((s) => ({ ...s, [group]: "idle" })), 3000);
    } catch (err) {
      setSaveState((s) => ({ ...s, [group]: "error" }));
      alert(err instanceof Error ? err.message : "Error al guardar la configuración");
    }
  }

  if (loading) {
    return <p className="text-sm text-text-secondary">Cargando...</p>;
  }

  if (error || !data) {
    return (
      <p className="rounded-md bg-error/10 px-4 py-3 text-sm text-error">
        {error ?? "Error al cargar la configuración"}
      </p>
    );
  }

  const groups = GROUP_ORDER.filter((g) => data[g]);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-semibold text-text">Configuración</h1>

      {groups.map((group) => {
        const fields = data[group];
        const keys = Object.keys(fields);
        const status = saveState[group] ?? "idle";

        return (
          <FormSection key={group} title={GROUP_LABELS[group] ?? group}>
            {keys.map((key) => (
              <div key={key} className="flex flex-col gap-1">
                <label className="text-sm font-medium text-text">
                  {fields[key].label ?? key}
                </label>
                <input
                  type={FIELD_TYPES[key] ?? "text"}
                  value={values[key] ?? ""}
                  onChange={(e) => setValue(key, e.target.value)}
                  className="rounded-md border border-border bg-bg px-3 py-2 text-sm text-text"
                />
                {FIELD_NOTES[key] && (
                  <p className="text-xs text-text-secondary">{FIELD_NOTES[key]}</p>
                )}
              </div>
            ))}

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleSaveGroup(group, keys)}
                disabled={status === "loading"}
                className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white disabled:opacity-70"
              >
                {status === "loading" && <Loader2 size={16} className="animate-spin" />}
                Guardar cambios
              </button>
              {status === "success" && (
                <span className="text-sm font-medium text-success">✓ Guardado</span>
              )}
            </div>
          </FormSection>
        );
      })}

      {isAdmin && <AdminUsersSection />}
    </div>
  );
}
