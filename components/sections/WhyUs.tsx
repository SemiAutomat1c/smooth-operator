import React from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { content } from "@/lib/content";

export const WhyUs: React.FC = () => {
  return (
    <section id="why-us" className="section-padding bg-surface relative overflow-hidden">
      {/* Ambient lighting - cool tones */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-cool/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <AnimatedSection>
          <SectionHeading
            title={content.whyUs.title}
            align="left"
          />
        </AnimatedSection>

        {/* Asymmetric 60/40 split */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          {/* Left column - Text content (60%) */}
          <AnimatedSection delay={200} className="lg:col-span-3">
            <div className="space-y-6">
              {content.whyUs.paragraphs.map((paragraph, index) => (
                <div key={index}>
                  <p className="text-lg text-muted leading-relaxed">
                    {paragraph}
                  </p>
                  
                  {/* Pull-quote after second paragraph */}
                  {index === 1 && (
                    <blockquote className="mt-8 mb-8 border-l-4 border-primary pl-6 italic">
                      <p className="font-display text-3xl md:text-4xl text-accent shadow-dramatic leading-tight">
                        "Uw visie is onze missie"
                      </p>
                    </blockquote>
                  )}
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Right column - Visual element (40%) */}
          <AnimatedSection delay={400} className="lg:col-span-2">
            <div className="relative">
              {/* Main stat card with spotlight */}
              <div className="relative h-96 rounded-2xl glass overflow-hidden spotlight velvet-accent">
                {/* Background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-surface to-accent/10" />
                
                {/* Film grain overlay */}
                <div 
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='2.5' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.08'/%3E%3C/svg%3E")`,
                  }}
                />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                  {/* Large number */}
                  <div className="font-display display-massive gradient-text mb-4 shadow-dramatic">
                    20+
                  </div>
                  
                  {/* Label */}
                  <p className="text-2xl text-[#f5f5f5] font-light tracking-wider mb-6">
                    Jaar ervaring
                  </p>

                  {/* Decorative line */}
                  <div className="w-24 h-px bg-gradient-to-r from-transparent via-primary to-transparent mb-6" />

                  {/* Additional stats */}
                  <div className="space-y-2">
                    <p className="text-muted text-sm uppercase tracking-widest">
                      Meer dan 500 evenementen
                    </p>
                    <p className="text-muted text-sm uppercase tracking-widest">
                      Door heel Nederland
                    </p>
                  </div>
                </div>

                {/* Corner accent - theatrical curtain effect */}
                <div className="absolute top-0 right-0 w-32 h-32 opacity-20">
                  <svg viewBox="0 0 100 100" className="text-velvet">
                    <path d="M 100 0 L 100 100 L 0 0 Z" fill="currentColor" />
                  </svg>
                </div>
              </div>

              {/* Floating accent element */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl" />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};
