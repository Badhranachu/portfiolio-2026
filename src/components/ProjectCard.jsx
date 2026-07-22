import { motion } from "framer-motion";
import { ExternalLink, Trophy } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";

export default function ProjectCard({ project, reverse = false, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.05 }}
      className={`grid items-center gap-8 rounded-2xl border border-navy-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg sm:p-8 md:grid-cols-2 md:gap-10 dark:border-navy-800 dark:bg-navy-900/40 ${
        reverse ? "md:[&>*:first-child]:order-2" : ""
      }`}
    >
      <ImagePlaceholder
        label={`${project.name} screenshot`}
        className="aspect-video w-full rounded-xl"
      />

      <div>
        {project.badge && (
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-navy-700 px-3 py-1 text-xs font-semibold text-white">
            <Trophy size={13} />
            {project.badge}
          </div>
        )}

        <h3 className="text-2xl font-bold text-navy-900 dark:text-white">{project.name}</h3>
        <p className="mt-1 text-sm font-medium text-navy-500 dark:text-navy-300">
          {project.tagline}
        </p>

        {project.note && (
          <span className="mt-2 inline-block text-xs font-medium text-navy-400 dark:text-navy-500">
            {project.note}
          </span>
        )}

        <ul className="mt-4 space-y-2">
          {project.bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex gap-2 text-sm leading-relaxed text-navy-600 dark:text-navy-300"
            >
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-navy-400 dark:bg-navy-500" />
              {bullet}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-navy-50 px-2.5 py-1 text-xs font-medium text-navy-700 dark:bg-navy-800 dark:text-navy-200"
            >
              {tech}
            </span>
          ))}
        </div>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700 hover:text-navy-800 dark:text-navy-200 dark:hover:text-white"
          >
            View Live Demo
            <ExternalLink size={14} />
          </a>
        )}
      </div>
    </motion.div>
  );
}
