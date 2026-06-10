import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { AboutSection } from "@/components/home/AboutSection";
import { ListingsSection } from "@/components/home/ListingsSection";
import { AssociatesSection } from "@/components/home/AssociatesSection";

export default function Home() {
  return (
    <>
      <Header />
      <main className="relative">
        <Hero />
        <AboutSection />
        <ListingsSection />
        <AssociatesSection />
      </main>
      <Footer />
    </>
  );
}
