"use client";

import { useEffect } from "react";

export function PortfolioMotion() {
  useEffect(() => {
    let dispose: (() => void) | undefined;
    let cancelled = false;

    async function mount() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"), import("gsap/ScrollTrigger")
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(".page-progress", {
          scaleX: 1, ease: "none",
          scrollTrigger: { start: 0, end: "max", scrub: true }
        });
        const portrait = document.querySelector(".executive-portrait img");
        const timeline = document.querySelector(".roles");
        const artwork = document.querySelector<HTMLElement>(".mandate-art");
        if (portrait && window.scrollY < 8 && !window.location.hash) {
          gsap.from(".hero-copy > *, .cover-proof, .cover-actions", {
            y: 12,
            duration: .68,
            stagger: .055,
            ease: "power3.out"
          });
        }
        function parallax(image: Element | null, trigger: Element, travel: number) {
          if (!image) return;
          gsap.fromTo(image, { scale: 1.16, yPercent: -travel }, {
            yPercent: travel, ease: "none",
            scrollTrigger: { trigger, start: "top bottom", end: "bottom top", scrub: .45 }
          });
        }

        const portraitFrame = portrait?.parentElement;
        if (portraitFrame) parallax(portrait, portraitFrame, 6);
        for (const figure of gsap.utils.toArray<HTMLElement>(".story-visual, .interview-image")) {
          parallax(figure.querySelector("img"), figure, 7);
        }
        const consolidation = document.querySelector(".consolidation");
        if (consolidation) gsap.fromTo(".legacy-platforms i", { scale: .72, opacity: .55 }, {
          scale: 1, opacity: 1, stagger: .015, ease: "power2.out",
          scrollTrigger: { trigger: consolidation, start: "top 84%", once: true }
        });
        if (timeline) gsap.to(timeline, {
          "--progress": 1, ease: "none",
          scrollTrigger: { trigger: timeline, start: "top 65%", end: "bottom 65%", scrub: .25 }
        });

        const rows = gsap.utils.toArray<HTMLElement>(".role");
        const triggers = rows.map((row) => ScrollTrigger.create({
          trigger: row, start: "top 65%", end: "bottom 65%", toggleClass: "is-current"
        }));

        let stopScene: (() => void) | undefined;
        let stopped = false;
        const observer = new IntersectionObserver(async ([entry]) => {
          if (!entry.isIntersecting || !artwork) return;
          observer.disconnect();
          try {
            const { mountSculpture } = await import("./sculpture");
            if (!stopped) stopScene = mountSculpture(artwork);
          } catch {
            // Keep the static poster if the optional renderer fails to load.
          }
        });
        if (artwork) observer.observe(artwork);

        return () => {
          stopped = true;
          observer.disconnect();
          stopScene?.();
          triggers.forEach((trigger) => trigger.kill(true));
          rows.forEach((row) => row.classList.remove("is-current"));
        };
      });
      dispose = () => media.revert();
    }

    function openLinkedDisclosure() {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target instanceof HTMLDetailsElement) target.open = true;
    }

    openLinkedDisclosure();
    window.addEventListener("hashchange", openLinkedDisclosure);
    const frame = requestAnimationFrame(() => { void mount().catch(() => {}); });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", openLinkedDisclosure);
      dispose?.();
    };
  }, []);

  return null;
}
