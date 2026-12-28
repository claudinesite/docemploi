"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Toutes les animations du site, pilotées par des attributs data-*.
 * Sans JavaScript ou avec « réduire les animations », le contenu reste visible.
 */
export default function Mouvement() {
    const chemin = usePathname();

    // Défilement fluide (souris et pavé tactile ; le tactile garde le défilement natif)
    useEffect(() => {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const l = new Lenis({ lerp: 0.12, anchors: { offset: -90 } });
        const tic = (t: number) => l.raf(t * 1000);
        l.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(tic);
        gsap.ticker.lagSmoothing(0);
        const pause = (e: Event) => ((e as CustomEvent<boolean>).detail ? l.stop() : l.start());
        window.addEventListener("docemploi:pause", pause);
        return () => {
            window.removeEventListener("docemploi:pause", pause);
            gsap.ticker.remove(tic);
            l.destroy();
        };
    }, []);

    useEffect(() => {
        const mm = gsap.matchMedia();

        mm.add("(prefers-reduced-motion: no-preference)", () => {
            const tous = (s: string) => gsap.utils.toArray<HTMLElement>(s);

            // Titres révélés ligne par ligne
            tous("[data-split]").forEach((el) => {
                SplitText.create(el, {
                    type: "lines,words", mask: "lines", linesClass: "ligne", autoSplit: true,
                    onSplit: (s) => gsap.from(s.words, {
                        yPercent: 115, rotate: 3, duration: 0.9, ease: "power4.out", stagger: 0.035,
                        scrollTrigger: { trigger: el, start: "top 86%", once: true },
                    }),
                });
            });

            // Apparition décalée des groupes
            tous("[data-stagger]").forEach((g) => {
                gsap.from(g.children, {
                    y: 46, autoAlpha: 0, duration: 0.8, ease: "power3.out", stagger: 0.08, clearProps: "transform,opacity,visibility",
                    scrollTrigger: { trigger: g, start: "top 84%", once: true },
                });
            });

            // Parallaxe légère
            tous("[data-parallax]").forEach((el) => {
                const v = Number(el.dataset.parallax) || 10;
                gsap.fromTo(el, { yPercent: -v }, {
                    yPercent: v, ease: "none",
                    scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
                });
            });
        });

        // Boutons magnétiques, souris uniquement
        mm.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
            let actif: HTMLElement | null = null;
            const lacher = () => {
                if (actif) gsap.to(actif, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.45)", overwrite: true });
                actif = null;
            };
            const bouge = (e: PointerEvent) => {
                const el = (e.target as Element).closest?.<HTMLElement>("[data-magnetic]") ?? null;
                if (el !== actif) lacher();
                if (!el) return;
                actif = el;
                const r = el.getBoundingClientRect();
                gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.22, y: (e.clientY - r.top - r.height / 2) * 0.3, duration: 0.35, ease: "power3.out", overwrite: true });
            };
            document.addEventListener("pointermove", bouge, { passive: true });
            return () => document.removeEventListener("pointermove", bouge);
        });

        // Les images et les filtres changent la hauteur de la page
        const corps = new ResizeObserver(() => ScrollTrigger.refresh());
        const principal = document.querySelector("main");
        if (principal) corps.observe(principal);

        return () => {
            corps.disconnect();
            mm.revert();
        };
    }, [chemin]);

    return null;
}
