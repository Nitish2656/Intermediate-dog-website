import { Link } from "@tanstack/react-router";
import { PawPrint, Menu, X, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Adopt", href: "#adopt" },
    { label: "About", href: "#about" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "py-3 glass-navbar shadow-soft translate-y-0"
          : "py-6 bg-transparent translate-y-0"
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="relative">
              <div className="w-11 h-11 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-soft group-hover:scale-110 group-hover:rotate-12 transition-bounce">
                <PawPrint className="w-6 h-6 text-primary-foreground group-hover:animate-paw-tap" />
              </div>
              {/* Floating paws on logo hover */}
              <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-smooth delay-100">
                <PawPrint className="w-4 h-4 text-primary animate-paw-walk" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-2xl tracking-tight text-foreground leading-none">
                Pawfect
              </span>
              <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] leading-none mt-1 opacity-80">
                Pet Haven
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center">
            <ul className="flex items-center gap-10 relative">
              {links.map((l) => (
                <li key={l.label} className="relative group/link">
                  <a
                    href={l.href}
                    className={cn(
                      "text-sm font-bold transition-all duration-300 relative z-10 py-1.5",
                      hoveredLink === l.label ? "text-primary" : "text-muted-foreground hover:text-foreground"
                    )}
                    onMouseEnter={() => setHoveredLink(l.label)}
                    onMouseLeave={() => setHoveredLink(null)}
                  >
                    {l.label}
                    {/* CSS Underline Animation */}
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary rounded-full transition-all duration-300 group-hover/link:w-full" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              variant="ghost"
              className="rounded-full font-bold hover:bg-primary/10 hover:text-primary transition-smooth"
            >
              Log In
            </Button>
            <Button className="rounded-full h-11 px-7 bg-gradient-primary text-primary-foreground font-bold shadow-soft hover:shadow-glow hover:scale-105 transition-bounce group">
              Join Us
              <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-smooth" />
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden w-11 h-11 rounded-2xl bg-card border border-border/50 flex items-center justify-center text-foreground hover:bg-muted transition-smooth"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="lg:hidden absolute top-full left-0 right-0 mt-2 mx-4 p-6 glass-navbar rounded-3xl shadow-soft animate-fade-in-up border border-border/50">
            <nav className="flex flex-col gap-4">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="flex items-center justify-between p-4 rounded-2xl hover:bg-primary/5 text-lg font-bold text-foreground group"
                  onClick={() => setOpen(false)}
                >
                  <span className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-smooth">
                      <PawPrint className="w-4 h-4 text-primary" />
                    </div>
                    {l.label}
                  </span>
                  <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-smooth" />
                </a>
              ))}
              <div className="h-px bg-border/50 my-2" />
              <Button className="w-full h-14 rounded-2xl bg-gradient-primary text-primary-foreground text-lg font-bold shadow-soft">
                Get Started 🐾
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
