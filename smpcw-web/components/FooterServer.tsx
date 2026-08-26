import Footer from "@/components/Footer";
import { getSettings } from "@/lib/api/catalog";

export default async function FooterServer() {
  const settings = await getSettings();

  return (
    <Footer
      telefono={settings.contacto?.telefono_ventas?.value}
      email={settings.contacto?.email_ventas?.value}
      direccion={settings.empresa?.direccion?.value}
    />
  );
}
