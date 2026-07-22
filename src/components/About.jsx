import { GraduationCap, Languages } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";
import site from "../data/site";

export default function About() {
  return (
    <AnimatedSection id="about" className="mx-auto max-w-6xl px-6 py-24 lg:px-8">
      <SectionHeading eyebrow="About Me" title="A bit about who I am" />

      <div className="mx-auto grid max-w-4xl gap-10 md:grid-cols-[1.4fr_1fr]">
        <p className="text-lg leading-relaxed text-navy-700 dark:text-navy-200">{site.bio}</p>

        <div className="flex flex-col gap-6">
          <div className="rounded-2xl border border-navy-100 p-5 dark:border-navy-800">
            <div className="mb-2 flex items-center gap-2 text-navy-700 dark:text-navy-200">
              <GraduationCap size={18} />
              <h3 className="text-sm font-semibold uppercase tracking-wide">Education</h3>
            </div>
            <p className="font-medium text-navy-900 dark:text-white">{site.education.degree}</p>
            <p className="text-sm text-navy-500 dark:text-navy-400">
              {site.education.institution}
            </p>
            <p className="text-sm text-navy-400 dark:text-navy-500">{site.education.period}</p>
          </div>

          <div className="rounded-2xl border border-navy-100 p-5 dark:border-navy-800">
            <div className="mb-2 flex items-center gap-2 text-navy-700 dark:text-navy-200">
              <Languages size={18} />
              <h3 className="text-sm font-semibold uppercase tracking-wide">Languages</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {site.languages.map((language) => (
                <span
                  key={language}
                  className="rounded-full bg-navy-50 px-3 py-1 text-sm text-navy-700 dark:bg-navy-800 dark:text-navy-200"
                >
                  {language}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
