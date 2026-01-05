import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "./logo.jpg";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-smooth ${
        isScrolled
          ? "bg-navy-dark/95 backdrop-blur-xl shadow-strong py-2"
          : "bg-gradient-to-b from-navy-dark/80 to-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-14 md:h-16">

          {/* Logo */}
          <div
            className="flex items-center gap-3 group cursor-pointer"
            onClick={() => scrollToSection("home")}
          >
            <div className="w-11 h-11 md:w-12 md:h-12 rounded-xl overflow-hidden shadow-gold transition-transform duration-300 group-hover:scale-105">
              <img src={logo} alt="IUB Business Hub Logo" className="w-full h-full object-contain" />
            </div>
            <div className="flex flex-col">
              <span className="text-primary-foreground font-serif font-bold text-lg md:text-xl tracking-tight">
                IUB Business Hub
              </span>
              <span className="text-gold text-xs font-medium hidden md:block tracking-wide">
                Student Entrepreneurs Platform
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {[
              { label: "Home", id: "home" },
              { label: "Products", id: "products" },
              { label: "Our Motivator", id: "motivator" }, // scrolls to Rafiq section
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="relative px-5 py-2 text-primary-foreground/90 hover:text-primary-foreground font-medium transition-all duration-300 group"
              >
                {item.label}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gold rounded-full transition-all duration-300 group-hover:w-3/4" />
              </button>
            ))}
            <Button
              onClick={() => scrollToSection("products")}
              className="ml-4 bg-gold-gradient hover:shadow-gold text-navy-dark font-semibold px-6 py-2.5 rounded-xl transition-all duration-300 hover:-translate-y-0.5"
            >
              Explore Products
            </Button>
          </div>

          {/* Mobile Menu */}
          <button
            className="md:hidden text-primary-foreground p-2 hover:bg-primary-foreground/10 rounded-lg transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ease-smooth ${
            isMobileMenuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-navy-dark/95 backdrop-blur-xl rounded-2xl mt-2 p-4 space-y-2 border border-primary-foreground/10">
            {[
              { label: "Home", id: "home" },
              { label: "Products", id: "products" },
              { label: "Our Motivator", id: "motivator" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="w-full text-left text-primary-foreground hover:text-gold hover:bg-primary-foreground/5 px-4 py-3 rounded-xl transition-all duration-300 font-medium"
              >
                {item.label}
              </button>
            ))}
            <Button
              onClick={() => scrollToSection("products")}
              className="w-full bg-gold-gradient text-navy-dark font-semibold py-3 rounded-xl mt-2"
            >
              Explore Products
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
