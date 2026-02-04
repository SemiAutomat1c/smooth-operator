import React from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  className?: string;
  children: React.ReactNode;
  hover?: boolean;
  spotlight?: boolean;
}

export const Card: React.FC<CardProps> = ({ className, children, hover = false, spotlight = false }) => {
  return (
    <div
      className={cn(
        "glass rounded-lg p-6",
        hover && "glass-hover cursor-pointer",
        spotlight && "spotlight-hover",
        className
      )}
    >
      {children}
    </div>
  );
};
