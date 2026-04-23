import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sophie & Luna",
    role: "Adopted a Husky",
    quote: "Pawfect made adopting Luna feel like meeting family. The matching process was magical - she's been the missing piece of our home.",
    color: "bg-sky/40",
    emoji: "🐺",
  },
  {
    name: "Marcus & Bean",
    role: "Adopted a Beagle",
    quote: "From the AI helper to the verified shelter - every step felt thoughtful. Bean is the happiest little chaos goblin and we love him.",
    color: "bg-sunshine/60",
    emoji: "🐶",
  },
  {
    name: "Aisha & Mochi",
    role: "Adopted a Corgi",
    quote: "I was nervous about adopting solo but the team walked me through everything. Mochi has changed my life. 10/10 recommend.",
    color: "bg-blush/50",
    emoji: "🐕",
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const next = () => setI((p) => (p + 1) % testimonials.length);
  const prev = () => setI((p) => (p - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 md:py-32 bg-gradient-soft">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Pet parent stories
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
            Tails of love & joy
          </h2>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-[2.5rem]">
            <div
              className="flex transition-smooth duration-700"
              style={{ transform: `translateX(-${i * 100}%)` }}
            >
              {testimonials.map((t) => (
                <div key={t.name} className="w-full flex-shrink-0 px-2">
                  <div className={`${t.color} rounded-[2.5rem] p-10 md:p-16 text-center relative overflow-hidden border border-border/40`}>
                    <Quote className="absolute top-8 left-8 w-16 h-16 text-foreground/10" />
                    <div className="text-7xl mb-6 inline-block animate-bounce-gentle">{t.emoji}</div>
                    <blockquote className="font-display text-2xl md:text-3xl font-medium text-foreground leading-relaxed mb-8 max-w-3xl mx-auto">
                      "{t.quote}"
                    </blockquote>
                    <div>
                      <div className="font-bold text-foreground text-lg">{t.name}</div>
                      <div className="text-muted-foreground text-sm">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full bg-card shadow-card flex items-center justify-center hover:bg-muted hover:scale-110 transition-bounce border border-border"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5 text-foreground" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setI(idx)}
                  className={`h-2 rounded-full transition-smooth ${
                    idx === i ? "w-8 bg-primary" : "w-2 bg-border"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full bg-card shadow-card flex items-center justify-center hover:bg-muted hover:scale-110 transition-bounce border border-border"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
