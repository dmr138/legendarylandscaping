"use client";

import React, { useState, useEffect } from "react";
import { ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      setIsVisible(scrollTop > 120);
    };

    // Set initial state in case user lands mid-page.
    toggleVisibility();
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-4 z-50 transition-all animate-in fade-in slide-in-from-bottom-4 sm:bottom-8 sm:right-8">
      <Button
        variant="outline"
        size="icon"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="h-12 w-12 rounded-full border-2 border-green-900 bg-green-800 text-white shadow-lg ring-2 ring-green-300 transition-all duration-200 hover:scale-110 hover:-translate-y-0.5 hover:bg-green-700"
      >
        <ChevronUp className="h-6 w-6" />
      </Button>
    </div>
  );
}