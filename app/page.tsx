import { Suspense } from "react";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Connect from "@/components/Connect";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="flex-1">
        <Hero />
        <About />
        <Suspense fallback={<div className="py-24 text-center text-foreground/40">Loading projects…</div>}>
          <Projects />
        </Suspense>
        <Connect />
      </main>
      <Footer />
    </div>
  );
}
