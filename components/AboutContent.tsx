"use client";

import Image from "next/image";
import { useInView } from "@/hooks/useInView";

interface Props {
  bio: string;
}

export default function AboutContent({ bio }: Props) {
  const { ref, inView } = useInView();

  return (
    <section
      id="about"
      ref={ref}
      className={`border-t border-foreground/10 transition-all duration-700 ease-out ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 py-16 sm:py-24">
        <div className="flex flex-col sm:flex-row gap-10 sm:gap-16 items-start">
          <div className="w-full sm:w-1/2 shrink-0">
            <Image
              src="/profile.jpg"
              alt="Seth Bossingham"
              width={475}
              height={342}
              className="rounded-lg object-cover w-full h-auto"
              priority
            />
          </div>
          <div className="w-full sm:w-1/2">
            <h2 className="text-2xl font-bold tracking-tight mb-5">
              Full-stack engineer.<br />
              <span className="text-foreground/40 font-normal">Builder at heart.</span>
            </h2>
            <div className="space-y-4 text-foreground/70 leading-relaxed">
              <p>{bio}</p>
              <p>
                P.S. The theme toggle in the top right has a few surprises...give it a try.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
