import { User } from "lucide-react";
import { Link as ScrollLink, animateScroll as scroll } from "react-scroll";

import logo from "./logo.jpg";

interface NavbarProps {
  userName: string | null;
}

const Navbar: React.FC<NavbarProps> = ({ userName }) => {
  const handleHomeClick = () => {
    scroll.scrollToTop({ duration: 400, smooth: true });
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0b1233]/95 backdrop-blur-xl shadow-glow transition-all duration-500">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* LOGO + TITLE */}
        <div
          onClick={handleHomeClick}
          className="flex items-center gap-3 cursor-pointer select-none"
        >
          <img
            src={logo}
            alt="Logo"
            className="w-10 h-10 rounded-xl shadow-glow animate-pulse-slow"
          />
          <span className="text-white font-bold text-lg hover:text-gold transition-all duration-300 glow-text">
            IUB Business Hub
          </span>
        </div>

        {/* NAV LINKS */}
        <div className="flex items-center gap-6 text-sm text-white/80">
          {["products", "blogs", "noticeboard"].map((section) => (
            <ScrollLink
              key={section}
              to={section}
              smooth
              offset={-64}
              duration={500}
              className="relative cursor-pointer hover:text-yellow-400 transition-all duration-300 after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </ScrollLink>
          ))}

          {userName && (
            <div className="flex items-center gap-2 text-gold font-medium glow-text">
              <User className="w-4 h-4 animate-pulse" />
              Hi, {userName}
            </div>
          )}
        </div>
      </div>

      {/* Tailwind custom glow classes */}
      <style>
        {`
          .shadow-glow {
            box-shadow: 0 0 18px rgba(255, 215, 0, 0.5), 0 0 40px rgba(255, 215, 0, 0.25);
          }
          .glow-text {
            text-shadow: 0 0 12px rgba(255, 215, 0, 0.9);
          }
          @keyframes pulse-slow {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
          }
          .animate-pulse-slow {
            animation: pulse-slow 3s ease-in-out infinite;
          }
        `}
      </style>
    </nav>
  );
};

export default Navbar;
