import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";
import achievements from "../data/achievements";

export default function Achievements() {
  return (
    <AnimatedSection id="achievements" className="mx-auto max-w-4xl px-6 py-24 lg:px-8">
      <SectionHeading eyebrow="Achievements" title="Recognition along the way" />

      <div className="flex flex-col gap-4">
        {achievements.map((achievement, index) => (
          <motion.div
            key={achievement.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.08 }}
            className="flex items-start gap-4 rounded-2xl border border-navy-100 bg-white p-6 dark:border-navy-800 dark:bg-navy-900/40"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-700 text-white">
              <Trophy size={18} />
            </div>
            <div>
              <h3 className="font-semibold text-navy-900 dark:text-white">{achievement.title}</h3>
              <p className="text-sm font-medium text-navy-500 dark:text-navy-300">
                {achievement.org} &middot; {achievement.date}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-navy-600 dark:text-navy-400">
                {achievement.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </AnimatedSection>
  );
}
