"use client";
import { useEffect, useState } from "react";

const sections = [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
];

// Scroll progress bar on top + dot navigation on the right.
export default function SideNav() {
    const [active, setActive] = useState("hero");
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const scroller = document.getElementById("scroller");
        if (!scroller) return;

        const onScroll = () => {
            const max = scroller.scrollHeight - scroller.clientHeight;
            setProgress(max > 0 ? scroller.scrollTop / max : 0);
        };
        scroller.addEventListener("scroll", onScroll, { passive: true });

        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting && e.intersectionRatio > 0.5) setActive(e.target.id);
                });
            },
            { threshold: [0.5, 0.75] }
        );
        sections.forEach((s) => {
            const el = document.getElementById(s.id);
            if (el) io.observe(el);
        });

        return () => {
            scroller.removeEventListener("scroll", onScroll);
            io.disconnect();
        };
    }, []);

    return (
        <>
            <div className="fixed top-0 left-0 z-40 h-[2px] w-full bg-transparent" aria-hidden="true">
                <div
                    className="h-full bg-[#B9835A] origin-left"
                    style={{ transform: `scaleX(${progress})` }}
                />
            </div>
            <nav
                aria-label="Sections"
                className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-4 md:flex"
            >
                {sections.map((s) => {
                    const on = active === s.id;
                    return (
                        <a
                            key={s.id}
                            href={`#${s.id}`}
                            aria-label={s.label}
                            aria-current={on ? "true" : undefined}
                            className="group flex items-center gap-3"
                        >
                            <span
                                className={`text-[10px] uppercase tracking-[0.3em] transition-all duration-300 ${
                                    on
                                        ? "opacity-100 text-[#7A4B28]"
                                        : "opacity-0 group-hover:opacity-100 text-[#1C1713]/85"
                                }`}
                            >
                                {s.label}
                            </span>
                            <span
                                className={`block rounded-full border transition-all duration-300 ${
                                    on
                                        ? "h-3 w-3 border-[#B9835A] bg-[#B9835A]"
                                        : "h-2 w-2 border-[#1C1713]/30 group-hover:border-[#B9835A]"
                                }`}
                            />
                        </a>
                    );
                })}
            </nav>
        </>
    );
}
