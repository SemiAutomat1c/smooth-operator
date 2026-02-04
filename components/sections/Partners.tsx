"use client";

import React from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { content } from "@/lib/content";

export const Partners: React.FC = () => {
  return (
    <section id="partners" className="section-padding bg-background overflow-hidden relative film-perforation-top film-perforation-bottom">
      {/* Film strip gradient background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-surface to-transparent" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-surface to-transparent" />
      </div>

      {/* Subtle spotlight in center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] bg-primary/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <AnimatedSection>
          <SectionHeading title={content.partners.title} />
        </AnimatedSection>

        <AnimatedSection delay={200}>
          <div className="relative">
            {/* Fade edges - cinematic */}
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />

            {/* Scrolling marquee - film credits style */}
            <div className="flex gap-16 animate-scroll">
              {/* First set */}
              {content.partners.list.map((partner, index) => (
                <div
                  key={`partner-1-${index}`}
                  className="flex-shrink-0 px-8 py-6 min-w-[220px] flex items-center justify-center group cursor-pointer transition-all duration-300"
                >
                  <span className="text-lg font-display font-medium text-muted/60 group-hover:text-primary transition-all duration-300 tracking-wide">
                    {partner.name}
                  </span>
                </div>
              ))}
              {/* Duplicate set for seamless loop */}
              {content.partners.list.map((partner, index) => (
                <div
                  key={`partner-2-${index}`}
                  className="flex-shrink-0 px-8 py-6 min-w-[220px] flex items-center justify-center group cursor-pointer transition-all duration-300"
                >
                  <span className="text-lg font-display font-medium text-muted/60 group-hover:text-primary transition-all duration-300 tracking-wide">
                    {partner.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Decorative film elements */}
        <div className="mt-12 flex justify-center gap-2 opacity-30">
          <div className="w-2 h-2 rounded-full bg-primary" />
          <div className="w-2 h-2 rounded-full bg-accent" />
          <div className="w-2 h-2 rounded-full bg-primary" />
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-scroll {
          animation: scroll 40s linear infinite;
        }

        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};
