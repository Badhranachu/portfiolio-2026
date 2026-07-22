import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons/BrandIcons";
import site from "../data/site";

export default function Footer() {
  return (
    <footer className="border-t border-navy-100 py-8 dark:border-navy-800">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 text-center lg:px-8">
        <div className="flex items-center gap-4">
          <a
            href={site.social.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-navy-500 transition-colors hover:text-navy-700 dark:text-navy-300 dark:hover:text-white"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href={site.social.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-navy-500 transition-colors hover:text-navy-700 dark:text-navy-300 dark:hover:text-white"
          >
            <LinkedinIcon size={18} />
          </a>
          <a
            href={`mailto:${site.email}`}
            aria-label="Email"
            className="text-navy-500 transition-colors hover:text-navy-700 dark:text-navy-300 dark:hover:text-white"
          >
            <Mail size={18} />
          </a>
        </div>
        <p className="text-xs text-navy-500 dark:text-navy-400">
          © {new Date().getFullYear()} {site.name}. Built with React, Tailwind CSS &amp; Framer Motion.
        </p>
      </div>
    </footer>
  );
}
