"use client";

import Image from "next/image";
import { useInView } from "@/hooks/useInView";

export default function About() {
  const { ref, inView } = useInView();

  return (
    <section
      id="about"
      ref={ref}
      className={`border-t border-foreground/10 transition-all duration-700 ease-out ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="max-w-3xl mx-auto px-6 py-16 sm:py-24">
        <div className="flex flex-col sm:flex-row gap-10 sm:gap-16 items-start">
          <div className="shrink-0">
            <Image
              src="/profile.jpg"
              alt="Seth Bossingham"
              width={160}
              height={160}
              className="rounded-lg object-cover w-32 h-36 sm:w-40 sm:h-48"
              priority
            />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold tracking-tight mb-5">
              Full-stack engineer.<br />
              <span className="text-foreground/40 font-normal">Builder at heart.</span>
            </h2>
            <div className="space-y-4 text-foreground/70 leading-relaxed">
              <p>
                I love the craft of building things well and shipping fast — code quality,
                system design, and efficiency at every level, from developer workflows
                to end-user experience.
              </p>
              <p>
                Laravel is my primary framework. I gravitate toward demanding technical
                problems that require both precision and architectural thinking.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
