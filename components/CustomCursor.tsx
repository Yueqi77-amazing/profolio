"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

// A small ring that trails the pointer. It grows over links, buttons and cards, and shows a
// label when the element has data-cursor="Copy" (or View, Read ...). Desktop only.
// Markup hooks: data-cursor="Label" shows a label; data-cursor-grow only enlarges the ring.
export default function CustomCursor() {
    const ring = useRef<HTMLDivElement>(null);
    const label = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const el = ring.current;
        const text = label.current;
        if (!el || !text) return;
        if (window.matchMedia("(pointer: coarse)").matches) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        gsap.set(el, { xPercent: -50, yPercent: -50, x: -100, y: -100 });
        const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3" });

        const onMove = (e: MouseEvent) => {
            xTo(e.clientX);
            yTo(e.clientY);
            gsap.to(el, { autoAlpha: 1, duration: 0.3, overwrite: "auto" });
        };
        const hit = (t: EventTarget | null) =>
            (t as HTMLElement | null)?.closest?.("[data-cursor], [data-cursor-grow], a, button") as HTMLElement | null;

        const onOver = (e: MouseEvent) => {
            const target = hit(e.target);
            if (!target) return;
            const name = target.dataset.cursor || "";
            text.textContent = name;
            gsap.to(el, {
                width: name ? 84 : 52,
                height: name ? 84 : 52,
                backgroundColor: name ? "rgba(185,131,90,0.14)" : "rgba(185,131,90,0.06)",
                duration: 0.35,
                ease: "power3.out",
                overwrite: "auto",
            });
            gsap.to(text, { autoAlpha: name ? 1 : 0, duration: 0.25 });
        };
        const onOut = (e: MouseEvent) => {
            if (!hit(e.target)) return;
            if (hit(e.relatedTarget)) return; // moving into another target, onOver will handle it
            gsap.to(el, { width: 28, height: 28, backgroundColor: "rgba(185,131,90,0)", duration: 0.35, ease: "power3.out", overwrite: "auto" });
            gsap.to(text, { autoAlpha: 0, duration: 0.2 });
        };
        const onLeaveWindow = () => gsap.to(el, { autoAlpha: 0, duration: 0.2 });

        window.addEventListener("mousemove", onMove);
        document.addEventListener("mouseover", onOver);
        document.addEventListener("mouseout", onOut);
        document.documentElement.addEventListener("mouseleave", onLeaveWindow);
        return () => {
            window.removeEventListener("mousemove", onMove);
            document.removeEventListener("mouseover", onOver);
            document.removeEventListener("mouseout", onOut);
            document.documentElement.removeEventListener("mouseleave", onLeaveWindow);
            gsap.killTweensOf([el, text]);
        };
    }, []);

    return (
        <div
            ref={ring}
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-[60] flex h-7 w-7 items-center justify-center rounded-full border border-[#7A4B28]/70 opacity-0"
            style={{ visibility: "hidden" }}
        >
            <span ref={label} className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#7A4B28] opacity-0" />
        </div>
    );
}
