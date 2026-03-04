"use client";

import { useEffect } from "react";

export default function ScrollAnimationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("sa-visible");
            // Once visible, stop observing (animation plays once)
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,      // trigger when 12% of element is visible
        rootMargin: "0px 0px -40px 0px", // slightly before bottom of viewport
      }
    );

    // Observe all elements with scroll-animation classes
    const selectors = [
      ".sa-fade-up",
      ".sa-fade-in",
      ".sa-fade-left",
      ".sa-fade-right",
      ".sa-scale-up",
      ".sa-blur-in",
    ];

    const elements = document.querySelectorAll(selectors.join(","));
    elements.forEach((el) => observer.observe(el));

    // Re-run observer on DOM changes (e.g. dynamic content)
    const mutationObserver = new MutationObserver(() => {
      const newElements = document.querySelectorAll(
        selectors.map((s) => `${s}:not(.sa-observed)`).join(",")
      );
      newElements.forEach((el) => {
        el.classList.add("sa-observed");
        observer.observe(el);
      });
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return <>{children}</>;
}