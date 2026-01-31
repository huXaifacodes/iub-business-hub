import { Bell, Sparkles } from "lucide-react";

const NoticeBoard = () => {
  return (
    <section
      id="notiboard"
      className="relative w-full bg-gradient-to-r from-[#0b1220] via-[#111827] to-[#020617] py-10 -mt-24 md:-mt-[120px]  mb-[30px] overflow-hidden"
    >
      {/* Decorative glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/3 top-1/2 w-[280px] h-[280px] md:w-[420px] md:h-[420px] bg-gold/10 rounded-full blur-[100px] md:blur-[120px]" />
        <div className="absolute right-1/3 top-1/3 w-[200px] h-[200px] md:w-[320px] md:h-[320px] bg-purple-500/10 rounded-full blur-[100px] md:blur-[120px]" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-3 mb-6">
          <div className="w-11 h-11 bg-gold-gradient rounded-xl flex items-center justify-center shadow-gold">
            <Bell className="w-5 h-5 text-navy-dark" />
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-white text-center md:text-left">
            Notice <span className="text-gradient-gold">Board</span>
          </h2>
        </div>

        {/* Notices */}
        <div className="max-w-4xl mx-auto space-y-3">
          {[
            "🚀 New blog published — real student startup journeys",
            "🎤 Live entrepreneurship webinar this Friday at 6 PM",
            "🛍️ Discover the latest student-built products on IUB Hub",
          ].map((notice, index) => (
            <div
              key={index}
              className="flex items-center gap-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl px-5 py-3 hover:bg-white/10 transition"
            >
              <Sparkles className="w-4 h-4 text-gold shrink-0" />
              <p className="text-gray-200 text-sm md:text-base">{notice}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NoticeBoard;
