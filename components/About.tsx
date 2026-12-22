"use client"
const facts = [
    { k: "M.Sc. Computer Science", v: "Technical University of Munich, 2023 - 2025", logo: "/tum.png", alt: "TUM" },
    { k: "B.Sc. Computer Science", v: "Karlsruhe Institute of Technology, 2018 - 2022", logo: "/kit.png", alt: "KIT" },
    { k: "Publications", v: "CVPR 2025, NeurIPS 2025 Workshop" },
];

export default function About() {
    return (
        <div className="max-w-6xl mx-auto px-8 py-28 grid md:grid-cols-[1fr_1.4fr] gap-14 items-center">
            <div data-reveal="left" className="relative">
                <img src="/body.jpg" alt="Yueqi Zhang"
                    className="w-full max-w-sm mx-auto aspect-[4/5] object-cover rounded-3xl shadow-[0_30px_60px_-30px_rgba(120,80,50,.45)]" />
            </div>
            <div data-reveal="up">
                <p className="section-label">About</p>
                <h3 className="font-serif text-4xl md:text-5xl font-light leading-tight">
                    Building the engine <span className="italic text-[#7A4B28]">under</span> the cloud.
                </h3>
                <p className="mt-6 text-[#1C1713]/85 leading-relaxed">
                    I am a Software Development Engineer at AWS in Berlin, building live
                    database migration features in the Aurora MySQL engine (C++). Before
                    that I shipped infrastructure and tooling for the first AWS European
                    Sovereign Cloud region. I hold an M.Sc. in Computer Science from TUM
                    (2025) and a B.Sc. from KIT (2022), and have co-authored papers at
                    CVPR 2025 and a NeurIPS 2025 workshop.
                </p>
                <dl className="mt-8 grid sm:grid-cols-3 gap-4">
                    {facts.map((f) => (
                        <div key={f.k} className="glass p-4 flex flex-col">
                            <div className="h-10 mb-3 flex items-center">
                                {f.logo && <img src={f.logo} alt={f.alt} className="h-9 w-auto max-w-[110px] object-contain" />}
                            </div>
                            <dt className="text-xs uppercase tracking-widest text-[#7A4B28] font-medium">{f.k}</dt>
                            <dd className="mt-1 text-sm text-[#1C1713]/85">{f.v}</dd>
                        </div>
                    ))}
                </dl>
                <p className="mt-4 text-xs text-[#1C1713]/70">
                    TUM logo:{" "}
                    <a href="https://commons.wikimedia.org/wiki/File:Logo_of_the_Technical_University_of_Munich.svg"
                        target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[#7A4B28]">
                        TUM ccc
                    </a>
                    , Public domain, via Wikimedia Commons
                </p>
            </div>
        </div>
    )
}
