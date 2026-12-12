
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
            root.querySelectorAll<HTMLVideoElement>("video[autoplay]").forEach((video) => video.pause());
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

            // Public page sections rise into view with a gentle opacity fade.
            gsap.utils.toArray<HTMLElement>(".cr-home > section:not(.cr-hero):not(.cr-capability-strip), .cr-page > section:not(.cr-page-hero):not(.cr-detail-hero)").forEach((section) => {
                gsap.from(section, {
                    y: 28,
                    opacity: 0,
                    duration: 0.75,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: section,
                        start: "top 90%",
                        toggleActions: "play none none none",
                    },
                });
            });

            // Draw the embedded-system wiring when its illustration enters view.
            gsap.utils.toArray<HTMLElement>(".cr-board-visual").forEach((board) => {
                const wiring = board.querySelectorAll<HTMLElement>(".cr-board-line");
                const nodes = board.querySelectorAll<HTMLElement>(".cr-board-node");
                const circuitTimeline = gsap.timeline({
                    scrollTrigger: {
                        trigger: board,
                        start: "top 82%",
                        toggleActions: "play none none none",
                        once: true,
                    },
                    onStart: () => board.classList.add("is-powered"),
                });

                circuitTimeline
                    .fromTo(wiring, { clipPath: "inset(0 100% 0 0)" }, {
                        clipPath: "inset(0 0% 0 0)",
                        duration: 0.9,
                        stagger: 0.2,
                        ease: "power2.inOut",
                    })
                    .fromTo(nodes, { autoAlpha: 0, y: 8, scale: 0.92 }, {
                        autoAlpha: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.5,
                        stagger: 0.14,
                        ease: "back.out(1.5)",
                    }, "-=0.2");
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
