"use client";

import React from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { content } from "@/lib/content";

export const CustomSolutions: React.FC = () => {
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="maatwerk" className="section-padding">
      <div className="container-custom">
        <AnimatedSection>
          <div className="max-w-4xl mx-auto text-center glass rounded-2xl p-12 md:p-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 gradient-text">
              {content.customSolutions.title}
            </h2>
            <p className="text-lg md:text-xl text-muted mb-8 leading-relaxed">
              {content.customSolutions.description}
            </p>
            <Button size="lg" onClick={scrollToContact}>
              {content.customSolutions.cta}
            </Button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};
