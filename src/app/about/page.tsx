import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AboutSection from "@/components/AboutSection";
import TeamSection from "@/components/TeamSection";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Про нас — Команда та досвід | DigitalKiss",
  description:
    "Дізнайтеся більше про IT-студію DigitalKiss: понад 10 років досвіду у створенні веб-сайтів, мобільних додатків, ігор, 2D/3D дизайну та SEO.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      <Header />
      <main className="flex-1 pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
          <Link
            href="/"
            className="text-xs uppercase tracking-widest text-cyan-400 hover:text-cyan-300 font-mono"
          >
            &larr; На головну
          </Link>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white mt-4">
            Про компанію DigitalKiss
          </h1>
          <p className="text-zinc-300 text-base sm:text-lg max-w-3xl mt-4 leading-relaxed">
            DigitalKiss — це незалежна українська IT-студія повного циклу. Понад 10 років ми допомагаємо бізнесам та стартапам перетворювати ідеї на швидкі веб-платформи, мобільні додатки, ігри та впізнавані цифрові бренди.
          </p>
        </div>
        <AboutSection />
        <TeamSection />
      </main>
      <Footer />
    </div>
  );
}
