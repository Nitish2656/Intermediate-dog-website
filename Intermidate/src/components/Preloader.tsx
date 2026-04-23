import { useEffect, useState } from "react";
import { PawPrint } from "lucide-react";
import { cn } from "@/lib/utils";

export function Preloader() {
  const [loading, setLoading] = useState(true);
  const [exit, setExit] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setExit(true);
      setTimeout(() => setLoading(false), 800);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background",
        exit && "animate-preloader-exit"
      )}
    >
      <div className="relative flex flex-col items-center">
        {/* Animated Paws walking across */}
        <div className="flex gap-4 mb-8">
          {[1, 2, 3].map((i) => (
            <PawPrint
              key={i}
              className={cn(
                "w-12 h-12 text-primary",
                "animate-bounce-gentle"
              )}
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>

        {/* Branding */}
        <div className="text-center mb-10">
          <h1 className="font-display font-black text-4xl text-foreground mb-2">Pawfect</h1>
          <p className="text-sm font-bold text-primary uppercase tracking-[0.3em] opacity-70">
            Finding your best friend...
          </p>
        </div>

        {/* Custom Progress Bar */}
        <div className="w-64 h-1.5 bg-muted rounded-full overflow-hidden relative border border-border/50">
          <div className="absolute inset-0 bg-gradient-primary animate-progress" />
        </div>

        {/* Floating paws around */}
        <PawPrint className="absolute -top-20 -left-20 w-32 h-32 text-primary/5 rotate-12 animate-float" />
        <PawPrint className="absolute -bottom-20 -right-20 w-40 h-40 text-secondary/5 -rotate-12 animate-float-slow" />
      </div>
    </div>
  );
}
