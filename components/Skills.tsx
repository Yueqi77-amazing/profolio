"use client";
import { skillGroups } from "@/data/skillsData";
import Tilt from "./Tilt";

export default function Skills() {
    return (
        <div className="max-w-6xl mx-auto px-8 py-28">
            <p data-reveal className="section-label">Skills</p>
            <h3 data-reveal className="font-serif text-4xl md:text-5xl font-light mb-12">What I use, and what it shipped</h3>
            <div className="grid md:grid-cols-2 gap-6">
                {skillGroups.map((g) => (
                    <div key={g.title} data-reveal>
                        <Tilt className="rounded-2xl h-full" max={3}>
                            <article className="glass p-7 h-full">
                                <h4 className="font-serif text-2xl">{g.title}</h4>
                                <ul data-tags className="mt-4 flex flex-wrap gap-2">
                                    {g.skills.map((s) => (
                                        <li key={s} className="rounded-full border border-[#7A4B28]/40 bg-white/70 px-3 py-1 text-sm text-[#1C1713]">
                                            {s}
                                        </li>
                                    ))}
                                </ul>
                                <p className="mt-5 text-[15px] leading-relaxed text-[#1C1713]/85">{g.output}</p>
                            </article>
                        </Tilt>
                    </div>
                ))}
            </div>
        </div>
    );
}
