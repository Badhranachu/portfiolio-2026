import { motion } from "framer-motion";
import { FolderGit2 } from "lucide-react";

export default function OtherProjectCard({ project, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.08 }}
      className="rounded-2xl border border-navy-100 p-6 transition-all hover:-translate-y-1 hover:border-navy-200 hover:shadow-md dark:border-navy-800 dark:hover:border-navy-700"
    >
      <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-navy-50 text-navy-700 dark:bg-navy-800 dark:text-navy-200">
        <FolderGit2 size={18} />
      </div>
      <h3 className="mb-2 font-semibold text-navy-900 dark:text-white">{project.name}</h3>
      <p className="text-sm leading-relaxed text-navy-500 dark:text-navy-400">
        {project.description}
      </p>
    </motion.div>
  );
}
