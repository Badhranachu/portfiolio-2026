import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";
import site from "../data/site";

const contactDetails = [
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: Phone, label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s+/g, "")}` },
  { icon: MapPin, label: "Location", value: site.location, href: null },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name || "website visitor"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  return (
    <AnimatedSection id="contact" className="mx-auto max-w-5xl px-6 py-24 lg:px-8">
      <SectionHeading
        eyebrow="Contact"
        title="Let's work together"
        description="Have a project in mind or just want to say hi? Reach out below."
      />

      <div className="grid gap-10 md:grid-cols-2">
        <div className="flex flex-col gap-4">
          {contactDetails.map(({ icon: Icon, label, value, href }) => {
            const content = (
              <div className="flex items-center gap-4 rounded-2xl border border-navy-100 p-5 transition-colors hover:bg-navy-50 dark:border-navy-800 dark:hover:bg-navy-800/50">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-700 text-white">
                  <Icon size={16} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-navy-400 dark:text-navy-500">
                    {label}
                  </p>
                  <p className="font-medium text-navy-900 dark:text-white">{value}</p>
                </div>
              </div>
            );

            return href ? (
              <a key={label} href={href}>
                {content}
              </a>
            ) : (
              <div key={label}>{content}</div>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-navy-700 dark:text-navy-200">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              className="w-full rounded-lg border border-navy-200 bg-white px-4 py-2.5 text-sm text-navy-900 outline-none transition-colors focus:border-navy-700 dark:border-navy-700 dark:bg-navy-900 dark:text-white dark:focus:border-navy-400"
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-navy-700 dark:text-navy-200">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              className="w-full rounded-lg border border-navy-200 bg-white px-4 py-2.5 text-sm text-navy-900 outline-none transition-colors focus:border-navy-700 dark:border-navy-700 dark:bg-navy-900 dark:text-white dark:focus:border-navy-400"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="mb-1.5 block text-sm font-medium text-navy-700 dark:text-navy-200"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              value={form.message}
              onChange={handleChange}
              className="w-full resize-none rounded-lg border border-navy-200 bg-white px-4 py-2.5 text-sm text-navy-900 outline-none transition-colors focus:border-navy-700 dark:border-navy-700 dark:bg-navy-900 dark:text-white dark:focus:border-navy-400"
              placeholder="What would you like to talk about?"
            />
          </div>

          <button
            type="submit"
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-navy-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
          >
            Send Message
            <Send size={15} />
          </button>
        </form>
      </div>
    </AnimatedSection>
  );
}
