import { useEffect, useState, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, ArrowDown } from "lucide-react";
import heroBusiness1 from "@/assets/hero-business-1.jpg";
import heroBusiness2 from "@/assets/hero-business-2.jpg";
import heroBusiness3 from "@/assets/hero-business-3.jpg";
import heroBusiness4 from "@/assets/hero-business-4.jpg";
import heroBusiness5 from "@/assets/hero-business-5.jpg"; // Still imported in case you need it later

const slides = [
  {
    image: heroBusiness1,
    title: "Empowering Student Entrepreneurs",
    subtitle: "A platform to showcase, promote and grow your business ideas"
  },
  {
    image: heroBusiness2,
    title: "Business Products Developed",
    subtitle: "Join the community of innovative student entrepreneurs at IUB"
  },
  {
    image: heroBusiness3,
    title: "Connect with Buyers Directly",
    subtitle: "Showcase your products and reach a wider audience"
  },
  {
    image: heroBusiness4,
    title: "Innovate Without Limits",
    subtitle: "Turn your ideas into reality with resources and mentorship"
  },
  {
    image: heroBusiness5,
    title: "Build Your Future Today",
    subtitle: "Start, scale, and succeed with a supportive entrepreneurial ecosystem"
  }
];

const HeroCarousel = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    
    // Auto-play every 6 seconds
    const autoplay = setInterval(() => {
      emblaApi.scrollNext();
    }, 6000);

    return () => {
      clearInterval(autoplay);
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollToProducts = () => {
    const element = document.getElementById("products");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative w-full h-screen overflow-hidden">
      <div className="overflow-hidden h-full" ref={emblaRef}>
        <div className="flex h-full">
          {slides.map((slide, index) => (
            <div
              key={index}
              className="flex-[0_0_100%] min-w-0 relative h-full"
            >
              {/* Background Image with Ken Burns effect */}
              <div
                className={`absolute inset-0 bg-cover bg-center transition-transform duration-[8000ms] ease-out ${
                  index === selectedIndex ? "scale-105" : "scale-100"
                }`}
                style={{ backgroundImage: `url(${slide.image})` }}
              />
              
              {/* Enhanced Gradient Overlay */}
              <div className="absolute inset-0 overlay-gradient" />
              
              {/* Decorative Elements */}
              <div className="absolute top-1/4 left-10 w-64 h-64 bg-gold/5 rounded-full blur-3xl animate-pulse-soft" />
              <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-gold/5 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: "1s" }} />
              
              {/* Content */}
              <div className="relative z-10 h-full flex items-center justify-center">
                <div className="container mx-auto px-4 text-center">
                  <h1 
                    className={`font-serif text-4xl md:text-6xl lg:text-7xl text-primary-foreground mb-6 leading-tight transition-all duration-700 ${
                      index === selectedIndex ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                    }`}
                    style={{ transitionDelay: "200ms" }}
                  >
                    {slide.title}
                  </h1>
                  <p 
                    className={`text-lg md:text-xl lg:text-2xl text-gold max-w-3xl mx-auto font-medium transition-all duration-700 ${
                      index === selectedIndex ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                    }`}
                    style={{ transitionDelay: "400ms" }}
                  >
                    {slide.subtitle}
                  </p>
                  
                  {/* CTA Button */}
                  <button
                    onClick={scrollToProducts}
                    className={`mt-10 inline-flex items-center gap-2 bg-gold-gradient text-navy-dark font-semibold px-8 py-4 rounded-2xl shadow-gold hover:shadow-hover transition-all duration-500 hover:-translate-y-1 ${
                      index === selectedIndex ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                    }`}
                    style={{ transitionDelay: "600ms" }}
                  >
                    Explore Products
                    <ArrowDown className="w-5 h-5 animate-bounce" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={scrollPrev}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-primary-foreground/10 backdrop-blur-md flex items-center justify-center text-primary-foreground border border-primary-foreground/20 hover:bg-gold hover:text-navy-dark hover:border-gold transition-all duration-300 hover:scale-105"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={scrollNext}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-primary-foreground/10 backdrop-blur-md flex items-center justify-center text-primary-foreground border border-primary-foreground/20 hover:bg-gold hover:text-navy-dark hover:border-gold transition-all duration-300 hover:scale-105"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Progress Dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => emblaApi?.scrollTo(index)}
            className={`h-2 rounded-full transition-all duration-500 ${
              index === selectedIndex
                ? "bg-gold w-10 shadow-gold"
                : "bg-primary-foreground/40 w-2 hover:bg-primary-foreground/60"
            }`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2 text-primary-foreground/60">
        <span className="text-xs font-medium tracking-wider uppercase">Scroll</span>
        <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex items-start justify-center pt-2">
          <div className="w-1 h-2 bg-gold rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;