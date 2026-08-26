"use client";

import { useState, useRef, useEffect } from "react";
import { CheckCircle, ChevronDown } from "lucide-react";

interface FormState {
  nombre: string;
  empresa: string;
  telefono: string;
  email: string;
  producto: string;
  mensaje: string;
}

interface FormErrors {
  nombre?: string;
  empresa?: string;
  telefono?: string;
  email?: string;
  producto?: string;
}

interface Touched {
  nombre: boolean;
  empresa: boolean;
  telefono: boolean;
  email: boolean;
  producto: boolean;
}

const emptyForm: FormState = {
  nombre: "",
  empresa: "",
  telefono: "",
  email: "",
  producto: "",
  mensaje: "",
};

const emptyTouched: Touched = {
  nombre: false,
  empresa: false,
  telefono: false,
  email: false,
  producto: false,
};

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.nombre.trim() || form.nombre.trim().length < 2)
    errors.nombre = "Ingresa tu nombre completo (mínimo 2 caracteres).";
  if (!form.empresa.trim())
    errors.empresa = "Ingresa el nombre de tu empresa.";
  if (!/^\+?[0-9]{10,13}$/.test(form.telefono.replace(/\s/g, "")))
    errors.telefono = "Ingresa un teléfono válido (10-13 dígitos).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = "Ingresa un correo electrónico válido.";
  if (!form.producto)
    errors.producto = "Selecciona un producto de interés.";
  return errors;
}

const inputStyle = {
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.10)",
  color: "#F0F4FF",
  fontFamily: "var(--font-dm-sans)",
};

const labelStyle = {
  fontFamily: "var(--font-dm-sans)",
  color: "rgba(240,244,255,0.50)",
  fontSize: "11px",
  textTransform: "uppercase" as const,
  letterSpacing: "0.08em",
};

