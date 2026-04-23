import { PawPrint, Instagram, Twitter, Facebook, Mail, ArrowRight, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-background pt-20 pb-10 relative overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter / CTA Section */}
        <div className="reveal bg-gradient-primary rounded-[2.5rem] p-8 md:p-16 shadow-glow mb-20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 opacity-10 rotate-12 -translate-y-1/2 translate-x-1/4 pointer-events-none group-hover:scale-110 transition-smooth duration-1000">
            <PawPrint className="w-64 h-64" />
          </div>
          
          <div className="grid lg:grid-cols-2 gap-10 items-center relative">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-black uppercase tracking-widest mb-4">
                <Heart className="w-3 h-3 fill-white" />
                Join the family
              </div>
              <h3 className="font-display text-3xl md:text-5xl font-black text-white leading-tight mb-4">
                Ready to find your <br className="hidden md:block" />
                pawfect match?
              </h3>
              <p className="text-white/80 text-lg font-medium">
                Subscribe to get the latest pups in your inbox.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 bg-white/10 backdrop-blur-xl p-2 rounded-3xl border border-white/20">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-transparent px-6 py-4 text-white placeholder:text-white/60 focus:outline-none font-bold"
              />
              <Button className="bg-white text-primary hover:bg-white/90 rounded-2xl h-14 px-8 font-black text-base shadow-soft group/btn">
                Subscribe
                <ArrowRight className="w-5 h-5 ml-2 group-hover/btn:translate-x-1 transition-smooth" />
              </Button>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20">
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-soft">
                <PawPrint className="w-6 h-6 text-primary-foreground animate-paw-tap" />
              </div>
              <div>
                <span className="font-display font-black text-2xl text-foreground leading-none block">Pawfect</span>
                <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] opacity-80">Pet Haven</span>
              </div>
            </div>
            <p className="text-muted-foreground font-medium leading-relaxed mb-8 max-w-sm">
              We're on a mission to connect every pet with their forever family. Because every wagging tail deserves a happy home.
            </p>
            <div className="flex gap-3">
              {[Instagram, Twitter, Facebook, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-11 h-11 rounded-2xl bg-card border border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary hover:scale-110 active:scale-95 transition-bounce shadow-card"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {[
            { title: "Company", links: ["About Us", "Our Mission", "Shelters", "Careers"] },
            { title: "Services", links: ["Adoption", "Daycare", "Grooming", "Training"] },
            { title: "Legal", links: ["Privacy Policy", "Terms of Use", "Cookie Policy", "Contact"] },
          ].map((col, idx) => (
            <div key={col.title} className={idx === 2 ? "col-span-2 md:col-span-1" : ""}>
              <h4 className="font-display font-black text-foreground uppercase tracking-widest text-xs mb-6 opacity-60">
                {col.title}
              </h4>
              <ul className="space-y-4">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm font-bold text-muted-foreground hover:text-primary transition-all duration-300 flex items-center group/link relative pl-0 hover:pl-6">
                      <PawPrint className="absolute left-0 w-4 h-4 text-primary opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all duration-300" />
                      <span className="transition-all duration-300">{l}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm font-bold text-muted-foreground text-center">
            © 2026 youthink. Built with 💛 for our furry friends.
          </p>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-sm font-black text-primary">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <Heart className="w-4 h-4 fill-primary" />
              </div>
              10,000+ Adoptions
            </div>
            <div className="h-4 w-px bg-border/50 hidden sm:block" />
            <div className="text-sm font-bold text-muted-foreground flex items-center gap-2">
              <span className="text-xl animate-wag inline-block">🐕</span>
              Wagging since 2024
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
