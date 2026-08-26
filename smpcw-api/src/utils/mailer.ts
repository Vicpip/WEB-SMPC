import nodemailer from "nodemailer";
import type { Lead } from "@prisma/client";

export type LeadData = Lead;

const LOGO_URL = "https://serviciosmainpc.com/IMG/LOGO/logo_smp.png";
const ACCENT = "#1B5FBB";

const smtpUser = process.env.SMTP_USER;

const transporter = smtpUser
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT ?? 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: smtpUser,
        pass: process.env.SMTP_PASS,
      },
    })
  : null;

function emailLayout(bodyHtml: string): string {
  return `
    <div style="font-family: Arial, Helvetica, sans-serif; max-width: 600px; margin: 0 auto; color: #1f2937;">
      <div style="padding: 24px 24px 0;">
        <img src="${LOGO_URL}" alt="Servicios Main PC" width="180" style="display:block; margin-bottom:16px;" />
      </div>
      <div style="padding: 0 24px 24px;">
        ${bodyHtml}
      </div>
      <div style="background:#f3f4f6; padding:16px 24px; font-size:12px; color:#6b7280; text-align:center;">
        Servicios Main PC — Reseller Autorizado Zebra Technologies
      </div>
    </div>
  `;
}

export async function sendLeadConfirmation(lead: LeadData): Promise<void> {
  if (!transporter) return;

  try {
    const html = emailLayout(`
      <h2 style="color:${ACCENT};">Hola, ${lead.nombre}</h2>
      <p>Hemos recibido tu solicitud correctamente. En breve te responderemos desde una dirección <strong>@mainservicepc.com</strong>.</p>
      <table style="width:100%; border-collapse:collapse; margin:16px 0;">
        <tr>
          <td style="padding:6px 0; color:#6b7280;">Empresa</td>
          <td style="padding:6px 0;">${lead.empresa}</td>
        </tr>
        <tr>
          <td style="padding:6px 0; color:#6b7280;">Producto de interés</td>
          <td style="padding:6px 0;">${lead.producto}</td>
        </tr>
        <tr>
          <td style="padding:6px 0; color:#6b7280;">Teléfono</td>
          <td style="padding:6px 0;">${lead.telefono}</td>
        </tr>
      </table>
      <h3 style="color:${ACCENT}; font-size:15px;">Datos de contacto</h3>
      <p style="margin:4px 0;">Teléfono: 5517834605</p>
      <p style="margin:4px 0;">Email: ventas@mainservicepc.com</p>
      <p style="margin:4px 0;">Dirección: Carrillo Puerto 51, Tultitlán, Estado de México</p>
    `);

    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: lead.email,
      subject: "Hemos recibido tu solicitud — Servicios Main PC",
      html,
    });
  } catch (error) {
    console.error("Error enviando email:", error);
  }
}

export async function sendLeadNotification(lead: LeadData): Promise<void> {
  if (!transporter) return;

  try {
    const html = emailLayout(`
      <h2 style="color:${ACCENT};">Nuevo lead: ${lead.nombre} — ${lead.empresa}</h2>
      <table style="width:100%; border-collapse:collapse; margin:16px 0;">
        <tr>
          <td style="padding:6px 0; color:#6b7280;">Nombre</td>
          <td style="padding:6px 0;">${lead.nombre}</td>
        </tr>
        <tr>
          <td style="padding:6px 0; color:#6b7280;">Empresa</td>
          <td style="padding:6px 0;">${lead.empresa}</td>
        </tr>
        <tr>
          <td style="padding:6px 0; color:#6b7280;">Teléfono</td>
          <td style="padding:6px 0;">${lead.telefono}</td>
        </tr>
        <tr>
          <td style="padding:6px 0; color:#6b7280;">Email</td>
          <td style="padding:6px 0;">${lead.email}</td>
        </tr>
        <tr>
          <td style="padding:6px 0; color:#6b7280;">Producto de interés</td>
          <td style="padding:6px 0;">${lead.producto}</td>
        </tr>
        <tr>
          <td style="padding:6px 0; color:#6b7280;">Mensaje</td>
          <td style="padding:6px 0;">${lead.mensaje ?? "-"}</td>
        </tr>
        <tr>
          <td style="padding:6px 0; color:#6b7280;">Fuente</td>
          <td style="padding:6px 0;">${lead.source ?? "-"}</td>
        </tr>
        <tr>
          <td style="padding:6px 0; color:#6b7280;">Fecha</td>
          <td style="padding:6px 0;">${lead.createdAt.toLocaleString("es-MX")}</td>
        </tr>
      </table>
      <a href="https://admin.serviciosmainpc.com/leads" style="display:inline-block; background:${ACCENT}; color:#ffffff; padding:10px 20px; border-radius:4px; text-decoration:none;">Ver en el admin</a>
    `);

    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: process.env.EMAIL_VENTAS,
      subject: `Nuevo lead: ${lead.nombre} — ${lead.empresa}`,
      html,
    });
  } catch (error) {
    console.error("Error enviando email:", error);
  }
}
