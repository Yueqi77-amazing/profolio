"use client";
import { useRef } from "react";

// 3D tilt on hover (max 6deg) with a moving highlight. Disabled for touch and reduced motion.
export default function Tilt({
    children,
    className = "",
    max = 6,
}: {
    children: React.ReactNode;
    className?: string;
    max?: number;
}) {
    const ref = useRef<HTMLDivElement>(null);

    const enabled = () =>
        typeof window !== "undefined" &&
        !window.matchMedia("(pointer: coarse)").matches &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const onMove = (e: React.MouseEvent) => {
        const el = ref.current;
        if (!el || !enabled()) return;
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        el.style.transform = `perspective(900px) rotateY(${(px - 0.5) * 2 * max}deg) rotateX(${(0.5 - py) * 2 * max}deg) translateZ(0)`;
        el.style.setProperty("--mx", `${px * 100}%`);
        el.style.setProperty("--my", `${py * 100}%`);
    };
    const onLeave = () => {
        const el = ref.current;
        if (el) el.style.transform = "";
    };

    return (
        <div
            ref={ref}
            data-cursor-grow
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            className={`relative transition-transform duration-200 ease-out will-change-transform ${className}`}
        >
            {children}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 hover:opacity-100"
                style={{
                    background:
                        "radial-gradient(300px circle at var(--mx,50%) var(--my,50%), rgba(185,131,90,.10), transparent 60%)",
                }}
            />
        </div>
    );
}
