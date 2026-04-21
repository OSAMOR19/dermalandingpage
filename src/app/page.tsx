import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";
import SkinAnalysis from "@/components/SkinAnalysis";
import Services from "@/components/Services";
import ImageGallery from "@/components/ImageGallery";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen relative selection:bg-brand-pink/30 selection:text-foreground">
      <Navbar />
      <Hero />
      <WhyChooseUs />
      <SkinAnalysis />
      <Services />
      <ImageGallery />
      <Footer />
    </main>
  );
}



