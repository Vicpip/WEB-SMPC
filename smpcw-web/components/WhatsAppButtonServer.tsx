import WhatsAppButton from "@/components/WhatsAppButton";
import { getSettings } from "@/lib/api/catalog";

export default async function WhatsAppButtonServer() {
  const settings = await getSettings();

  return <WhatsAppButton numero={settings.contacto?.whatsapp?.value} />;
}
