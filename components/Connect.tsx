"use client";

import { useInView } from "@/hooks/useInView";

const links = [
  {
    label: "GitHub",
    href: "https://github.com/sethingham",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/sethingham",
  },
  {
    label: "Email",
    href: "mailto:seth@iamseth.com",
  },
];

export default function Connect() {
  const { ref, inView } = useInView();

  return (
    <section
      id="connect"
      ref={ref}
      className="relative bg-cover bg-top"
      style={{ backgroundImage: "url('/connect-bg.png')" }}
    >
      <div className="absolute inset-0 bg-black/70" />
      <div
        className={`relative z-10 max-w-3xl mx-auto px-6 py-16 sm:py-24 text-white transition-all duration-700 ease-out ${
          inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <p className="text-white/50 mb-10 text-sm">Thanks for looking.</p>
        <div className="flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto") ? undefined : "_blank"}
              rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              className="group flex items-center gap-3 text-2xl sm:text-3xl font-bold tracking-tight w-fit hover:text-white/60 transition-colors cursor-pointer"
            >
              {link.label}
              <span className="text-lg font-light opacity-40 group-hover:translate-x-1 transition-transform duration-200">→</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
