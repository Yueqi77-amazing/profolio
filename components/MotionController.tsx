"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

// All entrance and scroll animation lives here. Page markup only carries data attributes:
//   data-hero="..."   hero entrance steps
//   data-reveal       fade/slide in when scrolled into view (value: up | left | right)
//   data-parallax     slow vertical drift while scrolling
//   data-line / data-dot   experience timeline progress
// Everything is skipped when the user prefers reduced motion, so content stays visible.
export default function MotionController({ children }: { children: React.ReactNode }) {
    const root = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            // the page scrolls inside this element, not the window
            const scroller = document.getElementById("scroller");
            if (!scroller) return;
            ScrollTrigger.defaults({ scroller });
            const mm = gsap.matchMedia();

            mm.add("(prefers-reduced-motion: no-preference)", () => {
                // ---------- Hero entrance ----------
                const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
                tl.from("[data-hero='label']", { autoAlpha: 0, y: 16, duration: 0.7 })
                    .from("[data-hero='line']", { yPercent: 115, duration: 1.1, stagger: 0.12 }, "-=0.4")
                    .from("[data-hero='sub']", { autoAlpha: 0, y: 20, duration: 0.8 }, "-=0.6")
                    .from("[data-hero='text']", { autoAlpha: 0, y: 20, duration: 0.8 }, "-=0.6")
                    .from("[data-hero='btn']", { autoAlpha: 0, y: 16, duration: 0.6, stagger: 0.07 }, "-=0.5")
                    .from(
                        "[data-hero='photo']",
                        { clipPath: "inset(100% 0% 0% 0% round 9999px 9999px 24px 24px)", scale: 1.12, duration: 1.4, ease: "power4.inOut" },
                        0.2
                    );

                tl.eventCallback("onComplete", () => {
                    gsap.set("[data-hero-wrap]", { overflow: "visible" });
                });

                // ---------- Name letters react to the pointer ----------
                const cleanups: Array<() => void> = [];
                if (window.matchMedia("(pointer: fine)").matches) {
                    const lines = gsap.utils.toArray<HTMLElement>("[data-hero='line']");
                    const splits = lines.map((l) => SplitText.create(l, { type: "chars" }));
                    const chars = splits.flatMap((sp) => sp.chars as HTMLElement[]);
                    let pending = false, mx = 0, my = 0;
                    const update = () => {
                        pending = false;
                        const hero = document.getElementById("hero");
                        const inView = hero ? hero.getBoundingClientRect().bottom > 0 : false;
                        chars.forEach((c) => {
                            let p = 0;
                            if (inView) {
                                const r = c.getBoundingClientRect();
                                const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2));
                                p = Math.max(0, 1 - d / 150);
                            }
                            gsap.to(c, {
                                y: -12 * p,
                                scale: 1 + 0.1 * p,
                                color: gsap.utils.interpolate("#1C1713", "#B9835A", p),
                                textShadow: `0 0 ${22 * p}px rgba(185,131,90,${0.55 * p})`,
                                duration: 0.4,
                                ease: "power3.out",
                                overwrite: "auto",
                            });
                        });
                    };
                    const onMove = (e: MouseEvent) => {
                        mx = e.clientX; my = e.clientY;
                        if (!pending) { pending = true; requestAnimationFrame(update); }
                    };
                    window.addEventListener("mousemove", onMove);
                    cleanups.push(() => {
                        window.removeEventListener("mousemove", onMove);
                        splits.forEach((sp) => sp.revert());
                    });
                }

                // ---------- Scroll transitions: background and star colour per section ----------
                const palettes = {
                    cream: { base: "rgb(251,247,240)", c1: "rgba(240,200,190,.45)", c2: "rgba(235,215,185,.5)", c3: "rgba(215,205,235,.4)", tint: "rgb(185,131,90)" },
                    pink: { base: "rgb(252,243,242)", c1: "rgba(246,190,200,.55)", c2: "rgba(250,215,200,.45)", c3: "rgba(230,200,235,.35)", tint: "rgb(206,110,135)" },
                    lilac: { base: "rgb(246,243,251)", c1: "rgba(205,195,240,.55)", c2: "rgba(235,205,225,.4)", c3: "rgba(190,215,240,.35)", tint: "rgb(140,115,195)" },
                    gold: { base: "rgb(251,247,238)", c1: "rgba(240,215,170,.5)", c2: "rgba(245,205,185,.4)", c3: "rgba(225,215,190,.4)", tint: "rgb(185,131,90)" },
                } as const;
                const bySection: Record<string, keyof typeof palettes> = {
                    hero: "cream", about: "pink", experience: "gold", skills: "pink", projects: "lilac", contact: "gold",
                };
                const go = (k: keyof typeof palettes) => {
                    const p = palettes[k];
                    gsap.to(scroller, {
                        "--base": p.base, "--c1": p.c1, "--c2": p.c2, "--c3": p.c3, "--star-tint": p.tint,
                        duration: 1.8, ease: "power2.inOut", overwrite: "auto",
                    } as gsap.TweenVars);
                };
                Object.entries(bySection).forEach(([id, key]) => {
                    const sec = document.getElementById(id);
                    if (!sec) return;
                    ScrollTrigger.create({
                        trigger: sec,
                        start: "top 55%",
                        end: "bottom 55%",
                        onToggle: (self) => { if (self.isActive) go(key); },
                    });
                });

                // ---------- Scroll reveals ----------
                const dirs: Record<string, gsap.TweenVars> = {
                    up: { y: 48 },
                    left: { x: -60 },
                    right: { x: 60 },
                };
                gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
                    const d = dirs[el.dataset.reveal || "up"] || dirs.up;
                    gsap.fromTo(
                        el,
                        { autoAlpha: 0, ...d },
                        {
                            autoAlpha: 1, x: 0, y: 0, duration: 0.9, ease: "power3.out",
                            scrollTrigger: { trigger: el, start: "top 88%", once: true },
                        }
                    );
                });

                // ---------- Parallax ----------
                gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
                    gsap.fromTo(
                        el,
                        { y: -30 },
                        {
                            y: 30,
                            ease: "none",
                            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
                        }
                    );
                });

                // ---------- Experience timeline ----------
                const line = root.current?.querySelector("[data-line]");
                if (line) {
                    gsap.fromTo(
                        line,
                        { scaleY: 0 },
                        {
                            scaleY: 1,
                            ease: "none",
                            transformOrigin: "top",
                            scrollTrigger: { trigger: line.parentElement, start: "top 65%", end: "bottom 65%", scrub: 0.5 },
                        }
                    );
                }
                gsap.utils.toArray<HTMLElement>("[data-dot]").forEach((dot) => {
                    gsap.from(dot, {
                        scale: 0,
                        duration: 0.5,
                        ease: "back.out(2.5)",
                        scrollTrigger: { trigger: dot, start: "top 75%", toggleActions: "play none none reverse" },
                    });
                });

                // ---------- Skill tags pop in per card ----------
                gsap.utils.toArray<HTMLElement>("[data-tags]").forEach((ul) => {
                    gsap.from(ul.children, {
                        autoAlpha: 0,
                        y: 12,
                        scale: 0.9,
                        duration: 0.5,
                        stagger: 0.04,
                        ease: "back.out(1.6)",
                        scrollTrigger: { trigger: ul, start: "top 90%", once: true },
                    });
                });
                return () => cleanups.forEach((fn) => fn());
            });

            // Layout can shift once fonts and images settle.
            const refresh = () => ScrollTrigger.refresh();
            window.addEventListener("load", refresh);
            return () => {
                window.removeEventListener("load", refresh);
                mm.revert();
            };
        },
        { scope: root }
    );

    return <div ref={root}>{children}</div>;
}
