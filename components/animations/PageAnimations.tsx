
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function PageAnimations({
    children,
}: {
    children: React.ReactNode;
}) {
    const rootRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const root = rootRef.current;
        if (!root) return;

        // Respect accessibility settings
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        const ctx = gsap.context(() => {

            // HERO ENTRANCE
            const heroTimeline = gsap.timeline({
                defaults: {
                    ease: "power3.out",
                },
            });

            heroTimeline
                .from("[data-hero-eyebrow]", {
                    y: 20,
                    opacity: 0,
                    duration: 0.6,
                })
                .from(
                    "[data-hero-title]",
                    {
                        y: 60,
                        opacity: 0,
                        duration: 1,
                    },
                    "-=0.3"
                )
                .from(
                    "[data-hero-description]",
                    {
                        y: 30,
                        opacity: 0,
                        duration: 0.8,
                    },
                    "-=0.5"
                )
                .from(
                    "[data-hero-actions]",
                    {
                        y: 20,
                        opacity: 0,
                        duration: 0.7,
                    },
                    "-=0.4"
                )
                .from(
                    "[data-hero-proof]",
                    {
                        y: 20,
                        opacity: 0,
                        duration: 0.6,
                    },
                    "-=0.3"
                );

            // HERO ART
            gsap.from("[data-hero-art]", {
                opacity: 0,
                scale: 0.85,
                rotate: 3,
                duration: 1.2,
                ease: "power3.out",
                delay: 0.3,
            });

            // SECTION HEADINGS
            gsap.utils.toArray<HTMLElement>("[data-reveal-heading]").forEach((element) => {
                gsap.from(element, {
                    y: 50,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: element,
                        start: "top 85%",
                        toggleActions: "play none none none",
                    },
                });
            });

            // STAGGER ELEMENTS
            gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
                const items = group.querySelectorAll("[data-stagger-item]");

                gsap.from(items, {
                    y: 45,
                    opacity: 0,
                    scale: 0.96,
                    duration: 0.7,
                    stagger: 0.12,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: group,
                        start: "top 85%",
                        toggleActions: "play none none none",
                    },
                });
            });

            // SIMPLE REVEAL
            gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
                gsap.from(element, {
                    y: 40,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: element,
                        start: "top 88%",
                        toggleActions: "play none none none",
                    },
                });
            });

            // HERO ART FLOATING ANIMATION
            gsap.to("[data-hero-art]", {
                y: -12,
                duration: 3,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            });

            // FLOATING NOTE
            gsap.to("[data-floating-note]", {
                y: -8,
                duration: 2.5,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            });

            // PARALLAX
            gsap.to("[data-parallax]", {
                y: -60,
                ease: "none",
                scrollTrigger: {
                    trigger: "[data-parallax]",
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1,
                },
            });

        }, root);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={rootRef} className="animation-root">
            {children}
        </div>
    );
}
