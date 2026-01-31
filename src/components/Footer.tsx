import { Mail, Phone, MapPin, Heart, ArrowUp } from "lucide-react";
import logo from "./logo.jpg";

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0b1233] text-white relative overflow-hidden shadow-glow-footer">
      {/* Top Decorative Glow Bar */}
      <div className="h-1 bg-gold-gradient shadow-lg" />

      {/* Subtle Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="container mx-auto px-4 py-14 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <img
                src={logo}
                alt="IUB Business Hub Logo"
                className="w-14 h-14 bg-gold-gradient rounded-xl shadow-glow animate-pulse"
              />
              <div>
                <h3 className="font-serif font-bold text-2xl tracking-wide text-gradient-gold glow-text">
                  IUB Business Hub
                </h3>
                <span className="text-gold text-sm font-medium uppercase tracking-wider">
                  Student Entrepreneurs Platform
                </span>
              </div>
            </div>
            <p className="text-primary-foreground/70 max-w-md leading-relaxed">
              A dedicated digital platform empowering students of The Islamia
              University of Bahawalpur to showcase, promote, and sell their
              innovative business products.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-5 uppercase tracking-wider text-gold glow-text">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Home", id: "home" },
                { label: "Products", id: "products" },
                { label: "Our Motivator", id: "motivator" },
              ].map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-primary-foreground/70 hover:text-gold transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-2 h-2 bg-gold/60 rounded-full group-hover:bg-gold transition-all" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-5 uppercase tracking-wider text-gold glow-text">
              Contact
            </h4>
            <ul className="space-y-4">
              {[
                { icon: MapPin, text: "IUB, Rahim Yar Khan Campus" },
                { icon: Mail, text: "contact@iubbusinesshub.com" },
                { icon: Phone, text: "+92 300 1234567" },
              ].map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-primary-foreground/70 hover:text-gold transition-colors"
                >
                  <div className="w-9 h-9 bg-gold/10 rounded-lg flex items-center justify-center group hover:scale-110 transition-transform shadow-glow">
                    <item.icon className="w-4 h-4 text-gold" />
                  </div>
                  <span className="text-sm">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left space-y-1">
            <p className="text-primary-foreground/50 text-sm flex items-center gap-2 justify-center md:justify-start">
              © {new Date().getFullYear()} IUB Business Hub. Made with
              <Heart className="w-4 h-4 text-gold fill-gold animate-pulse mx-1" />
              for Student Entrepreneurs
            </p>
            <p className="text-primary-foreground/40 text-xs">
              Developed by{" "}
              <span className="text-gradient-gold font-extrabold tracking-wider cursor-pointer hover:scale-105 transition-transform">
                Huzaifa Parvaiz
              </span>{" "}
              — Department of IT
            </p>
          </div>

          {/* Back to Top Button */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-primary-foreground/60 hover:text-gold transition-colors text-sm"
          >
            Back to top
            <div className="w-8 h-8 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-gold hover:text-navy-dark transition-all shadow-glow">
              <ArrowUp className="w-4 h-4" />
            </div>
          </button>
        </div>
      </div>

      {/* Footer Glow Styles */}
      <style>
        {`
          .glow-text {
            text-shadow: 0 0 12px rgba(255, 215, 0, 0.9);
          }
          .shadow-glow-footer {
            box-shadow: 0 0 25px rgba(255, 215, 0, 0.15), 0 0 60px rgba(255, 215, 0, 0.08) inset;
          }
        `}
      </style>
    </footer>
  );
};

export default Footer;
