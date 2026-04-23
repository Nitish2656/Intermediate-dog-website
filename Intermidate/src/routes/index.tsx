import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Adoption } from "@/components/Adoption";
import { Stats } from "@/components/Stats";
import { Testimonials } from "@/components/Testimonials";
import { Footer } from "@/components/Footer";
import { AIChatbot } from "@/components/AIChatbot";
import { PawTrail } from "@/components/PawTrail";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pawfect - Find Your Perfect Companion 🐶 | Pet Adoption & Care" },
      { name: "description", content: "Adopt, care, and love - all in one place. Connect with verified shelters, expert pet care services, and find your perfect furry friend at Pawfect." },
      { property: "og:title", content: "Pawfect - Find Your Perfect Companion" },
      { property: "og:description", content: "Adopt, care, and love. Verified shelters, expert pet care, and AI-powered matching to find your perfect pet." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <PawTrail />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Adoption />
        <Stats />
        <Testimonials />
      </main>
      <Footer />
      <AIChatbot />
    </div>
  );
}
