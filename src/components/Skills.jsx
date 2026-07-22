import { motion } from "framer-motion";
import {
  BrainCircuit,
  Cloud,
  Database,
  LayoutTemplate,
  Server,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";
import skills from "../data/skills";

const iconMap = {
  Server,
  LayoutTemplate,
  Database,
  BrainCircuit,
  ShieldCheck,
  Cloud,
  Wrench,
};

export default function Skills() {
  return (
    <AnimatedSection id="skills" className="bg-navy-50/50 py-24 dark:bg-navy-900/30">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading eyebrow="Skills" title="What I work with" />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, index) => {
            const Icon = iconMap[group.icon];
            return (
              <motion.div
                key={group.group}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.06 }}
                className="rounded-2xl border border-navy-100 bg-white p-6 dark:border-navy-800 dark:bg-navy-950"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-700 text-white">
                    <Icon size={17} />
                  </div>
                  <h3 className="font-semibold text-navy-900 dark:text-white">{group.group}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-navy-50 px-2.5 py-1 text-xs font-medium text-navy-700 dark:bg-navy-800 dark:text-navy-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
