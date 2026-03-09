import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Connect from "@/components/Connect";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="flex-1">
        <Hero />
        <About />
        <Connect />
      </main>
      <Footer />
    </div>
  );
}
