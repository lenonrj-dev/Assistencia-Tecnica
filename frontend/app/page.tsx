import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollReveal from "@/components/animations/ScrollReveal";
import Hero from "@/components/sections/Hero";
import FeatureCards from "@/components/sections/FeatureCards";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Pricing from "@/components/sections/Pricing";
import Gallery from "@/components/sections/Gallery";
import Team from "@/components/sections/Team";
import FAQ from "@/components/sections/FAQ";
import Testimonials from "@/components/sections/Testimonials";
import Blog from "@/components/sections/Blog";
import QuickContact from "@/components/sections/QuickContact";

export default function Page() {
  return (
    <div className="w-full">
      <ScrollReveal>
        <Header />

        <main id="conteudo" className="w-full">
          <Hero />
          <FeatureCards />
          <About />
          <Services />
          <Pricing />
          <Gallery />
          <Team />
          <FAQ />
          <Testimonials />
          <Blog />
          <QuickContact />
        </main>

        <Footer />
      </ScrollReveal>
    </div>
  );
}