export default function QuoteForm() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [touched, setTouched] = useState<Touched>(emptyTouched);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const honeyRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (submitted && successRef.current) {
      successRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [submitted]);

  const errors = validate(form);
  const hasErrors = Object.keys(errors).length > 0;

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleBlur = (field: keyof Touched) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({
      nombre: true,
      empresa: true,
      telefono: true,
      email: true,
      producto: true,
    });
    if (hasErrors) return;
    setSubmitError(null);

    const honeypot = honeyRef.current?.value || undefined;

    // Honeypot: silently "succeed" without hitting the API
    if (honeypot) {
      setSubmitted(true);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, honeypot, source: "quote-form-home" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(
          data?.error === "Datos inválidos"
            ? "Revisa los datos del formulario e intenta de nuevo."
            : data?.error || "No se pudo enviar tu solicitud. Intenta de nuevo."
        );
        return;
      }
      setSubmitted(true);
    } catch {
      setSubmitError("No se pudo enviar tu solicitud. Verifica tu conexión e intenta de nuevo.");
    } finally {
      setSubmitting(false);
    }
  };

  const fieldClass =
    "w-full rounded-xl px-4 py-3 text-[14px] outline-none transition-all duration-200 focus:ring-2";

  return (
    <section
      className="py-24 px-4 lg:px-0"
      style={{ background: "#08090A" }}
      id="contacto"
    >
      <div
        className="mx-auto max-w-[900px] rounded-3xl px-6 py-12 lg:px-14 lg:py-16"
        style={{
          background: "linear-gradient(135deg, #0F1B3D 0%, #08090A 100%)",
        }}
      >
        {/* Header */}
        <div className="mb-10">
          <h2
            className="text-[clamp(36px,5vw,56px)] uppercase leading-none text-cream mb-3"
            style={{ fontFamily: "var(--font-bebas-neue)" }}
          >
            SOLICITA TU COTIZACIÓN
          </h2>
          <p
            className="text-[16px]"
            style={{
              fontFamily: "var(--font-inter-var)",
              color: "rgba(240,244,255,0.50)",
            }}
          >
            Un especialista te contacta en menos de 24 horas.
          </p>
        </div>

        {/* Success state */}
        {submitted ? (
          <div ref={successRef} className="flex flex-col items-center gap-4 py-12 text-center">
            <CheckCircle size={48} style={{ color: "#00A7E1" }} />
            <h3
              className="text-[32px] uppercase text-cream"
              style={{ fontFamily: "var(--font-bebas-neue)" }}
            >
              ¡Solicitud Enviada!
            </h3>
            <p
              className="text-[16px] max-w-sm"
              style={{
                fontFamily: "var(--font-inter-var)",
                color: "rgba(240,244,255,0.60)",
              }}
            >
              Nuestro equipo de especialistas se pondrá en contacto contigo en
              menos de 24 horas.
            </p>
            <button
              onClick={() => {
                setForm(emptyForm);
                setTouched(emptyTouched);
                setSubmitted(false);
                setSubmitError(null);
              }}
              className="cursor-pointer mt-4 text-[14px] underline transition-colors hover:text-cream"
              style={{ color: "#00A7E1", fontFamily: "var(--font-dm-sans)" }}
            >
              Enviar otra solicitud
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            {/* Honeypot — hidden from real users, traps bots */}
            <input
              type="text"
              name="_honey"
              ref={honeyRef}
              style={{ display: "none" }}
              tabIndex={-1}
              autoComplete="off"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Nombre */}
              <div className="flex flex-col gap-1">
                <label htmlFor="nombre" style={labelStyle}>
                  Nombre completo *
                </label>
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  required
                  minLength={2}
                  value={form.nombre}
                  onChange={handleChange}
                  onBlur={() => handleBlur("nombre")}
                  placeholder="Juan García"
                  className={fieldClass}
                  style={{
                    ...inputStyle,
                    borderColor:
                      touched.nombre && errors.nombre
                        ? "#f87171"
                        : "rgba(255,255,255,0.10)",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#1B5FBB";
                  }}
                  aria-describedby={
                    touched.nombre && errors.nombre ? "nombre-error" : undefined
                  }
                />
                {touched.nombre && errors.nombre && (
                  <span
                    id="nombre-error"
                    role="alert"
                    className="text-[12px] text-red-400"
                    style={{ fontFamily: "var(--font-dm-sans)" }}
                  >
                    {errors.nombre}
                  </span>
                )}
              </div>

              {/* Empresa */}
              <div className="flex flex-col gap-1">
                <label htmlFor="empresa" style={labelStyle}>
                  Empresa *
                </label>
                <input
                  id="empresa"
                  name="empresa"
                  type="text"
                  required
                  value={form.empresa}
                  onChange={handleChange}
                  onBlur={() => handleBlur("empresa")}
                  placeholder="Mi Empresa S.A. de C.V."
                  className={fieldClass}
                  style={{
                    ...inputStyle,
                    borderColor:
                      touched.empresa && errors.empresa
                        ? "#f87171"
                        : "rgba(255,255,255,0.10)",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#1B5FBB";
                  }}
                  aria-describedby={
                    touched.empresa && errors.empresa
                      ? "empresa-error"
                      : undefined
                  }
                />
                {touched.empresa && errors.empresa && (
                  <span
                    id="empresa-error"
                    role="alert"
                    className="text-[12px] text-red-400"
                    style={{ fontFamily: "var(--font-dm-sans)" }}
                  >
                    {errors.empresa}
                  </span>
                )}
              </div>

              {/* Teléfono */}
              <div className="flex flex-col gap-1">
                <label htmlFor="telefono" style={labelStyle}>
                  Teléfono *
                </label>
                <input
                  id="telefono"
                  name="telefono"
                  type="tel"
                  required
                  value={form.telefono}
                  onChange={handleChange}
                  onBlur={() => handleBlur("telefono")}
                  placeholder="5512345678"
                  className={fieldClass}
                  style={{
                    ...inputStyle,
                    borderColor:
                      touched.telefono && errors.telefono
                        ? "#f87171"
                        : "rgba(255,255,255,0.10)",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#1B5FBB";
                  }}
                  aria-describedby={
                    touched.telefono && errors.telefono
                      ? "telefono-error"
                      : undefined
                  }
                />
                {touched.telefono && errors.telefono && (
                  <span
                    id="telefono-error"
                    role="alert"
                    className="text-[12px] text-red-400"
                    style={{ fontFamily: "var(--font-dm-sans)" }}
                  >
                    {errors.telefono}
                  </span>
                )}
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1">
                <label htmlFor="email" style={labelStyle}>
                  Correo electrónico *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  onBlur={() => handleBlur("email")}
                  placeholder="juan@empresa.com"
                  className={fieldClass}
                  style={{
                    ...inputStyle,
                    borderColor:
                      touched.email && errors.email
                        ? "#f87171"
                        : "rgba(255,255,255,0.10)",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#1B5FBB";
                  }}
                  aria-describedby={
                    touched.email && errors.email ? "email-error" : undefined
                  }
                />
                {touched.email && errors.email && (
                  <span
                    id="email-error"
                    role="alert"
                    className="text-[12px] text-red-400"
                    style={{ fontFamily: "var(--font-dm-sans)" }}
                  >
                    {errors.email}
                  </span>
                )}
              </div>

              {/* Producto */}
              <div className="flex flex-col gap-1 md:col-span-2">
                <label htmlFor="producto" style={labelStyle}>
                  Producto de interés *
                </label>
                <div className="relative">
                  <select
                    id="producto"
                    name="producto"
                    required
                    value={form.producto}
                    onChange={handleChange}
                    onBlur={() => handleBlur("producto")}
                    className={`${fieldClass} cursor-pointer appearance-none pr-10`}
                    style={{
                      ...inputStyle,
                      borderColor:
                        touched.producto && errors.producto
                          ? "#f87171"
                          : "rgba(255,255,255,0.10)",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "#1B5FBB";
                    }}
                    aria-describedby={
                      touched.producto && errors.producto
                        ? "producto-error"
                        : undefined
                    }
                  >
                    <option value="" disabled style={{ backgroundColor: "#0F1B3D", color: "#F0F4FF" }}>
                      Selecciona una opción
                    </option>
                    <option value="impresoras" style={{ backgroundColor: "#0F1B3D", color: "#F0F4FF" }}>Impresoras Térmicas</option>
                    <option value="rfid" style={{ backgroundColor: "#0F1B3D", color: "#F0F4FF" }}>Lectores RFID</option>
                    <option value="handhelds" style={{ backgroundColor: "#0F1B3D", color: "#F0F4FF" }}>Terminales Móviles</option>
                    <option value="scanners" style={{ backgroundColor: "#0F1B3D", color: "#F0F4FF" }}>Scanners</option>
                    <option value="servicio" style={{ backgroundColor: "#0F1B3D", color: "#F0F4FF" }}>Servicio y Mantenimiento</option>
                    <option value="otro" style={{ backgroundColor: "#0F1B3D", color: "#F0F4FF" }}>Otro</option>
                  </select>
                  <ChevronDown
                    size={16}
                    className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ color: "rgba(240,244,255,0.40)" }}
                  />
                </div>
                {touched.producto && errors.producto && (
                  <span
                    id="producto-error"
                    role="alert"
                    className="text-[12px] text-red-400"
                    style={{ fontFamily: "var(--font-dm-sans)" }}
                  >
                    {errors.producto}
                  </span>
                )}
              </div>

              {/* Mensaje */}
              <div className="flex flex-col gap-1 md:col-span-2">
                <label htmlFor="mensaje" style={labelStyle}>
                  Mensaje
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  rows={4}
                  value={form.mensaje}
                  onChange={handleChange}
                  placeholder="Cuéntanos más sobre tu proyecto o necesidad..."
                  className={`${fieldClass} resize-none`}
                  style={inputStyle}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#1B5FBB";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "rgba(255,255,255,0.10)";
                  }}
                />
              </div>
            </div>

            {/* Submit */}
            {submitError && (
              <p
                role="alert"
                className="mt-6 text-[13px] text-red-400"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                {submitError}
              </p>
            )}
            <button
              type="submit"
              disabled={submitting}
              className="cursor-pointer mt-4 w-full rounded-xl py-4 text-[22px] uppercase leading-none text-white transition-all duration-200 hover:scale-[1.01] focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
              style={{
                background: "#1B5FBB",
                fontFamily: "var(--font-bebas-neue)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                  "0 0 32px rgba(27,95,187,0.5)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
              }}
            >
              {submitting ? "Enviando..." : "Enviar Solicitud"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
