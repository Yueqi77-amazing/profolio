"use client";
import { useEffect, useRef } from "react";

type Star = { x: number; y: number; r: number; base: number; speed: number; phase: number; color: number[]; depth: number };
type Meteor = { x: number; y: number; vx: number; vy: number; born: number; life: number; len: number };

const COLORS = [[185, 131, 90], [214, 150, 150], [196, 168, 120], [170, 150, 200]];

// Twinkling stars plus an occasional meteor. The scroll transition tweens the CSS variable
// --star-tint on #scroller, and every frame the stars blend half of their own colour with it.
export default function Starfield() {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = ref.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const scroller = document.getElementById("scroller");
        const cs = scroller ? getComputedStyle(scroller) : null;

        let w = 0, h = 0, stars: Star[] = [], meteors: Meteor[] = [], raf = 0;
        let mx = 0, my = 0, px = 0, py = 0;
        let nextMeteor = performance.now() + 2500;
        let tint = [185, 131, 90];

        const readTint = () => {
            if (!cs) return;
            const m = cs.getPropertyValue("--star-tint").match(/[\d.]+/g);
            if (m && m.length >= 3) tint = [Number(m[0]), Number(m[1]), Number(m[2])];
        };

        const resize = () => {
            w = window.innerWidth; h = window.innerHeight;
            canvas.width = w * dpr; canvas.height = h * dpr;
            canvas.style.width = w + "px"; canvas.style.height = h + "px";
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const count = Math.round(Math.min(160, (w * h) / 11000));
            stars = Array.from({ length: count }, () => ({
                x: Math.random() * w,
                y: Math.random() * h,
                r: Math.random() * 1.6 + 0.4,
                base: Math.random() * 0.35 + 0.2,
                speed: Math.random() * 0.8 + 0.3,
                phase: Math.random() * Math.PI * 2,
                color: COLORS[Math.floor(Math.random() * COLORS.length)],
                depth: Math.random() * 0.9 + 0.1,
            }));
        };

        const onMove = (e: MouseEvent) => {
            mx = (e.clientX / w - 0.5) * 2;
            my = (e.clientY / h - 0.5) * 2;
        };

        const spawnMeteor = (now: number) => {
            const angle = (20 + Math.random() * 15) * (Math.PI / 180); // shallow downward slope
            const speed = 650 + Math.random() * 350; // px per second
            meteors.push({
                x: w * (0.35 + Math.random() * 0.65),
                y: Math.random() * h * 0.35,
                vx: -Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                born: now,
                life: 1300 + Math.random() * 500,
                len: 110 + Math.random() * 70,
            });
            nextMeteor = now + 3500 + Math.random() * 4000; // every 3.5 - 7.5 s
        };

        const mix = (c: number[]) => [
            Math.round(c[0] * 0.5 + tint[0] * 0.5),
            Math.round(c[1] * 0.5 + tint[1] * 0.5),
            Math.round(c[2] * 0.5 + tint[2] * 0.5),
        ];

        const draw = (t: number) => {
            readTint();
            ctx.clearRect(0, 0, w, h);
            px += (mx - px) * 0.04;
            py += (my - py) * 0.04;
            for (const s of stars) {
                const a = s.base + (reduced ? 0 : Math.sin(t / 1000 * s.speed + s.phase) * 0.22);
                const x = s.x - px * 14 * s.depth;
                const y = s.y - py * 14 * s.depth;
                const col = mix(s.color).join(",");
                ctx.beginPath();
                ctx.fillStyle = `rgba(${col},${Math.max(0.05, a)})`;
                ctx.arc(x, y, s.r, 0, Math.PI * 2);
                ctx.fill();
                if (s.r > 1.4) {
                    ctx.strokeStyle = `rgba(${col},${Math.max(0.05, a * 0.6)})`;
                    ctx.lineWidth = 0.6;
                    ctx.beginPath();
                    ctx.moveTo(x - s.r * 3, y); ctx.lineTo(x + s.r * 3, y);
                    ctx.moveTo(x, y - s.r * 3); ctx.lineTo(x, y + s.r * 3);
                    ctx.stroke();
                }
            }

            if (!reduced) {
                if (t > nextMeteor && !document.hidden) spawnMeteor(t);
                meteors = meteors.filter((m) => t - m.born < m.life);
                const col = tint.join(",");
                for (const m of meteors) {
                    const age = (t - m.born) / 1000;
                    const k = (t - m.born) / m.life;
                    const fade = Math.sin(Math.min(1, k) * Math.PI); // in and out
                    const hx = m.x + m.vx * age;
                    const hy = m.y + m.vy * age;
                    const sp = Math.hypot(m.vx, m.vy);
                    const tx = hx - (m.vx / sp) * m.len;
                    const ty = hy - (m.vy / sp) * m.len;
                    const g = ctx.createLinearGradient(hx, hy, tx, ty);
                    g.addColorStop(0, `rgba(${col},${0.85 * fade})`);
                    g.addColorStop(1, `rgba(${col},0)`);
                    ctx.strokeStyle = g;
                    ctx.lineWidth = 1.6;
                    ctx.lineCap = "round";
                    ctx.beginPath();
                    ctx.moveTo(hx, hy);
                    ctx.lineTo(tx, ty);
                    ctx.stroke();
                    ctx.beginPath();
                    ctx.fillStyle = `rgba(${col},${0.9 * fade})`;
                    ctx.arc(hx, hy, 1.6, 0, Math.PI * 2);
                    ctx.fill();
                }
                raf = requestAnimationFrame(draw);
            }
        };

        resize();
        window.addEventListener("resize", resize);
        if (!reduced) window.addEventListener("mousemove", onMove);
        raf = requestAnimationFrame(draw);
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("resize", resize);
            window.removeEventListener("mousemove", onMove);
        };
    }, []);

    return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" />;
}
