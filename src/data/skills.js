// Grouped skills for the Skills grid. `icon` keys map to lucide-react components in Skills.jsx.
const skills = [
  {
    group: "Backend",
    icon: "Server",
    items: ["Django", "Django REST Framework", "FastAPI", "Flask", "Node.js", "REST API Design"],
  },
  {
    group: "Frontend",
    icon: "LayoutTemplate",
    items: ["React", "Next.js", "Tailwind CSS", "JavaScript (ES6+)", "HTML5 / CSS3"],
  },
  {
    group: "Databases",
    icon: "Database",
    items: ["MySQL", "PostgreSQL", "Redis", "Database Design"],
  },
  {
    group: "AI/ML",
    icon: "BrainCircuit",
    items: ["OpenRouter", "AWS Bedrock", "Ollama", "OpenCV", "LLM Integration"],
  },
  {
    group: "Security",
    icon: "ShieldCheck",
    items: ["Vulnerability Scanning", "JWT Auth", "Secure API Design"],
  },
  {
    group: "Cloud & DevOps",
    icon: "Cloud",
    items: ["Docker", "Kubernetes", "AWS", "Celery", "CI/CD"],
  },
  {
    group: "Tools",
    icon: "Wrench",
    items: ["Git & GitHub", "Postman", "Linux", "Razorpay API"],
  },
];

export default skills;
