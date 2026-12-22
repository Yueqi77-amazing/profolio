"use client";
import Tilt from "./Tilt";

const projects = [
    {
        title: "Custom C++ Memory Allocator",
        role: "Embedded Engineer, Nov 2025",
        stack: "C++, STL, Manual Heap Management",
        description:
            "Built a heap allocator on a fixed-size memory pool with a manually managed block table. First-fit allocation, block splitting, pointer-range validation, double-free detection, and adjacent-block coalescing to reduce external fragmentation.",
    },
    {
        title: "RAG-based Chatbot (Bluesolve)",
        role: "Software Developer, Jul 2023 - Aug 2024",
        stack: "Python, LangChain, FastAPI, Elasticsearch",
        description:
            "Built an end-to-end pipeline integrating LLM inference with custom retrieval. Improved the RAG pipeline with a verification step and evaluation methods to measure response quality.",
    },
    {
        title: "Chip System Management Platform",
        role: "Co-Founder / Full-Stack Developer, 2023",
        stack: "Vue3, TypeScript, FastAPI, MongoDB",
        image: "/project.png",
        description:
            "Co-founded and built a chip inspection management platform with review workflows, commenting, and data import/export. Led architecture and deployment for multiple engineering teams.",
    },
];


const publications = [
    {
        title: "FedBiP: Heterogeneous One-Shot Federated Learning with Personalized Latent Diffusion Models",
        venue: "CVPR 2025",
        url: "https://arxiv.org/abs/2410.04810",
        note: "Implemented embedding-space optimization in PyTorch for personalized image styling with latent diffusion models.",
    },
    {
        title: "Does Machine Unlearning Truly Remove Knowledge?",
        venue: "NeurIPS 2025 Workshop (Lock-LLM)",
        url: "https://arxiv.org/abs/2505.23270",
        note: "Proposed activation perturbation to detect residual knowledge; implemented unlearning and auditing methods in PyTorch across benchmark datasets.",
    },
];

export default function Projects() {
    return (
        <div className="max-w-6xl mx-auto px-8 py-28">
            <p data-reveal className="section-label">Projects</p>
            <h3 data-reveal className="font-serif text-4xl md:text-5xl font-light mb-14">Selected work</h3>
            <div className="grid md:grid-cols-2 gap-8">
                {projects.map((p, i) => (
                    <div key={p.title} data-reveal>
                        <Tilt className="rounded-2xl h-full">
                            <article className="glass p-7 h-full flex flex-col">
                                {p.image && <img src={p.image} alt={p.title} className="rounded-xl mb-5 max-h-48 w-full object-cover" />}
                                <span className="text-xs uppercase tracking-[0.3em] text-[#7A4B28]">0{i + 1}</span>
                                <h4 className="font-serif text-2xl md:text-3xl mt-2">{p.title}</h4>
                                <p className="mt-1 text-sm text-[#1C1713]/80">{p.role}</p>
                                <p className="mt-2 text-sm text-[#7A4B28]">{p.stack}</p>
                                <p className="mt-4 text-[15px] leading-relaxed text-[#1C1713]/90">{p.description}</p>
                            </article>
                        </Tilt>
                    </div>
                ))}
            </div>

            <p data-reveal className="section-label mt-28">Publications</p>
            <h3 data-reveal className="font-serif text-4xl md:text-5xl font-light mb-10">Papers</h3>
            <ul className="space-y-5">
                {publications.map((p) => (
                    <li key={p.url} data-reveal>
                        <a href={p.url} data-cursor="Read" target="_blank" rel="noopener noreferrer"
                            className="glass block p-6 transition-colors hover:bg-white group">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <h4 className="font-serif text-xl md:text-2xl max-w-3xl">{p.title}</h4>
                                <span className="text-xs uppercase tracking-[0.25em] text-[#7A4B28] font-medium">{p.venue}</span>
                            </div>
                            <p className="mt-3 text-[15px] leading-relaxed text-[#1C1713]/90">{p.note}</p>
                            <span className="mt-4 inline-block text-sm text-[#7A4B28] underline underline-offset-4 group-hover:no-underline">
                                Read on arXiv &rarr;
                            </span>
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
}
