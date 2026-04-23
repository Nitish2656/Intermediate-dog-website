import { Home, Footprints, Scissors, Bed, GraduationCap, Stethoscope, type LucideIcon } from "lucide-react";

interface Service {
  icon: LucideIcon;
  title: string;
  desc: string;
  color: string;
}

const services: Service[] = [
  { icon: Home, title: "Daycare", desc: "Safe, fun environment while you're away", color: "bg-sky/40" },
  { icon: Footprints, title: "Dog Walking", desc: "Daily walks tailored to your pup's needs", color: "bg-sunshine/50" },
  { icon: Scissors, title: "Grooming", desc: "Spa-quality grooming for a happy pet", color: "bg-blush/40" },
  { icon: Bed, title: "Boarding", desc: "Cozy overnight stays with loving care", color: "bg-mint/40" },
  { icon: GraduationCap, title: "Training", desc: "Expert trainers, positive reinforcement", color: "bg-secondary" },
  { icon: Stethoscope, title: "Veterinary Care", desc: "Top vets for check-ups and emergencies", color: "bg-accent" },
];

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 reveal">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Our Services
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
            We are best in:
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything your pet needs to thrive - handpicked services from trusted experts.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div
              key={s.title}
              className="group relative bg-card rounded-3xl p-8 shadow-card hover-lift border border-border/40 cursor-pointer overflow-hidden reveal"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {/* Glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-transparent transition-smooth" />

              <div className={`relative w-16 h-16 rounded-2xl ${s.color} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-bounce`}>
                <s.icon className="w-8 h-8 text-foreground stroke-[1.5] group-hover:animate-bounce-gentle" />
              </div>

              <h3 className="relative font-display text-2xl font-bold text-foreground mb-2">
                {s.title}
              </h3>
              <p className="relative text-muted-foreground leading-relaxed">
                {s.desc}
              </p>

              <div className="relative mt-6 inline-flex items-center text-sm font-semibold text-primary opacity-0 group-hover:opacity-100 transition-smooth">
                Learn more →
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
