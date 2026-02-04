import React from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { content } from "@/lib/content";

const iconMap = {
  setup: (
    <svg className="w-12 h-12" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
  hospitality: (
    <svg className="w-12 h-12" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
    </svg>
  ),
  management: (
    <svg className="w-12 h-12" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
    </svg>
  )
};

// Roman numerals for theatrical Acts
const actNumbers = ["I", "II", "III"];

// Vertical offsets for staggered effect
const offsets = ["-translate-y-8", "translate-y-0", "translate-y-8"];

export const Services: React.FC = () => {
  return (
    <section id="services" className="section-padding bg-surface relative overflow-hidden">
      {/* Theatrical lighting - multiple sources */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <AnimatedSection>
          <SectionHeading
            title={content.services.title}
            subtitle={content.services.subtitle}
          />
        </AnimatedSection>

        {/* Three Acts - staggered cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {content.services.pillars.map((pillar, index) => (
            <AnimatedSection 
              key={pillar.id} 
              delay={index * 150}
              className={`${offsets[index]} hidden md:block`}
            >
              <Card hover className="h-full relative overflow-visible curtain-reveal-left spotlight-hover velvet-accent-bottom">
                {/* Act number label */}
                <div className="absolute -top-3 left-6 bg-surface border border-primary/30 px-4 py-1 rounded-full">
                  <span className="text-xs font-display text-primary tracking-widest">
                    ACT {actNumbers[index]}
                  </span>
                </div>

                {/* Curtain top decoration */}
                <div className="absolute top-0 left-0 right-0 h-4 opacity-30">
                  <svg viewBox="0 0 100 10" preserveAspectRatio="none" className="w-full h-full">
                    <defs>
                      <pattern id={`curtain-${index}`} x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
                        <path d="M0,0 Q5,10 10,0" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary" />
                      </pattern>
                    </defs>
                    <rect width="100" height="10" fill={`url(#curtain-${index})`} />
                  </svg>
                </div>

                {/* Icon */}
                <div className="text-primary mb-4 mt-8 spotlight">
                  {iconMap[pillar.icon as keyof typeof iconMap]}
                </div>

                {/* Title */}
                <h3 className="font-display text-2xl font-semibold mb-4 text-[#f5f5f5] shadow-dramatic">
                  {pillar.title}
                </h3>

                {/* Description */}
                <p className="text-muted leading-relaxed mb-6">
                  {pillar.description}
                </p>

                {/* Decorative bottom accent */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
              </Card>
            </AnimatedSection>
          ))}

          {/* Mobile view - no vertical offsets */}
          {content.services.pillars.map((pillar, index) => (
            <AnimatedSection 
              key={`mobile-${pillar.id}`} 
              delay={index * 150}
              className="md:hidden"
            >
              <Card hover className="h-full relative overflow-visible spotlight-hover velvet-accent-bottom">
                {/* Act number label */}
                <div className="absolute -top-3 left-6 bg-surface border border-primary/30 px-4 py-1 rounded-full">
                  <span className="text-xs font-display text-primary tracking-widest">
                    ACT {actNumbers[index]}
                  </span>
                </div>

                {/* Icon */}
                <div className="text-primary mb-4 mt-6">
                  {iconMap[pillar.icon as keyof typeof iconMap]}
                </div>

                {/* Title */}
                <h3 className="font-display text-2xl font-semibold mb-4 text-[#f5f5f5]">
                  {pillar.title}
                </h3>

                {/* Description */}
                <p className="text-muted leading-relaxed">
                  {pillar.description}
                </p>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};
