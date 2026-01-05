import Navbar from "@/components/Navbar";
import HeroCarousel from "@/components/HeroCarousel";
import ProductGrid from "@/components/ProductGrid";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>IUB Business Hub - Student Entrepreneurs Platform</title>
        <meta
          name="description"
          content="Discover innovative products created by talented students of The Islamia University of Bahawalpur. Shop handcrafted goods, services, and more from student entrepreneurs."
        />
        <meta
          name="keywords"
          content="IUB, student products, business hub, entrepreneurship, Islamia University Bahawalpur"
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <HeroCarousel />
          <ProductGrid />
          <AboutSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
