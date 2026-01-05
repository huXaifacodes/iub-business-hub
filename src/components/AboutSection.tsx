import {
  Award,
  BookOpen,
  Users,
  Lightbulb,
  Star,
  Calendar,
} from "lucide-react";
import Director from "./Director.jpg";
import Rafiq from "./Rafiq.jpg";

const AboutSection = () => {
  return (
    <>
      {/* ================= DIRECTOR SECTION ================= */}
      <section
        id="about"
        className="py-20 md:py-28 bg-white relative overflow-hidden"
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* Director Image */}
            <div className="relative">
              <div className="relative w-full max-w-md mx-auto">
                
                {/* Director Tag */}
                <div className="absolute top-4 left-4 z-20 bg-gold-gradient text-navy-dark px-4 py-1.5 rounded-full text-sm font-semibold shadow-gold">
                  Director
                </div>

                <div className="relative">
                  <div className="absolute inset-0 bg-gold-gradient rounded-3xl rotate-3 opacity-20" />
                  <div className="relative bg-gradient-to-br from-gold/30 to-gold/10 rounded-3xl p-1.5 shadow-strong">
                    <div className="bg-white rounded-2xl overflow-hidden h-[420px]">
                      <img
                        src={Director}
                        alt="Dr. Muhammad Suhail Sharif"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Director Content */}
            <div>
              <div className="inline-flex items-center gap-2 bg-gold/10 text-gold font-semibold px-4 py-2 rounded-full mb-6">
                <Star className="w-4 h-4" />
                <span className="text-sm uppercase tracking-wider">
                  Leadership & Vision
                </span>
              </div>

              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-navy-dark mb-4">
                Dr. Muhammad{" "}
                <span className="text-gradient-gold">Suhail Sharif</span>
              </h2>

              <p className="text-navy-dark/80 text-lg leading-relaxed mb-6">
                Director, The Islamia University of Bahawalpur — Rahim Yar Khan Campus.
                A visionary leader committed to academic excellence, innovation,
                and empowering future generations.
              </p>

              <div className="bg-gold/5 rounded-2xl p-6 border border-gold/20">
                <div className="flex gap-4">
                  <div className="w-14 h-14 bg-gold-gradient rounded-xl flex items-center justify-center">
                    <Lightbulb className="w-7 h-7 text-navy-dark" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold mb-2 text-navy-dark">
                      Vision for the Campus
                    </h3>
                    <p className="text-navy-dark/75">
                      Building a progressive academic environment where leadership,
                      creativity, and entrepreneurship flourish together.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= MOTIVATOR SECTION ================= */}
      <section
        id="motivator"
        className="py-20 md:py-28 bg-white relative overflow-hidden"
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* Motivator Image (BIGGER) */}
            <div className="relative order-2 lg:order-1">
              <div className="relative w-full max-w-lg lg:max-w-xl mx-auto">
                
                {/* Motivator Tag */}
                <div className="absolute top-4 left-4 z-20 bg-gold-gradient text-navy-dark px-4 py-1.5 rounded-full text-sm font-semibold shadow-gold">
                  Motivator
                </div>

                <div className="relative">
                  <div className="absolute inset-0 bg-gold-gradient rounded-3xl rotate-3 opacity-20" />
                  <div className="relative bg-gradient-to-br from-gold/30 to-gold/10 rounded-3xl p-1.5 shadow-strong">
                    <div className="bg-white rounded-2xl overflow-hidden h-[520px] lg:h-[580px]">
                      <img
                        src={Rafiq}
                        alt="Rafiq Chaudhary"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Motivator Content */}
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 bg-gold/10 text-gold font-semibold px-4 py-2 rounded-full mb-6">
                <Star className="w-4 h-4" />
                <span className="text-sm uppercase tracking-wider">
                  Inspiration & Guidance
                </span>
              </div>

              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-navy-dark mb-6">
                Muhammad Rafiq{" "}
                <span className="text-gradient-gold">Choudhary</span>
              </h2>

              <div className="space-y-5 text-navy-dark/85 text-lg">
                <p>
                  I joined The Islamia University of Bahawalpur, Rahim Yar Khan Campus
                  in 2007 and currently serve as Administrative Officer to the
                  Director, with additional responsibilities as Assistant Director
                  Alumni Affairs. I strive to perform my duties to the best of my
                  abilities.
                </p>

                <p>
                  As a visiting faculty member, I motivated students and helped
                  develop over 70 business products, which were physically displayed
                  on campus during three major business activity events.
                </p>

                <p>
                  I developed this website platform to empower students by giving
                  them a digital space to showcase, promote, and sell their business
                  products—boosting entrepreneurship and sustainable growth.
                </p>

                <p>
                  My vision is simple — inspire students, nurture creativity,
                  and transform ideas into real-world success.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default AboutSection;
