"use client";

import React from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { content } from "@/lib/content";

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Grand finale lighting - maximum theatrical */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-primary/15 rounded-full blur-[150px] animate-pulse" 
           style={{ animationDuration: '5s' }} />
      <div className="absolute bottom-1/4 right-1/3 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[120px] animate-pulse" 
           style={{ animationDelay: '2s', animationDuration: '6s' }} />
      
      {/* Sparkles floating */}
      <div className="absolute top-20 right-1/4 text-4xl opacity-40 animate-pulse" style={{ animationDuration: '3s' }}>✧</div>
      <div className="absolute top-40 left-1/3 text-3xl opacity-30 animate-pulse" style={{ animationDelay: '1s', animationDuration: '4s' }}>✧</div>
      <div className="absolute bottom-32 right-1/3 text-4xl opacity-35 animate-pulse" style={{ animationDelay: '2s', animationDuration: '3.5s' }}>✧</div>

      <div className="container-custom relative z-10">
        <AnimatedSection>
          <SectionHeading
            title={content.contact.title}
            subtitle={content.contact.subtitle}
          />
        </AnimatedSection>

        {/* VIP Invitation Card - single large card */}
        <AnimatedSection delay={200}>
          <div className="max-w-3xl mx-auto">
            <div className="relative glass rounded-2xl overflow-hidden spotlight velvet-accent">
              {/* Film grain overlay */}
              <div 
                className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='2.5' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.08'/%3E%3C/svg%3E")`,
                }}
              />

              {/* VIP Header */}
              <div className="bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 border-b border-primary/30 px-8 py-4">
                <p className="text-center font-display text-sm tracking-[0.3em] text-primary uppercase">
                  VIP Invitation
                </p>
              </div>

              {/* Content */}
              <div className="p-8 md:p-12 space-y-8">
                {/* Contact Info Grid */}
                <div className="space-y-6">
                  {/* Phone */}
                  <div className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-all">
                      <svg className="w-6 h-6 text-primary" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                        <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-muted mb-1">Telefoon</p>
                      <a href={`tel:${content.contact.phone}`} className="text-lg text-[#f5f5f5] hover:text-primary transition-colors font-display">
                        {content.contact.phone}
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-all">
                      <svg className="w-6 h-6 text-primary" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-muted mb-1">Email</p>
                      <a href={`mailto:${content.contact.email}`} className="text-lg text-[#f5f5f5] hover:text-primary transition-colors font-display">
                        {content.contact.email}
                      </a>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-all">
                      <svg className="w-6 h-6 text-primary" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                        <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-muted mb-1">Locatie</p>
                      <p className="text-lg text-[#f5f5f5] font-display">{content.contact.address}</p>
                    </div>
                  </div>
                </div>

                {/* Decorative divider */}
                <div className="flex items-center gap-4 py-4">
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
                  <div className="text-primary text-2xl">✧</div>
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
                </div>

                {/* CTA Button - maximum glow */}
                <div className="text-center">
                  <Button 
                    size="lg" 
                    onClick={() => window.location.href = `mailto:${content.contact.email}`}
                    className="glow-pulse text-xl px-12 py-6 shadow-dramatic"
                  >
                    {content.contact.cta}
                  </Button>
                </div>
              </div>

              {/* Ticket tear line at bottom */}
              <div className="border-t border-dashed border-primary/30 px-8 py-3 bg-surface/30">
                <p className="text-center text-xs text-muted font-display tracking-widest">
                  SMOOTH OPERATORS • ESTABLISHED 2000
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Final sparkle decoration */}
        <AnimatedSection delay={400}>
          <div className="mt-12 flex justify-center gap-3 text-primary/40 text-2xl">
            <span className="animate-pulse" style={{ animationDuration: '2s' }}>✧</span>
            <span className="animate-pulse" style={{ animationDelay: '0.5s', animationDuration: '2.5s' }}>✧</span>
            <span className="animate-pulse" style={{ animationDuration: '3s' }}>✧</span>
            <span className="animate-pulse" style={{ animationDelay: '1s', animationDuration: '2s' }}>✧</span>
            <span className="animate-pulse" style={{ animationDelay: '0.3s', animationDuration: '2.7s' }}>✧</span>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};
