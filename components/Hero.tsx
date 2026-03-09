import RainOverlay from "./RainOverlay";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex items-center justify-center min-h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/hero-bg.jpg')" }}
    >
      <div className="absolute inset-0 bg-black/40" />
      <div
        className="relative z-10 px-6 py-24 sm:py-36 text-center text-white"
        style={{ fontFamily: "var(--font-lato), 'Helvetica Neue', Helvetica, Arial, sans-serif" }}
      >
        <h1
          className="text-5xl sm:text-6xl font-bold tracking-tight mb-4"
          style={{ textShadow: "0 2px 4px rgba(0,0,0,0.5), 0 4px 16px rgba(0,0,0,0.4)" }}
        >
          Hello.
        </h1>
        <p
          className="text-2xl sm:text-3xl font-light"
          style={{ textShadow: "0 2px 4px rgba(0,0,0,0.5), 0 4px 16px rgba(0,0,0,0.4)" }}
        >
          I am Seth Bossingham.
        </p>
      </div>
      <RainOverlay />
      {/* Subtle rainbow at the bottom — only visible in rainy mode */}
      <div
        className="absolute bottom-0 left-0 right-0 h-6 opacity-0 rainy:opacity-100 transition-opacity duration-700 pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, #f87171, #fb923c, #facc15, #4ade80, #60a5fa, #818cf8, #e879f9)",
          maskImage: "linear-gradient(to top, rgba(0,0,0,0.5), transparent)",
          WebkitMaskImage: "linear-gradient(to top, rgba(0,0,0,0.5), transparent)",
        }}
      />
    </section>
  );
}
