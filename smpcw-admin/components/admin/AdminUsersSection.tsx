"use client";

import { useEffect, useState } from "react";
import { Loader2, Plus, X } from "lucide-react";
import { getAdminUsers, createAdminUser } from "@/lib/api";
import type { AdminUserListItem, AdminUserCreateInput } from "@/lib/api";
import FormSection from "./FormSection";

const EMPTY_FORM: AdminUserCreateInput = { email: "", password: "", name: "", role: "EDITOR" };

export default function AdminUsersSection() {
  const [users, setUsers] = useState<AdminUserListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<AdminUserCreateInput>(EMPTY_FORM);
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        setUsers(await getAdminUsers());
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error al cargar los usuarios");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  async function handleCreate() {
    if (!form.email.trim() || !form.password || !form.name.trim()) {
      setCreateError("Todos los campos son requeridos");
      return;
    }

    setCreateError(null);
    setCreating(true);
    try {
      const created = await createAdminUser(form);
      setUsers((prev) => [...prev, created]);
      setForm(EMPTY_FORM);
      setShowModal(false);
    } catch (err) {
      setCreateError(err instanceof Error ? err.message : "Error al crear el usuario");
    } finally {
      setCreating(false);
    }
  }

  return (
    <FormSection title="Usuarios admin">
      {loading ? (
        <p className="text-sm text-text-secondary">Cargando...</p>
      ) : error ? (
        <p className="text-sm text-error">{error}</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border text-text-secondary">
                <th className="pb-2 pr-4 font-medium">Nombre</th>
                <th className="pb-2 pr-4 font-medium">Email</th>
                <th className="pb-2 pr-4 font-medium">Rol</th>
                <th className="pb-2 font-medium">Fecha creación</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-b border-border last:border-0">
                  <td className="py-2.5 pr-4 text-text">{u.name ?? "—"}</td>
                  <td className="py-2.5 pr-4 text-text-secondary">{u.email}</td>
                  <td className="py-2.5 pr-4 text-text-secondary">{u.role}</td>
                  <td className="py-2.5 text-text-secondary">
                    {new Date(u.createdAt).toLocaleDateString("es-MX")}
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-4 text-center text-text-secondary">
                    Sin usuarios.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      <button
        type="button"
        onClick={() => setShowModal(true)}
        className="inline-flex w-fit items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white"
      >
        <Plus size={16} />
        Crear usuario
      </button>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-lg border border-border bg-surface p-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-text">Crear usuario</h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="text-text-secondary hover:text-text"
                aria-label="Cerrar"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-text">Nombre</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="rounded-md border border-border bg-bg px-3 py-2 text-sm text-text"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-text">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  className="rounded-md border border-border bg-bg px-3 py-2 text-sm text-text"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-text">Contraseña</label>
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                  className="rounded-md border border-border bg-bg px-3 py-2 text-sm text-text"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-text">Rol</label>
                <select
                  value={form.role}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, role: e.target.value as AdminUserCreateInput["role"] }))
                  }
                  className="rounded-md border border-border bg-bg px-3 py-2 text-sm text-text"
                >
                  <option value="EDITOR">EDITOR</option>
                  <option value="ADMIN">ADMIN</option>
                </select>
              </div>

              {createError && <p className="text-sm text-error">{createError}</p>}

              <button
                type="button"
                onClick={handleCreate}
                disabled={creating}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white disabled:opacity-70"
              >
                {creating && <Loader2 size={16} className="animate-spin" />}
                Crear usuario
              </button>
            </div>
          </div>
        </div>
      )}
    </FormSection>
  );
}
