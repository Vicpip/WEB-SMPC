import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CredibilityBar from "@/components/CredibilityBar";
import IndustrySolutions from "@/components/IndustrySolutions";
import ProductPortfolio from "@/components/ProductPortfolio";
import AboutUs from "@/components/AboutUs";
import WhyUs from "@/components/WhyUs";
import PrinterServices from "@/components/PrinterServices";
import ClientPortal from "@/components/ClientPortal";
import Consumables from "@/components/Consumables";
import QuoteForm from "@/components/QuoteForm";
import FooterServer from "@/components/FooterServer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <CredibilityBar />
        <IndustrySolutions />
        <ProductPortfolio />
        <AboutUs />
        <WhyUs />
        <PrinterServices />
        <ClientPortal />
        <Consumables />
        <QuoteForm />
      </main>
      <FooterServer />
    </>
  );
}
