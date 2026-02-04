"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { content } from "@/lib/content";

export const Hero: React.FC = () => {
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    // Fade from black after component mounts
    const timer = setTimeout(() => {
      setIsRevealed(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden vignette"
    >
      {/* Pure black background - theatrical void */}
      <div className="absolute inset-0 bg-[#000000]">
        {/* Film grain texture */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='2.5' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.08'/%3E%3C/svg%3E")`,
          }}
        />
        
        {/* Multiple spotlight orbs - theatrical lighting */}
        <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] animate-pulse" 
             style={{ animationDuration: '4s' }} />
        <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-accent/15 rounded-full blur-[100px] animate-pulse" 
             style={{ animationDelay: '1s', animationDuration: '5s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/10 rounded-full blur-[150px]" />
      </div>

      {/* Smoke layer at bottom */}
      <div className="smoke-layer bottom-0" />

      {/* Content - fades in with spotlight */}
      <div 
        className={`relative z-10 container-custom transition-all duration-2000 ${
          isRevealed ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ transitionDuration: '2000ms' }}
      >
        <div className="max-w-6xl mx-auto">
          {/* Main title - MASSIVE theatrical typography */}
          <div className="spotlight mb-8">
            <h1 
              className="font-display display-theatrical text-center mb-6 leading-[0.85] shadow-dramatic"
              style={{ 
                animationDelay: '500ms',
                fontWeight: 700
              }}
            >
              <span className="block stage-light-text">
                {content.hero.title}
              </span>
            </h1>
          </div>

          {/* Subtitle - typewriter effect */}
          <div className="text-center mb-6 overflow-hidden">
            <p 
              className={`text-2xl md:text-3xl lg:text-4xl text-accent font-light tracking-wide ${
                isRevealed ? 'typewriter' : 'opacity-0'
              }`}
              style={{ 
                animationDelay: '2500ms',
                display: 'inline-block'
              }}
            >
              {content.hero.subtitle}
            </p>
          </div>

          {/* Description */}
          <p 
            className="text-lg md:text-xl text-[#f5f5f5]/90 mb-12 max-w-3xl mx-auto text-center font-light leading-relaxed transition-all duration-1000 delay-[3000ms]"
            style={{
              opacity: isRevealed ? 1 : 0,
              transform: isRevealed ? 'translateY(0)' : 'translateY(20px)'
            }}
          >
            {content.hero.description}
          </p>

          {/* CTA Button - glowing stage light effect */}
          <div 
            className="text-center transition-all duration-1000 delay-[3500ms]"
            style={{
              opacity: isRevealed ? 1 : 0,
              transform: isRevealed ? 'translateY(0)' : 'translateY(20px)'
            }}
          >
            <Button 
              size="lg" 
              onClick={scrollToContact}
              className="glow-pulse text-xl px-12 py-6"
            >
              {content.hero.cta}
            </Button>
          </div>
        </div>

        {/* Scroll indicator - subtle bounce */}
        <div 
          className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce transition-opacity duration-1000 delay-[4000ms]"
          style={{ opacity: isRevealed ? 0.7 : 0 }}
        >
          <svg
            className="w-6 h-6 text-primary"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </div>
    </section>
  );
};
