"use client"
import Tilt from "./Tilt"

const experiences = [
    {
        title: "Software Development Engineer",
        company: "Amazon Web Services, Berlin",
        image: "/aws.svg",
        date: "Sep 2026 - Present",
        stack: "C++, Python, Java, MySQL internals, DynamoDB, Distributed Storage",
        duties: [
            "Built live cross-cluster database migration features in the Aurora MySQL engine (C++): privilege migration, sql_mode preservation, grant validation.",
            "Cut migration downtime from 59.6s to 1.5s by making import linear instead of quadratic.",
            "Cut migration-test iteration time by about 75% (4m36s to ~1m) by removing redundant timeouts and lookups.",
        ],
    },
    {
        title: "Systems Development Engineer",
        company: "Amazon Web Services, Berlin",
        image: "/aws.svg",
        date: "Mar 2026 - Aug 2026",
        stack: "TypeScript, Python, AWS CDK, Lambda, React, Linux, CI/CD",
        duties: [
            "Shipped 30+ changes across 10+ packages to launch the first AWS European Sovereign Cloud region.",
            "Built a CDK construct library replacing 27 legacy pipelines: migration from 1-2 weeks to under 1 day.",
            "Built a region-build dependency risk scanner: ~15 hidden risks found per scan, 4 hrs/week of manual reporting removed.",
            "Built a React dashboard unifying 10+ internal systems: account setup from 1-2 hrs to 5 min.",
            "Shipped an AI sensitive-data redaction tool: 200+ users, redaction from 5-10 min to under 30s.",
        ],
    },
    {
        title: "Software Engineer Intern",
        company: "Infineon, Munich",
        date: "Jan 2024 - Sep 2024",
        stack: "Jenkins, Docker, Groovy, Linux",
        image: "/infineon-logo.png",
        duties: [
            "Built CI/CD pipelines for Design-for-Test workflows, saving 5-20 hours per test run.",
            "Unified multiple codebases into one environment and automated manual integration steps.",
        ],
    },
    {
        title: "Software Engineer Intern",
        company: "Huawei, Munich",
        date: "Jun 2023 - Dec 2023",
        stack: "React, Python",
        image: "/huawei.png",
        duties: ["Researched the OpenHarmony OS and built demos deployed on the DAYU200 board."],
    },
]

export default function Experience() {
    return (
        <div className="max-w-5xl mx-auto px-8 py-28">
            <p data-reveal className="section-label">Experience</p>
            <h3 data-reveal className="font-serif text-4xl md:text-5xl font-light mb-14">Where I have worked</h3>
            <ol className="relative border-l border-[#B9835A]/20 ml-3 space-y-10">
                <span data-line aria-hidden="true" className="absolute -left-px top-0 h-full w-px bg-[#B9835A] origin-top" />
                {experiences.map((e, i) => (
                    <li key={i} data-reveal className="pl-8 md:pl-10 relative">
                        <span data-dot className="absolute -left-[7px] top-8 h-3.5 w-3.5 rounded-full bg-[#FBF7F0] border-2 border-[#B9835A]" />
                        <Tilt className="rounded-2xl" max={3}>
                            <article className="glass p-6 md:p-8">
                                <div className="flex flex-wrap items-center gap-4">
                                    {e.image && <img src={e.image} alt="" className="h-12 w-12 rounded-full object-contain bg-white p-1.5 border border-[#B9835A]/20" />}
                                    <div>
                                        <h4 className="font-serif text-2xl md:text-3xl">{e.title}</h4>
                                        <p className="text-[#1C1713]/85">{e.company}</p>
                                    </div>
                                    <span className="ml-auto text-xs uppercase tracking-[0.25em] text-[#7A4B28]">{e.date}</span>
                                </div>
                                <ul className="mt-5 space-y-2 list-disc ml-5 text-[#1C1713]/90 text-[15px] leading-relaxed">
                                    {e.duties.map((d, j) => <li key={j}>{d}</li>)}
                                </ul>
                                <p className="mt-5 text-xs tracking-wide text-[#7A4B28]">{e.stack}</p>
                            </article>
                        </Tilt>
                    </li>
                ))}
            </ol>
        </div>
    )
}
