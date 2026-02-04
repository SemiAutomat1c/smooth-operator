import React from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { content } from "@/lib/content";

// Define card size variants for masonry layout
const cardSizes = [
  { span: "lg:col-span-2 lg:row-span-2", height: "h-96" }, // Large featured - index 0
  { span: "lg:col-span-1", height: "h-48" },                 // Small - index 1
  { span: "lg:col-span-1", height: "h-64" },                 // Medium - index 2
  { span: "lg:col-span-2", height: "h-56" },                 // Wide - index 3
  { span: "lg:col-span-1", height: "h-72" },                 // Tall - index 4
  { span: "lg:col-span-1", height: "h-48" },                 // Small - index 5
  { span: "lg:col-span-1", height: "h-64" },                 // Medium - index 6
];

export const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="section-padding relative">
      {/* Background ambient light */}
      <div className="absolute inset-0 opacity-50">
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        <AnimatedSection>
          <SectionHeading
            title={content.portfolio.title}
            subtitle={content.portfolio.subtitle}
          />
        </AnimatedSection>

        {/* Staggered Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-auto">
          {content.portfolio.projects.map((project, index) => {
            const sizeConfig = cardSizes[index % cardSizes.length];
            const isEven = index % 2 === 0;
            
            return (
              <AnimatedSection 
                key={project.id} 
                delay={index * 100}
                className={`${sizeConfig.span} ${isEven ? 'lg:translate-y-4' : ''}`}
              >
                <Card 
                  hover 
                  className="group overflow-hidden p-0 h-full spotlight-hover desaturate"
                >
                  {/* Image placeholder with gradient */}
                  <div className={`relative ${sizeConfig.height} bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden`}>
                    {/* Overlay that lightens on hover */}
                    <div className="absolute inset-0 bg-background/80 group-hover:bg-background/40 transition-all duration-500" />
                    
                    {/* Centered icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg
                        className="w-16 h-16 text-primary/40 group-hover:text-primary/70 transition-all duration-500 group-hover:scale-110"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>

                    {/* Category badge with velvet accent */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="glass px-3 py-1 text-xs font-medium text-primary rounded-full border border-primary/30 group-hover:border-primary/60 transition-all velvet-accent-bottom">
                        {project.category}
                      </span>
                    </div>

                    {/* Dramatic shadow overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
                  </div>

                  {/* Content */}
                  <div className="p-6 bg-surface/50 backdrop-blur-sm">
                    <h3 className="font-display text-2xl font-semibold mb-2 text-[#f5f5f5] group-hover:text-primary transition-colors shadow-dramatic">
                      {project.name}
                    </h3>
                    <p className="text-muted group-hover:text-[#f5f5f5] transition-colors">
                      {project.description}
                    </p>
                  </div>
                </Card>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
};
