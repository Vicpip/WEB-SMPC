import Navbar from "@/components/Navbar";
import FooterServer from "@/components/FooterServer";

export default function SolucionesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Navbar />
      <main style={{ background: "#08090A" }}>{children}</main>
      <FooterServer />
    </>
  );
}
