import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";
import experience from "../data/experience";

export default function Experience() {
  return (
    <AnimatedSection
      id="experience"
      className="bg-navy-50/50 py-24 dark:bg-navy-900/30"
    >
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <SectionHeading eyebrow="Experience" title="Where I've worked" />

        <ol className="relative border-s-2 border-navy-100 dark:border-navy-800">
          {experience.map((role, index) => (
            <motion.li
              key={role.company}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.08 }}
              className="mb-10 ms-8 last:mb-0"
            >
              <span
                className={`absolute -start-[9px] mt-1.5 flex h-4 w-4 items-center justify-center rounded-full ring-4 ring-white dark:ring-navy-950 ${
                  role.current ? "bg-navy-700" : "bg-navy-300 dark:bg-navy-600"
                }`}
              />
              <div className="rounded-xl border border-navy-100 bg-white p-5 shadow-sm dark:border-navy-800 dark:bg-navy-950">
                <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-navy-900 dark:text-white">
                    {role.role}
                  </h3>
                  <span className="text-xs font-medium text-navy-500 dark:text-navy-400">
                    {role.period}
                  </span>
                </div>
                <p className="mb-2 text-sm font-medium text-navy-600 dark:text-navy-300">
                  {role.company}
                </p>
                <p className="text-sm leading-relaxed text-navy-500 dark:text-navy-400">
                  {role.description}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </AnimatedSection>
  );
}
