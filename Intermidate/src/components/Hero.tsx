import { Button } from "@/components/ui/button";
import { Heart, PawPrint, Sparkles, ArrowRight } from "lucide-react";
import heroDog from "@/assets/hero-dog.png";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-hero pt-32 pb-24 md:pt-40 md:pb-32">
      {/* Floating decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <PawPrint className="absolute top-20 left-[8%] w-8 h-8 text-primary/30 animate-float" />
        <Heart className="absolute top-40 right-[12%] w-6 h-6 text-blush animate-float-slow" fill="currentColor" />
        <PawPrint className="absolute bottom-40 left-[15%] w-6 h-6 text-secondary-foreground/40 animate-float-slow" />
        <Sparkles className="absolute top-32 right-[30%] w-5 h-5 text-secondary-foreground/60 animate-pulse-soft" />
        <Heart className="absolute bottom-32 right-[8%] w-7 h-7 text-primary/40 animate-float" fill="currentColor" />
        <PawPrint className="absolute top-60 left-[40%] w-4 h-4 text-primary/20 animate-bounce-gentle" />

        {/* Soft blobs */}
        <div className="absolute top-10 right-[20%] w-72 h-72 rounded-full bg-secondary/40 blur-3xl" />
        <div className="absolute bottom-10 left-[10%] w-96 h-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-blush/30 blur-3xl" />
      </div>

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 reveal">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/80 backdrop-blur border border-border/50 shadow-card">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">Loved by 10,000+ pet parents</span>
            </div>

            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] text-foreground">
              Find Your Perfect{" "}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-primary to-[oklch(0.7_0.15_280)] bg-clip-text text-transparent">
                  Companion
                </span>
                <span className="inline-block animate-wag ml-2">🐶</span>
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed">
              Adopt, Care, and Love - All in One Place. Connect with verified shelters and discover the furry friend who's meant for you.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="rounded-full h-14 px-8 text-base bg-gradient-primary text-primary-foreground shadow-soft hover:shadow-glow hover:scale-105 transition-bounce group"
              >
                Adopt Now
                <ArrowRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-smooth" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full h-14 px-8 text-base bg-card/80 backdrop-blur border-2 border-border hover:bg-card hover:scale-105 transition-bounce"
              >
                Explore Services
              </Button>
            </div>

            <div className="flex items-center gap-6 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-background"
                    style={{
                      background: `linear-gradient(135deg, oklch(0.85 0.1 ${i * 60}), oklch(0.75 0.12 ${i * 60 + 30}))`,
                    }}
                  />
                ))}
              </div>
              <div className="text-sm">
                <div className="font-semibold text-foreground">★★★★★ 4.9/5</div>
                <div className="text-muted-foreground">From happy pet parents</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative w-full max-w-lg mx-auto">
              {/* Sun-like backdrop */}
              <div className="absolute inset-0 bg-gradient-warm rounded-full blur-2xl scale-90 opacity-70" />
              <div className="absolute inset-0 bg-gradient-to-br from-secondary to-blush rounded-[40%] scale-95" />

              <img
                src={heroDog}
                alt="Cute golden retriever puppy ready for adoption"
                width={1024}
                height={1024}
                className="relative w-full h-auto animate-float drop-shadow-2xl"
              />

              {/* Floating cards */}
              <div className="absolute -top-6 -left-4 md:-left-20 bg-card rounded-2xl shadow-card p-4 animate-float-slow flex items-center gap-3 border border-border/50 z-10">
                <div className="w-10 h-10 rounded-xl bg-mint/50 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-foreground" fill="currentColor" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground font-bold">Adopted</div>
                  <div className="text-sm font-black text-foreground">+500 this month</div>
                </div>
              </div>

              <div className="absolute bottom-10 -right-2 md:-right-8 bg-card rounded-2xl shadow-card p-4 animate-float flex items-center gap-3 border border-border/50">
                <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-xl">
                  🦴
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Best Care</div>
                  <div className="text-sm font-bold text-foreground">24/7 Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
