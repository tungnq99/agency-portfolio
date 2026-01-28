import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import WorkGallery from "@/components/sections/WorkGallery";
import Services from "@/components/sections/Services";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-accent selection:text-white">
      <Header />
      <Hero />
      <WorkGallery />
      <Services />
      <Footer />
    </main>
  );
}
