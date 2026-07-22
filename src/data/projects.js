// Flagship projects — the core of the site. Screenshots are placeholders;
// drop real images into src/assets/projects/ and swap them into `image` below.
const projects = [
  {
    id: "mockapp",
    name: "MockApp.in",
    tagline: "Hybrid Online & Offline Mock Examination Platform",
    liveUrl: "https://staging.mockapp.in",
    note: "In pilot",
    // TODO: replace with a real screenshot, e.g. import mockappShot from "../assets/projects/mockapp.png"
    image: null,
    bullets: [
      "Architected a hybrid exam engine that runs seamlessly online and offline, syncing results once connectivity resumes.",
      "Built a microservice backend spanning Django, DRF, FastAPI, and Flask, orchestrated with Celery and Redis for background grading and scheduling.",
      "Integrated Razorpay for payments, OpenRouter and AWS Bedrock for AI-assisted question generation and proctoring insights, and OpenCV for exam-session monitoring.",
      "Containerized the full stack with Docker and Kubernetes for reproducible deploys across staging and production.",
      "Designed the Next.js candidate-facing frontend alongside the admin/institution dashboards.",
    ],
    stack: [
      "Django",
      "DRF",
      "MySQL",
      "Redis",
      "Celery",
      "FastAPI",
      "Flask",
      "Next.js",
      "Docker",
      "Kubernetes",
      "Razorpay",
      "OpenRouter",
      "AWS Bedrock",
      "OpenCV",
    ],
  },
  {
    id: "aegis-ai",
    name: "AEGIS AI",
    tagline: "AI-Assisted Security Scanning Platform",
    badge: "1st Prize — Takedown 2.0 Hackathon, 2026",
    liveUrl: null,
    note: "Private / client work",
    image: null,
    bullets: [
      "Co-built an AI-assisted security scanning platform that combines static analysis with LLM-driven vulnerability triage.",
      "Used the GitHub API to pull repositories directly for automated scanning and reporting.",
      "Ran local inference with Ollama alongside OpenRouter for cost-efficient, swappable model access.",
      "Built the async scan pipeline with Celery and Redis behind a Django REST Framework API, with a React dashboard for results.",
      "Won 1st Prize at Takedown 2.0 Hackathon, Universal Engineering College, March 2026.",
    ],
    stack: ["Django", "DRF", "React", "MySQL", "Celery", "Redis", "OpenRouter", "Ollama", "GitHub API"],
  },
  {
    id: "edu-drive",
    name: "Edu Drive",
    tagline: "File Sharing & Learning-Content Platform",
    liveUrl: null,
    note: "Private / client work",
    image: null,
    bullets: [
      "Built a file-sharing and learning-content platform for organizing and distributing course material.",
      "Implemented secure auth with Simple JWT and a DRF API backing a React 19 + Vite frontend.",
      "Designed the MySQL schema for content organization, access control, and versioning.",
    ],
    stack: ["DRF", "MySQL", "Simple JWT", "React 19", "Vite"],
  },
];

export default projects;
