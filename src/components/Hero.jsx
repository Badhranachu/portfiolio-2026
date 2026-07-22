import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons/BrandIcons";
import site from "../data/site";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      {/* Subtle navy glow, purely decorative */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-96 w-96 rounded-full bg-navy-200/40 blur-3xl dark:bg-navy-700/30"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="mx-auto max-w-4xl px-6 text-center lg:px-8"
      >
        <motion.p
          variants={item}
          className="mb-4 text-sm font-semibold uppercase tracking-widest text-navy-500 dark:text-navy-300"
        >
          Hi, I&apos;m
        </motion.p>

        <motion.h1
          variants={item}
          className="text-4xl font-extrabold tracking-tight text-navy-900 sm:text-6xl dark:text-white"
        >
          {site.name}
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mt-5 max-w-2xl text-lg font-medium text-navy-700 sm:text-xl dark:text-navy-200"
        >
          {site.title} <span className="text-navy-400 dark:text-navy-500">|</span> {site.subtitle}
        </motion.p>

        <motion.p
          variants={item}
          className="mx-auto mt-3 max-w-xl text-base text-navy-500 dark:text-navy-400"
        >
          {site.tagline}
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-navy-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-navy-800 hover:shadow-md"
          >
            View Projects
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href={site.resumeUrl}
            download
            className="inline-flex items-center gap-2 rounded-full border border-navy-200 px-6 py-3 text-sm font-semibold text-navy-700 transition-colors hover:bg-navy-50 dark:border-navy-700 dark:text-white dark:hover:bg-navy-800"
          >
            <Download size={16} />
            Download Resume
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-navy-700 transition-colors hover:bg-navy-50 dark:text-white dark:hover:bg-navy-800"
          >
            Contact Me
          </a>
        </motion.div>

        <motion.div variants={item} className="mt-10 flex items-center justify-center gap-5">
          <a
            href={site.social.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-navy-500 transition-colors hover:text-navy-700 dark:text-navy-300 dark:hover:text-white"
          >
            <GithubIcon size={20} />
          </a>
          <a
            href={site.social.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-navy-500 transition-colors hover:text-navy-700 dark:text-navy-300 dark:hover:text-white"
          >
            <LinkedinIcon size={20} />
          </a>
          <a
            href={`mailto:${site.email}`}
            aria-label="Email"
            className="text-navy-500 transition-colors hover:text-navy-700 dark:text-navy-300 dark:hover:text-white"
          >
            <Mail size={20} />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
