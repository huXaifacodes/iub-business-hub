import { useEffect, useState, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, ArrowDown } from "lucide-react";
import heroBusiness1 from "@/assets/hero-business-1.jpg";
import heroBusiness2 from "@/assets/hero-business-2.jpg";
import heroBusiness3 from "@/assets/hero-business-3.jpg";
import heroBusiness4 from "@/assets/hero-business-4.jpg";
import heroBusiness5 from "@/assets/hero-business-5.jpg";

const slides = [
  { image: heroBusiness1, title: "Empowering Student Entrepreneurs", subtitle: "A platform to showcase, promote and grow your business ideas" },
  { image: heroBusiness2, title: "Business Products Developed", subtitle: "Join the community of innovative student entrepreneurs at IUB" },
  { image: heroBusiness3, title: "Connect with Buyers Directly", subtitle: "Showcase your products and reach a wider audience" },
  { image: heroBusiness4, title: "Innovate Without Limits", subtitle: "Turn your ideas into reality with resources and mentorship" },
  { image: heroBusiness5, title: "Build Your Future Today", subtitle: "Start, scale, and succeed with a supportive entrepreneurial ecosystem" }
];

const HeroCarousel = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);

    const autoplay = setInterval(() => emblaApi.scrollNext(), 6000);
    return () => {
      clearInterval(autoplay);
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative w-full h-screen overflow-hidden">
      <div className="overflow-hidden h-full" ref={emblaRef}>
        <div className="flex h-full">
          {slides.map((slide, index) => (
            <div key={index} className="flex-[0_0_100%] min-w-0 relative h-full">

              {/* 🔒 VISUAL ONLY – NO CLICKS */}
              <div
                className={`absolute inset-0 bg-cover bg-center transition-transform duration-[8000ms] ease-out pointer-events-none ${
                  index === selectedIndex ? "scale-105" : "scale-100"
                }`}
                style={{ backgroundImage: `url(${slide.image})` }}
              />

              {/* 🔒 OVERLAY */}
              <div className="absolute inset-0 overlay-gradient pointer-events-none" />

              {/* 🔒 DECORATIVE BLOBS */}
              <div className="absolute top-1/4 left-10 w-64 h-64 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

              {/* ✅ INTERACTIVE CONTENT */}
              <div className="relative z-20 h-full flex items-center justify-center">
                <div className="container mx-auto px-4 text-center">
                  <h1 className="font-serif text-5xl md:text-7xl text-white mb-6">
                    {slide.title}
                  </h1>
                  <p className="text-xl text-gold mb-10">
                    {slide.subtitle}
                  </p>

                  <button
                    onClick={scrollToProducts}
                    className="inline-flex items-center gap-2 bg-gold-gradient text-navy-dark font-semibold px-8 py-4 rounded-2xl shadow-gold hover:-translate-y-1 transition"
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

      {/* ARROWS (CLICKABLE) */}
      <button onClick={scrollPrev} className="absolute left-6 top-1/2 z-30">
        <ChevronLeft />
      </button>
      <button onClick={scrollNext} className="absolute right-6 top-1/2 z-30">
        <ChevronRight />
      </button>
    </section>
  );
};

export default HeroCarousel;
