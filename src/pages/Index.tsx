import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroCarousel from "@/components/HeroCarousel";
import ProductGrid from "@/components/ProductGrid";
import BlogsSection from "@/components/ui/BlogsSection";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";
import AutoSignIn from "@/components/ui/AutoSignIn";

export default function Index() {
  const [userName, setUserName] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <Navbar userName={userName} />

      {/* Ask for Name */}
      {!userName && <AutoSignIn onSignedIn={setUserName} />}

      {/* Page Content */}
      <main className="pt-16">
        <HeroCarousel />

        <section id="products">
          <ProductGrid />
        </section>

        <section id="blogs">
          <BlogsSection />
        </section>

        <AboutSection />

        <Footer />
      </main>
    </div>
  );
}
