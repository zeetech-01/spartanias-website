import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Keep this list focused on actual content cards. The same reveal system
// is used across the homepage and inner pages for a consistent experience.
const CARD_SELECTORS = [
  ".service-card",
  ".services-list-card",
  ".approach-card",
  ".projects-preview-card",
  ".gallery-card",
  ".how-we-work-card",
  ".vision-card",
  ".mission-card",
].join(",");

function ScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    const main = document.querySelector("main");
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!main) return;

    const cards = main.querySelectorAll(CARD_SELECTORS);

    // Keep content immediately visible for visitors who prefer reduced
    // motion or browsers that do not support IntersectionObserver.
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      cards.forEach((card) => {
        card.dataset.scrollReveal = "true";
        card.dataset.revealed = "true";
      });
      return;
    }

    // A fresh set per effect setup also makes this work correctly in
    // React StrictMode, which intentionally runs effects twice in development.
    const observedCards = new WeakSet();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.dataset.revealed = "true";
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    const observeCards = () => {
      main.querySelectorAll(CARD_SELECTORS).forEach((card) => {
        if (observedCards.has(card)) return;

        const siblings = Array.from(card.parentElement?.children ?? []).filter(
          (element) => element.matches(CARD_SELECTORS)
        );
        const cardIndex = Math.max(siblings.indexOf(card), 0);
        const delay = Math.min(cardIndex, 3) * 90;

        observedCards.add(card);
        card.dataset.scrollReveal = "true";
        card.style.setProperty("--reveal-delay", `${delay}ms`);
        observer.observe(card);
      });
    };

    observeCards();

    // Re-check when filters, carousels, or other page interactions add cards.
    const mutationObserver = new MutationObserver(observeCards);
    mutationObserver.observe(main, {
      childList: true,
      subtree: true,
    });

    return () => {
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}

export default ScrollReveal;
