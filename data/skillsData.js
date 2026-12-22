// data/skillsData.js
// Skills grouped by capability, each tied to something actually shipped (from the CV).
export const skillGroups = [
    {
        title: "Systems & Databases",
        skills: ["C++", "Java", "Python", "MySQL internals", "DynamoDB", "Linux", "Git"],
        output: "Live cross-cluster migration in the Aurora MySQL engine: downtime 59.6s to 1.5s.",
    },
    {
        title: "Cloud & DevOps",
        skills: ["AWS CDK", "Lambda", "CloudWatch", "Docker", "Jenkins", "Terraform", "CI/CD"],
        output: "One CDK construct library replaced 27 legacy pipelines: migration 1-2 weeks to under 1 day.",
    },
    {
        title: "AI & Machine Learning",
        skills: ["PyTorch", "TensorFlow", "DeepSpeed", "Ray Tune", "TensorRT-LLM", "Accelerate", "LangChain"],
        output: "Co-authored FedBiP (CVPR 2025) and an LLM unlearning audit paper (NeurIPS 2025 Workshop).",
    },
    {
        title: "Web & Tooling",
        skills: ["TypeScript", "JavaScript", "React", "Vue3", "FastAPI", "Elasticsearch"],
        output: "React dashboard unifying 10+ internal systems: account setup 1-2 hrs to 5 min.",
    },
];
