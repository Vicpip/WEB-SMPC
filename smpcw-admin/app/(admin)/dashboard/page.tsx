"use client";

import { useEffect, useState } from "react";
import { Package, FileText, UserPlus, Users } from "lucide-react";
import { getProductos, getBlogPosts, getLeads } from "@/lib/api";
import type { Lead } from "@/lib/types";

interface Stats {
  totalProductos: number;
  totalArticulos: number;
  leadsNuevos: number;
  totalLeads: number;
}

const STATUS_STYLES: Record<Lead["status"], string> = {
  NUEVO: "bg-success/10 text-success",
  CONTACTADO: "bg-accent/10 text-accent",
  CERRADO: "bg-text-secondary/10 text-text-secondary",
};

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [recentLeads, setRecentLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const [productos, articulos, leads] = await Promise.all([
          getProductos(),
          getBlogPosts(false),
          getLeads(),
        ]);

        setStats({
          totalProductos: productos.length,
          totalArticulos: articulos.total,
          leadsNuevos: leads.filter((l) => l.status === "NUEVO").length,
          totalLeads: leads.length,
        });
        setRecentLeads(leads.slice(0, 5));
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error al cargar el dashboard");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  if (loading) {
    return <p className="text-sm text-text-secondary">Cargando...</p>;
  }

  if (error) {
    return <p className="rounded-md bg-error/10 px-4 py-3 text-sm text-error">{error}</p>;
  }

  const cards = [
    { label: "Total productos", value: stats?.totalProductos ?? 0, icon: Package },
    { label: "Artículos publicados", value: stats?.totalArticulos ?? 0, icon: FileText },
    { label: "Leads nuevos", value: stats?.leadsNuevos ?? 0, icon: UserPlus },
    { label: "Total leads", value: stats?.totalLeads ?? 0, icon: Users },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {cards.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="flex items-center gap-4 rounded-lg border border-border bg-surface p-5"
          >
            <Icon size={32} className="shrink-0 text-accent" />
            <div>
              <p className="text-2xl font-bold text-text">{value}</p>
              <p className="text-sm text-text-secondary">{label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-border bg-surface p-5">
        <h2 className="mb-4 text-sm font-semibold text-text">Últimos leads</h2>

        {recentLeads.length === 0 ? (
          <p className="text-sm text-text-secondary">Aún no hay leads registrados.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-text-secondary">
                  <th className="pb-2 pr-4 font-medium">Nombre</th>
                  <th className="pb-2 pr-4 font-medium">Empresa</th>
                  <th className="pb-2 pr-4 font-medium">Producto</th>
                  <th className="pb-2 pr-4 font-medium">Fecha</th>
                  <th className="pb-2 font-medium">Estado</th>
                </tr>
              </thead>
              <tbody>
                {recentLeads.map((lead) => (
                  <tr key={lead.id} className="border-b border-border last:border-0">
                    <td className="py-2.5 pr-4 text-text">{lead.nombre}</td>
                    <td className="py-2.5 pr-4 text-text">{lead.empresa}</td>
                    <td className="py-2.5 pr-4 text-text">{lead.producto}</td>
                    <td className="py-2.5 pr-4 text-text-secondary">
                      {new Date(lead.createdAt).toLocaleDateString("es-MX")}
                    </td>
                    <td className="py-2.5">
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_STYLES[lead.status]}`}
                      >
                        {lead.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
