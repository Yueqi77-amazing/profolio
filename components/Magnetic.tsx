"use client";
import { useRef } from "react";

// Button follows the cursor slightly (max 6px). Disabled for touch and reduced motion.
export default function Magnetic({ children }: { children: React.ReactNode }) {
    const ref = useRef<HTMLSpanElement>(null);

    const ok = () =>
        !window.matchMedia("(pointer: coarse)").matches &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const onMove = (e: React.MouseEvent) => {
        const el = ref.current;
        if (!el || !ok()) return;
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        el.style.transform = `translate(${dx * 12}px, ${dy * 12}px)`;
    };
    const onLeave = () => {
        if (ref.current) ref.current.style.transform = "";
    };

    return (
        <span
            ref={ref}
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            className="inline-block transition-transform duration-200 ease-out"
        >
            {children}
        </span>
    );
}
