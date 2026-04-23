import { useEffect, useRef, useState } from "react";
import { Heart, PawPrint, Building2 } from "lucide-react";

interface Stat {
  icon: typeof Heart;
  end: number;
  suffix: string;
  label: string;
  color: string;
}

const stats: Stat[] = [
  { icon: Heart, end: 500, suffix: "+", label: "Happy Adoptions", color: "bg-blush/50" },
  { icon: PawPrint, end: 2000, suffix: "+", label: "Happy Pets Cared For", color: "bg-sky/50" },
  { icon: Building2, end: 300, suffix: "+", label: "Verified Shelters", color: "bg-sunshine/60" },
];

function Counter({ end, suffix }: { end: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const startTime = performance.now();
          const tick = (t: number) => {
            const progress = Math.min((t - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [end]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export function Stats() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-hero rounded-[2.5rem] p-10 md:p-16 relative overflow-hidden border border-border/40 shadow-soft">
          <PawPrint className="absolute top-8 right-8 w-20 h-20 text-primary/10" />
          <PawPrint className="absolute bottom-8 left-8 w-16 h-16 text-secondary-foreground/10 rotate-45" />

          <div className="text-center max-w-2xl mx-auto mb-12 relative">
            <span className="inline-block px-4 py-1.5 rounded-full bg-card text-foreground text-sm font-semibold mb-4 shadow-card">
              Trusted by thousands
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              Building a world where every pet finds love
            </h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 relative">
            {stats.map((s) => (
              <div
                key={s.label}
                className="bg-card rounded-3xl p-8 text-center shadow-card hover-lift border border-border/40"
              >
                <div className={`w-16 h-16 mx-auto rounded-2xl ${s.color} flex items-center justify-center mb-5`}>
                  <s.icon className="w-8 h-8 text-foreground stroke-[1.5]" />
                </div>
                <div className="font-display text-5xl font-bold text-foreground mb-2">
                  <Counter end={s.end} suffix={s.suffix} />
                </div>
                <p className="text-muted-foreground font-medium">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
