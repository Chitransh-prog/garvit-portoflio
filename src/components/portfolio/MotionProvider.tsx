"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import AOS from "aos";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Initialize AOS once and refresh on every route navigation
  useEffect(() => {
    AOS.init({
      duration: 650,
      easing: "ease-out-cubic",
      once: true,
      offset: 48,
      disable: () =>
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      AOS.refreshHard();
    }, 80);

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Hero staggered entrance
        const heroItems = document.querySelectorAll('[data-gsap="hero"]');
        if (heroItems.length > 0) {
          gsap.fromTo(
            heroItems,
            { y: 26, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.78,
              stagger: 0.085,
              ease: "power3.out",
              clearProps: "transform",
            }
          );
        }

        // Ambient floating drift on risograph edge shapes
        document.querySelectorAll<HTMLElement>('[data-gsap="float"]').forEach((el, idx) => {
          const yAmt = Number(el.dataset.floatY || 14);
          const rotAmt = Number(el.dataset.floatRot || 4);
          gsap.to(el, {
            y: yAmt,
            rotation: idx % 2 === 0 ? rotAmt : -rotAmt,
            duration: 3.4 + (idx % 3) * 0.7,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        });

        // Scroll-linked parallax drift
        document.querySelectorAll<HTMLElement>('[data-gsap="parallax"]').forEach((el) => {
          const speed = Number(el.dataset.speed || 50);
          gsap.fromTo(
            el,
            { y: -speed * 0.35 },
            {
              y: speed,
              ease: "none",
              scrollTrigger: {
                trigger: el.closest("section") || el,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.9,
              },
            }
          );
        });

        // Playful sticker pop + gentle wobble
        document.querySelectorAll<HTMLElement>('[data-gsap="sticker"]').forEach((el) => {
          gsap.fromTo(
            el,
            { scale: 0.6, rotation: -18, opacity: 0 },
            {
              scale: 1,
              rotation: 6,
              opacity: 1,
              duration: 0.7,
              delay: 0.35,
              ease: "back.out(2)",
            }
          );
          gsap.to(el, {
            rotation: -6,
            duration: 2.6,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: 1.05,
          });
        });

        // Hand-drawn vertical line reveal
        document.querySelectorAll<SVGPathElement>('[data-gsap="line-draw"]').forEach((path) => {
          const len = path.getTotalLength ? path.getTotalLength() : 120;
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(path, {
            strokeDashoffset: 0,
            duration: 1.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: path,
              start: "top 85%",
              once: true,
            },
          });
        });

        // Slow ambient rotation (e.g. starburst behind hero portrait)
        document.querySelectorAll<SVGElement | HTMLElement>('[data-gsap="spin-slow"]').forEach((el) => {
          gsap.to(el, {
            rotation: 360,
            duration: 28,
            repeat: -1,
            ease: "none",
            transformOrigin: "center center",
          });
        });

        // Floating bottom dock subtle entrance
        const dock = document.querySelector('[data-gsap="dock"]');
        if (dock) {
          gsap.fromTo(
            dock,
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, delay: 0.4, ease: "power3.out" }
          );
        }

        // Scroll-triggered staggered cards inside grids
        document.querySelectorAll<HTMLElement>('[data-gsap="stagger-group"]').forEach((group) => {
          const children = group.querySelectorAll<HTMLElement>('[data-gsap="stagger-item"]');
          if (children.length === 0) return;
          gsap.fromTo(
            children,
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: group,
                start: "top 86%",
                once: true,
              },
            }
          );
        });
      });
    });

    ScrollTrigger.refresh();

    return () => {
      window.clearTimeout(timer);
      ctx.revert();
      mm.revert();
    };
  }, [pathname]);

  return <>{children}</>;
}
