import { useState } from "react";
import { Heart, MapPin, PawPrint, Sparkles, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import dog1 from "@/assets/dog-1.jpg";
import dog2 from "@/assets/dog-2.jpg";
import dog3 from "@/assets/dog-3.jpg";
import dog4 from "@/assets/dog-4.jpg";
import dog5 from "@/assets/dog-5.jpg";
import dog6 from "@/assets/dog-6.jpg";

interface Dog {
  name: string;
  age: string;
  breed: string;
  size: "Small" | "Medium" | "Large";
  location: string;
  image: string;
  badge?: string;
}

const dogs: Dog[] = [
  { name: "Buddy", age: "8 months", breed: "Beagle", size: "Small", location: "Brooklyn", image: dog1, badge: "New" },
  { name: "Mochi", age: "6 months", breed: "Corgi", size: "Small", location: "Queens", image: dog2 },
  { name: "Storm", age: "1 year", breed: "Husky", size: "Large", location: "Bronx", image: dog3, badge: "Trending" },
  { name: "Sunny", age: "10 months", breed: "Labrador", size: "Large", location: "Manhattan", image: dog4 },
  { name: "Cookie", age: "5 months", breed: "Poodle", size: "Medium", location: "Brooklyn", image: dog5 },
  { name: "Kobe", age: "9 months", breed: "Shiba Inu", size: "Medium", location: "Queens", image: dog6, badge: "Popular" },
];

const filterOptions = ["All", "Small", "Medium", "Large"];

export function Adoption() {
  const [activeSize, setActiveSize] = useState("All");
  const [liked, setLiked] = useState<Set<string>>(new Set());

  const toggleLike = (name: string) => {
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  };

  const filtered = activeSize === "All" ? dogs : dogs.filter((d) => d.size === activeSize);

  return (
    <section id="adopt" className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, var(--color-primary) 1px, transparent 0)', backgroundSize: '40px 40px' }} />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 reveal">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-[0.2em] mb-4">
              <div className="w-8 h-px bg-primary" />
              <span>Available for adoption</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-[1.1]">
              Find your new <br />
              <span className="text-primary italic">best friend</span> today
            </h2>
          </div>

          {/* Minimalist Filter */}
          <div className="flex items-center gap-4 bg-muted/30 p-1.5 rounded-2xl border border-border/50">
            <div className="flex items-center gap-1">
              {filterOptions.map((s) => (
                <button
                  key={s}
                  onClick={() => setActiveSize(s)}
                  className={cn(
                    "px-5 py-2 rounded-xl text-sm font-bold transition-all duration-300",
                    activeSize === s
                      ? "bg-background text-primary shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="w-px h-6 bg-border/50" />
            <button className="p-2 text-muted-foreground hover:text-primary transition-smooth" aria-label="More filters">
              <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((d, i) => (
            <div
              key={d.name}
              className="group bg-white rounded-3xl overflow-hidden border border-border/50 hover:border-primary/20 hover:shadow-2xl transition-all duration-500 reveal"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {/* Image with overlay badge */}
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={d.image}
                  alt={d.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                />
                
                {/* Like Button */}
                <button
                  onClick={() => toggleLike(d.name)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-white transition-all duration-300 shadow-sm"
                >
                  <Heart
                    className={cn("w-5 h-5", liked.has(d.name) && "fill-destructive text-destructive scale-110")}
                  />
                </button>

                {/* Badge Overlay */}
                {d.badge && (
                  <div className="absolute bottom-4 left-4">
                    <span className="px-3 py-1 rounded-lg bg-primary text-primary-foreground text-[10px] font-black uppercase tracking-widest shadow-lg">
                      {d.badge}
                    </span>
                  </div>
                )}
              </div>

              {/* Content Section */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-smooth">
                      {d.name}
                    </h3>
                    <p className="text-sm text-muted-foreground font-medium">{d.breed}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold bg-muted px-2 py-1 rounded-md text-muted-foreground">
                      {d.size}
                    </span>
                    <p className="text-[10px] text-muted-foreground uppercase font-black mt-1 opacity-60">
                      {d.age}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
                  <MapPin className="w-4 h-4 text-primary/60" />
                  <span>{d.location}, NY</span>
                </div>

                <Button className="w-full h-12 rounded-xl bg-primary/5 hover:bg-primary text-primary hover:text-primary-foreground font-bold transition-all duration-300 group/btn">
                  Meet {d.name}
                  <PawPrint className="w-4 h-4 ml-2 group-hover/btn:rotate-12 transition-smooth" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-16 text-center reveal">
          <Button variant="outline" className="rounded-full px-10 h-14 font-bold border-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
            See All Puppies
          </Button>
        </div>
      </div>
    </section>
  );
}
