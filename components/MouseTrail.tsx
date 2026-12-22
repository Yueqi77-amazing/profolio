"use client";
import { useEffect, useRef } from "react";

type P = { x: number; y: number; t: number };

const LIFE = 650; // ms a point stays visible
const HEAD = [185, 131, 90]; // warm rose-gold at the cursor
const TAIL = [226, 170, 180]; // fades to soft pink

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

// One smooth ribbon that is thick at the cursor and tapers to nothing, with a soft glow pass.
// Desktop only; skipped for touch and reduced motion.
export default function MouseTrail() {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = ref.current;
        if (!canvas) return;
        if (window.matchMedia("(pointer: coarse)").matches) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        let w = 0, h = 0, raf = 0;
        let pts: P[] = [];

        const resize = () => {
            w = window.innerWidth; h = window.innerHeight;
            canvas.width = w * dpr; canvas.height = h * dpr;
            canvas.style.width = w + "px"; canvas.style.height = h + "px";
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        const onMove = (e: MouseEvent) => {
            const last = pts[pts.length - 1];
            // skip near-duplicate points so the curve stays smooth
            if (last && Math.hypot(e.clientX - last.x, e.clientY - last.y) < 2) return;
            pts.push({ x: e.clientX, y: e.clientY, t: performance.now() });
            if (pts.length > 60) pts.shift();
        };

        const pass = (now: number, widthMax: number, alphaMax: number) => {
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
            for (let i = 2; i < pts.length; i++) {
                const p0 = pts[i - 2], p1 = pts[i - 1], p2 = pts[i];
                const age = Math.max(0, 1 - (now - p2.t) / LIFE); // 1 at the cursor, 0 at the tail
                if (age <= 0) continue;
                const k = Math.pow(age, 1.3);
                const r = Math.round(lerp(TAIL[0], HEAD[0], age));
                const g = Math.round(lerp(TAIL[1], HEAD[1], age));
                const b = Math.round(lerp(TAIL[2], HEAD[2], age));
                ctx.strokeStyle = `rgba(${r},${g},${b},${alphaMax * k})`;
                ctx.lineWidth = Math.max(0.3, widthMax * k);
                // quadratic curve through segment midpoints keeps the line smooth
                const m1x = (p0.x + p1.x) / 2, m1y = (p0.y + p1.y) / 2;
                const m2x = (p1.x + p2.x) / 2, m2y = (p1.y + p2.y) / 2;
                ctx.beginPath();
                ctx.moveTo(m1x, m1y);
                ctx.quadraticCurveTo(p1.x, p1.y, m2x, m2y);
                ctx.stroke();
            }
        };

        const draw = () => {
            const now = performance.now();
            pts = pts.filter((p) => now - p.t < LIFE);
            ctx.clearRect(0, 0, w, h);
            if (pts.length > 2) {
                pass(now, 14, 0.12); // soft glow underneath
                pass(now, 4.5, 0.55); // the ribbon itself
            }
            raf = requestAnimationFrame(draw);
        };

        resize();
        window.addEventListener("resize", resize);
        window.addEventListener("mousemove", onMove);
        raf = requestAnimationFrame(draw);
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("resize", resize);
            window.removeEventListener("mousemove", onMove);
        };
    }, []);

    return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-50" />;
}
