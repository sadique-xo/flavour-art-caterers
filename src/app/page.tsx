import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Services } from "@/components/services";
import { Cuisines } from "@/components/cuisines";
import { Gallery } from "@/components/gallery";
import { Testimonials } from "@/components/testimonials";
import { Contact } from "@/components/contact";
import { CtaBand } from "@/components/cta-band";
import { Footer } from "@/components/footer";
import { WhatsappFab } from "@/components/whatsapp-fab";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Services />
        <Cuisines />
        <Gallery />
        <Testimonials />
        <Contact />
        <CtaBand />
      </main>
      <Footer />
      <WhatsappFab />
    </>
  );
}
