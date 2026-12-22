"use client"
import Link from "next/link";
import { Cursor, useTypewriter } from "react-simple-typewriter";
import Magnetic from "./Magnetic";

export default function Hero() {
    const [text] = useTypewriter({
        words: [
            "Software Development Engineer",
            "C++ / Distributed Systems",
            "Cloud Infrastructure",
        ],
        loop: true,
        delaySpeed: 2000,
    });
    return (
        <div className="min-h-screen max-w-6xl mx-auto px-8 pt-28 pb-16 grid md:grid-cols-[1.3fr_1fr] gap-12 items-center">
            <div>
                <p data-hero="label" className="section-label">Portfolio 2026</p>
                <h1 className="font-serif text-6xl lg:text-8xl font-light leading-[0.95] tracking-tight">
                    <span data-hero-wrap className="block overflow-hidden pb-2"><span data-hero="line" className="block">Yueqi</span></span>
                    <span data-hero-wrap className="block overflow-hidden pb-2"><span data-hero="line" className="block">Zhang</span></span>
                </h1>
                <h2 data-hero="sub" className="mt-8 text-xl lg:text-2xl text-[#1C1713]/85 h-8">
                    <span className="mr-2">{text}</span>
                    <Cursor cursorColor="#B9835A" />
                </h2>
                <p data-hero="text" className="mt-6 max-w-lg text-[#1C1713]/85 leading-relaxed">
                    Berlin-based engineer at AWS. I build live database migration features in the Aurora MySQL engine and cloud infrastructure tooling.
                </p>
                <div className="pt-10 flex flex-wrap gap-y-3">
                    {[["About", "about"], ["Experience", "experience"], ["Skills", "skills"], ["Projects", "projects"], ["Contact", "contact"]].map(([n, h]) => (
                        <span key={h} data-hero="btn" className="inline-block">
                            <Magnetic>
                                <Link href={`#${h}`}><button className="heroButton">{n}</button></Link>
                            </Magnetic>
                        </span>
                    ))}
                </div>
            </div>
            <div className="relative mx-auto">
                <div className="absolute -inset-4 rounded-t-full rounded-b-3xl border border-[#B9835A]/30" />
                <div data-hero="photo" className="relative overflow-hidden rounded-t-full rounded-b-3xl shadow-[0_30px_60px_-30px_rgba(120,80,50,.45)]">
                    <img
                        data-parallax src="/photo.jpg" alt="Yueqi Zhang"
                        className="w-64 h-80 md:w-80 md:h-[26rem] object-cover scale-110"
                    />
                </div>
            </div>
        </div>
    )
}
