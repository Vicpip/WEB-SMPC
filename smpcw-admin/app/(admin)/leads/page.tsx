"use client";

import { useEffect, useMemo, useState } from "react";
import { getLeads, updateLeadStatus } from "@/lib/api";
import type { Lead } from "@/lib/types";

const STATUS_OPTIONS: Lead["status"][] = ["NUEVO", "CONTACTADO", "CERRADO"];

const STATUS_STYLES: Record<Lead["status"], string> = {
  NUEVO: "border-success/40 bg-success/10 text-success",
  CONTACTADO: "border-accent/40 bg-accent/10 text-accent",
  CERRADO: "border-text-secondary/40 bg-text-secondary/10 text-text-secondary",
};

const STATUS_LABEL: Record<Lead["status"], string> = {
  NUEVO: "Nuevo",
  CONTACTADO: "Contactado",
  CERRADO: "Cerrado",
};

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<"TODOS" | Lead["status"]>("TODOS");

  useEffect(() => {
    async function load() {
      try {
        setLeads(await getLeads());
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error al cargar los leads");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  const filtered = useMemo(
    () => (filter === "TODOS" ? leads : leads.filter((l) => l.status === filter)),
    [leads, filter],
  );

  const nuevos = useMemo(() => leads.filter((l) => l.status === "NUEVO").length, [leads]);

  async function handleStatusChange(id: string, status: Lead["status"]) {
    const previous = leads;
    setLeads((cur) => cur.map((l) => (l.id === id ? { ...l, status } : l)));
    try {
      await updateLeadStatus(id, status);
    } catch (err) {
      setLeads(previous);
      alert(err instanceof Error ? err.message : "Error al actualizar el estado");
    }
  }

  if (loading) {
    return <p className="text-sm text-text-secondary">Cargando...</p>;
  }

  if (error) {
    return <p className="rounded-md bg-error/10 px-4 py-3 text-sm text-error">{error}</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-semibold text-text">
          Leads{" "}
          <span className="text-base font-normal text-text-secondary">
            ({leads.length} leads, {nuevos} nuevos)
          </span>
        </h1>

        <div className="flex items-center gap-2">
          <label className="text-sm text-text-secondary">Filtrar por estado</label>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as "TODOS" | Lead["status"])}
            className="rounded-md border border-border bg-bg px-3 py-2 text-sm text-text"
          >
            <option value="TODOS">Todos</option>
            <option value="NUEVO">Nuevo</option>
            <option value="CONTACTADO">Contactado</option>
            <option value="CERRADO">Cerrado</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-border bg-surface p-5">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border text-text-secondary">
              <th className="pb-2 pr-4 font-medium">Nombre</th>
              <th className="pb-2 pr-4 font-medium">Empresa</th>
              <th className="pb-2 pr-4 font-medium">Teléfono</th>
              <th className="pb-2 pr-4 font-medium">Email</th>
              <th className="pb-2 pr-4 font-medium">Interés</th>
              <th className="pb-2 pr-4 font-medium">Mensaje</th>
              <th className="pb-2 pr-4 font-medium">Origen</th>
              <th className="pb-2 pr-4 font-medium">Fecha</th>
              <th className="pb-2 font-medium">Estado</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((lead) => (
              <tr key={lead.id} className="border-b border-border align-top last:border-0">
                <td className="py-2.5 pr-4 text-text">{lead.nombre}</td>
                <td className="py-2.5 pr-4 text-text-secondary">{lead.empresa}</td>
                <td className="py-2.5 pr-4 text-text-secondary">{lead.telefono}</td>
                <td className="py-2.5 pr-4 text-text-secondary">{lead.email}</td>
                <td className="py-2.5 pr-4">
                  <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">
                    {lead.producto}
                  </span>
                </td>
                <td
                  className="py-2.5 pr-4 text-text-secondary"
                  title={lead.mensaje && lead.mensaje.length > 60 ? lead.mensaje : undefined}
                >
                  {lead.mensaje
                    ? lead.mensaje.length > 60
                      ? `${lead.mensaje.slice(0, 60)}…`
                      : lead.mensaje
                    : "—"}
                </td>
                <td className="py-2.5 pr-4 text-text-secondary">{lead.source ?? "—"}</td>
                <td className="py-2.5 pr-4 text-text-secondary">
                  {new Date(lead.createdAt).toLocaleDateString("es-MX")}
                </td>
                <td className="py-2.5">
                  <select
                    value={lead.status}
                    onChange={(e) =>
                      handleStatusChange(lead.id, e.target.value as Lead["status"])
                    }
                    className={`rounded-full border px-2 py-1 text-xs font-medium ${STATUS_STYLES[lead.status]}`}
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {STATUS_LABEL[s]}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={9} className="py-6 text-center text-text-secondary">
                  Sin leads.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
