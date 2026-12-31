import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppPopup from "@/components/shared/WhatsAppPopup";

// The footer of every page lists the services and products of the database, which is not there while the site is being built
export const dynamic = "force-dynamic";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <div className="flex-1 flex flex-col">{children}</div>
      <Footer />
      <WhatsAppPopup />
    </>
  );
}
